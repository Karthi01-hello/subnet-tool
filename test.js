const assert = require("node:assert/strict");
const {
  parseIp,
  calculateSubnet,
  getIpClass,
  isIpInSubnet,
  calculateVlsm,
  summarizeNetworks,
  lookupRoute,
  calculateIpv6Subnet,
  generateCliConfig,
} = require("./subnet.js");

// Test 1: Standard /24 private network + encodings
const t1 = calculateSubnet("192.168.1.42", 24);
assert.equal(t1.network, "192.168.1.0");
assert.equal(t1.broadcast, "192.168.1.255");
assert.equal(t1.mask, "255.255.255.0");
assert.equal(t1.wildcard, "0.0.0.255");
assert.equal(t1.firstHost, "192.168.1.1");
assert.equal(t1.lastHost, "192.168.1.254");
assert.equal(t1.usableHosts, 254);
assert.equal(t1.ipClass.letter, "C");
assert.equal(t1.hex, "0xC0A8012A");
assert.equal(t1.ipv6Mapped, "::ffff:c0a8:12a");
assert.equal(t1.reverseDns, "42.1.168.192.in-addr.arpa");

// Test 2: /26 mid-octet boundary
const t2 = calculateSubnet("10.0.5.130", 26);
assert.equal(t2.network, "10.0.5.128");
assert.equal(t2.broadcast, "10.0.5.191");
assert.equal(t2.usableHosts, 62);
assert.equal(t2.ipClass.letter, "A");

// Test 3: /32 host route & /0 default route
assert.equal(calculateSubnet("8.8.8.8", 32).usableHosts, 1);
assert.equal(calculateSubnet("0.0.0.0", 0).totalAddresses, 4294967296);

// Test 4: IP Class detection A-E
assert.equal(getIpClass(parseIp("10.1.1.1")).letter, "A");
assert.equal(getIpClass(parseIp("172.16.0.1")).letter, "B");
assert.equal(getIpClass(parseIp("192.168.0.1")).letter, "C");
assert.equal(getIpClass(parseIp("224.0.0.5")).letter, "D");
assert.equal(getIpClass(parseIp("240.0.0.1")).letter, "E");

// Test 5: Invalid IP rejection & membership check
assert.equal(parseIp("999.1.2.3"), null);
assert.throws(() => calculateSubnet("192.168.1", 24));
assert.equal(isIpInSubnet("10.0.5.190", "10.0.5.128", 26), true);
assert.equal(isIpInSubnet("10.0.5.192", "10.0.5.128", 26), false);

// Test 6: VLSM allocation + overflow detection
const vlsm = calculateVlsm("192.168.10.0", 24, [
  { name: "WAN", hosts: 2 },
  { name: "Engineering", hosts: 100 },
  { name: "Operations", hosts: 50 },
]);
assert.equal(vlsm.overflow, false);
assert.equal(vlsm.allocations[0].subnet.cidr, "192.168.10.0/25");
assert.equal(vlsm.allocations[1].subnet.cidr, "192.168.10.128/26");
assert.equal(vlsm.allocations[2].subnet.cidr, "192.168.10.192/30");
assert.equal(calculateVlsm("192.168.10.0", 26, [{ name: "Huge", hosts: 100 }]).overflow, true);

// Test 7: Route Summarization & Overlap Audit
const sum = summarizeNetworks(["192.168.0.0/24", "192.168.1.0/24", "192.168.2.0/24", "192.168.3.0/24"]);
assert.equal(sum.summary.cidr, "192.168.0.0/22");
assert.equal(sum.overlaps.length, 0);
assert.equal(summarizeNetworks(["10.0.0.0/24", "10.0.0.128/25"]).overlaps.length, 1);

// Test 8: Longest Prefix Match (LPM) Routing Engine
const routes = [
  { cidr: "0.0.0.0/0", nextHop: "203.0.113.1", iface: "wan0", label: "Default", metric: 100 },
  { cidr: "10.0.0.0/16", nextHop: "10.0.0.254", iface: "tun0", label: "VPN", metric: 20 },
  { cidr: "10.0.5.0/24", nextHop: "10.0.5.1", iface: "eth1", label: "Branch", metric: 10 },
  { cidr: "10.0.5.130/32", nextHop: "Direct", iface: "lo0", label: "Host", metric: 1 },
];
assert.equal(lookupRoute("10.0.5.130", routes).winner.cidr, "10.0.5.130/32");
assert.equal(lookupRoute("10.0.5.20", routes).winner.cidr, "10.0.5.0/24");
assert.equal(lookupRoute("10.0.99.5", routes).winner.cidr, "10.0.0.0/16");
assert.equal(lookupRoute("1.1.1.1", routes).winner.cidr, "0.0.0.0/0");

// Test 9: IPv6 128-bit Expansion, Compression & Scope
const v6 = calculateIpv6Subnet("2001:0db8:0000:0000:0000:0000:0000:0001", 48);
assert.equal(v6.compressed, "2001:db8::1");
assert.equal(v6.cidr, "2001:db8::/48");
assert.equal(v6.slash64Count, "65536");
assert.equal(v6.scope, "Documentation (2001:db8::/32)");
assert.equal(calculateIpv6Subnet("fe80::1a2b", 64).scope, "Link-Local Unicast (fe80::/10)");
assert.throws(() => calculateIpv6Subnet("2001::db8::1", 64));

// Test 10: Multi-Vendor CLI Builder (Cisco IOS, Junos, MikroTik, Arista, Linux, Terraform)
const cisco = generateCliConfig(t1, {
  platform: "cisco",
  hostname: "CORE-R1",
  vlanId: "10",
  enableDhcp: true,
  enableOspf: true,
  enableStatic: true,
  enableAcl: true,
});
assert.ok(cisco.code.includes("interface Vlan10"));
assert.ok(cisco.code.includes("ip address 192.168.1.1 255.255.255.0"));
assert.ok(cisco.code.includes("ip dhcp pool LAN_192_168_1_0"));
assert.ok(cisco.code.includes("network 192.168.1.0 0.0.0.255 area 0"));
assert.ok(cisco.code.includes("ip route 0.0.0.0 0.0.0.0 203.0.113.1"));

const junos = generateCliConfig(t1, { platform: "junos", enableOspf: true, enableStatic: true });
assert.ok(junos.code.includes("set interfaces ge-0/0/0 unit 0 family inet address 192.168.1.1/24"));
assert.ok(junos.code.includes("commit check"));

const mikrotik = generateCliConfig(t1, { platform: "mikrotik", enableDhcp: true });
assert.ok(mikrotik.code.includes("/ip address add address=192.168.1.1/24"));
assert.ok(mikrotik.code.includes("/ip dhcp-server network add address=192.168.1.0/24"));

const arista = generateCliConfig(t1, { platform: "arista", enableOspf: true });
assert.ok(arista.code.includes("ip routing"));
assert.ok(arista.code.includes("network 192.168.1.0/24 area 0.0.0.0"));

const linux = generateCliConfig(t1, { platform: "linux", ipMode: "active", enableAcl: true });
assert.ok(linux.code.includes("sudo ip addr add 192.168.1.42/24 dev eth0"));
assert.ok(linux.code.includes("sudo ufw allow from 192.168.1.0/24"));

const tf = generateCliConfig(t1, { platform: "terraform", enableStatic: true }, vlsm);
assert.ok(tf.code.includes('cidr_block = "192.168.10.0/25"'));
assert.ok(tf.code.includes("aws_internet_gateway"));

console.log("All 10 dual-stack + multi-vendor CLI test suites passed!");