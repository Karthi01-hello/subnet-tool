// ==================== IPv4 CORE ====================
function parseIp(ipStr) {
  if (typeof ipStr !== "string") return null;
  const trimmed = ipStr.trim();
  const parts = trimmed.split(".");
  if (parts.length !== 4) return null;

  let result = 0;
  for (const part of parts) {
    if (!/^\d+$/.test(part)) return null;
    const num = Number(part);
    if (num < 0 || num > 255) return null;
    result = ((result << 8) | num) >>> 0;
  }
  return result;
}

function intToIp(int) {
  const u = int >>> 0;
  return [
    (u >>> 24) & 255,
    (u >>> 16) & 255,
    (u >>> 8) & 255,
    u & 255,
  ].join(".");
}

function intToBinary(int) {
  return (int >>> 0).toString(2).padStart(32, "0");
}

function formatBinaryOctets(binStr) {
  return `${binStr.slice(0, 8)}.${binStr.slice(8, 16)}.${binStr.slice(16, 24)}.${binStr.slice(24, 32)}`;
}

function intToHex(int) {
  return "0x" + (int >>> 0).toString(16).toUpperCase().padStart(8, "0");
}

function toIpv4MappedIpv6(int) {
  const u = int >>> 0;
  const high = ((u >>> 16) & 0xffff).toString(16);
  const low = (u & 0xffff).toString(16);
  return `::ffff:${high}:${low}`;
}

function toReverseDns(ipStr) {
  return ipStr.split(".").reverse().join(".") + ".in-addr.arpa";
}

function getIpClass(ipInt) {
  const first = (ipInt >>> 24) & 255;
  if (first <= 127) {
    return {
      letter: "A",
      leadingBits: "0",
      defaultPrefix: 8,
      defaultMask: "255.0.0.0",
      range: "0.0.0.0 – 127.255.255.255",
      purpose: "Historically allocated to massive networks (16.7M hosts); includes 10.0.0.0/8 private and 127.0.0.0/8 loopback.",
    };
  }
  if (first <= 191) {
    return {
      letter: "B",
      leadingBits: "10",
      defaultPrefix: 16,
      defaultMask: "255.255.0.0",
      range: "128.0.0.0 – 191.255.255.255",
      purpose: "Historically allocated to medium-to-large enterprises (65,534 hosts); includes 172.16.0.0/12 private.",
    };
  }
  if (first <= 223) {
    return {
      letter: "C",
      leadingBits: "110",
      defaultPrefix: 24,
      defaultMask: "255.255.255.0",
      range: "192.0.0.0 – 223.255.255.255",
      purpose: "Historically allocated to small LANs (254 hosts); includes 192.168.0.0/16 private.",
    };
  }
  if (first <= 239) {
    return {
      letter: "D",
      leadingBits: "1110",
      defaultPrefix: null,
      defaultMask: "N/A (Multicast)",
      range: "224.0.0.0 – 239.255.255.255",
      purpose: "Reserved for one-to-many IP Multicast groups (OSPF, VRRP, streaming). Not assigned to individual hosts.",
    };
  }
  return {
    letter: "E",
    leadingBits: "1111",
    defaultPrefix: null,
    defaultMask: "N/A (Reserved)",
    range: "240.0.0.0 – 255.255.255.255",
    purpose: "Reserved by IETF for experimental research; 255.255.255.255 is the limited broadcast address.",
  };
}

function getIpScope(ipInt) {
  const first = (ipInt >>> 24) & 255;
  const second = (ipInt >>> 16) & 255;
  const third = (ipInt >>> 8) & 255;

  if (first === 0) return "Current Network (RFC 1122)";
  if (first === 10) return "Private (RFC 1918)";
  if (first === 100 && second >= 64 && second <= 127) return "Shared / CGNAT (RFC 6598)";
  if (first === 127) return "Loopback (RFC 1122)";
  if (first === 169 && second === 254) return "Link-Local / APIPA (RFC 3927)";
  if (first === 172 && second >= 16 && second <= 31) return "Private (RFC 1918)";
  if (first === 192 && second === 0 && third === 2) return "Documentation TEST-NET-1 (RFC 5737)";
  if (first === 192 && second === 168) return "Private (RFC 1918)";
  if (first === 198 && (second === 18 || second === 19)) return "Benchmarking (RFC 2544)";
  if (first === 198 && second === 51 && third === 100) return "Documentation TEST-NET-2 (RFC 5737)";
  if (first === 203 && second === 0 && third === 113) return "Documentation TEST-NET-3 (RFC 5737)";
  if (first >= 224 && first <= 239) return "Multicast (RFC 5771)";
  if (first === 255 && second === 255 && third === 255 && (ipInt & 255) === 255) {
    return "Limited Broadcast (RFC 919)";
  }
  if (first >= 240) return "Reserved / Future Use (RFC 1112)";
  return "Public (Globally Routable)";
}

function calculateSubnet(ipStr, prefixInput) {
  const ipInt = parseIp(ipStr);
  const prefix = Number(prefixInput);

  if (ipInt === null) {
    throw new Error("Enter a valid IPv4 address (e.g., 192.168.10.42 or 10.0.5.130/26).");
  }
  if (!Number.isInteger(prefix) || prefix < 0 || prefix > 32) {
    throw new Error("CIDR prefix must be an integer between 0 and 32.");
  }

  const maskInt = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
  const wildcardInt = (~maskInt) >>> 0;
  const networkInt = (ipInt & maskInt) >>> 0;
  const broadcastInt = (networkInt | wildcardInt) >>> 0;
  const totalAddresses = Math.pow(2, 32 - prefix);

  let usableHosts;
  let firstHost;
  let lastHost;

  if (prefix === 32) {
    usableHosts = 1;
    firstHost = intToIp(networkInt);
    lastHost = intToIp(networkInt);
  } else if (prefix === 31) {
    usableHosts = 2;
    firstHost = intToIp(networkInt);
    lastHost = intToIp(broadcastInt);
  } else {
    usableHosts = totalAddresses - 2;
    firstHost = intToIp((networkInt + 1) >>> 0);
    lastHost = intToIp((broadcastInt - 1) >>> 0);
  }

  const normalizedIp = intToIp(ipInt);

  return {
    cidr: `${intToIp(networkInt)}/${prefix}`,
    ip: normalizedIp,
    ipInt,
    prefix,
    mask: intToIp(maskInt),
    maskInt,
    wildcard: intToIp(wildcardInt),
    network: intToIp(networkInt),
    networkInt,
    broadcast: intToIp(broadcastInt),
    broadcastInt,
    firstHost,
    lastHost,
    totalAddresses,
    usableHosts,
    scope: getIpScope(ipInt),
    ipClass: getIpClass(ipInt),
    hex: intToHex(ipInt),
    ipv6Mapped: toIpv4MappedIpv6(ipInt),
    reverseDns: toReverseDns(normalizedIp),
    ipBinary: intToBinary(ipInt),
    maskBinary: intToBinary(maskInt),
    networkBinary: intToBinary(networkInt),
  };
}

function parseCidrString(str) {
  if (typeof str !== "string") return null;
  const cleaned = str.trim();
  if (!cleaned) return null;
  const parts = cleaned.split("/");
  if (parts.length > 2) return null;
  const ipPart = parts[0];
  const prefixPart = parts.length === 2 ? Number(parts[1]) : 32;
  if (parseIp(ipPart) === null) return null;
  if (!Number.isInteger(prefixPart) || prefixPart < 0 || prefixPart > 32) return null;
  return calculateSubnet(ipPart, prefixPart);
}

function isIpInSubnet(ipStr, networkStr, prefix) {
  const target = parseIp(ipStr);
  if (target === null) return false;
  const sub = calculateSubnet(networkStr, prefix);
  return target >= sub.networkInt && target <= sub.broadcastInt;
}

// ==================== VLSM & SUPERNETTING ====================
function calculateVlsm(baseIpStr, basePrefix, requirements, allowRfc3021 = false) {
  const base = calculateSubnet(baseIpStr, basePrefix);
  const sorted = requirements
    .map((r, idx) => ({
      id: idx,
      name: (r.name || `Subnet ${idx + 1}`).trim(),
      hosts: Number(r.hosts),
    }))
    .filter((r) => Number.isInteger(r.hosts) && r.hosts > 0)
    .sort((a, b) => b.hosts - a.hosts);

  let cursor = base.networkInt;
  const baseEnd = base.broadcastInt;
  const allocations = [];
  let totalAllocatedIps = 0;
  let totalRequestedHosts = 0;
  let overflow = false;

  for (const req of sorted) {
    let prefix;
    if (allowRfc3021 && req.hosts <= 2) {
      prefix = 31;
    } else {
      let hostBits = 2;
      while (Math.pow(2, hostBits) - 2 < req.hosts && hostBits < 32) {
        hostBits++;
      }
      prefix = 32 - hostBits;
    }

    const blockSize = Math.pow(2, 32 - prefix);
    const remainder = cursor % blockSize;
    if (remainder !== 0) cursor += blockSize - remainder;

    if (cursor + blockSize - 1 > baseEnd) {
      overflow = true;
      allocations.push({
        name: req.name,
        requestedHosts: req.hosts,
        overflow: true,
        requiredPrefix: prefix,
        requiredBlockSize: blockSize,
      });
      continue;
    }

    const sub = calculateSubnet(intToIp(cursor >>> 0), prefix);
    const utilization = Number(((req.hosts / sub.usableHosts) * 100).toFixed(1));
    allocations.push({
      name: req.name,
      requestedHosts: req.hosts,
      overflow: false,
      subnet: sub,
      wastedHosts: sub.usableHosts - req.hosts,
      utilization,
    });

    totalAllocatedIps += blockSize;
    totalRequestedHosts += req.hosts;
    cursor += blockSize;
  }

  return {
    base,
    allocations,
    overflow,
    totalAllocatedIps,
    remainingIps: Math.max(0, base.totalAddresses - totalAllocatedIps),
    totalRequestedHosts,
    spaceUsedPct: Number(((totalAllocatedIps / base.totalAddresses) * 100).toFixed(1)),
  };
}

function summarizeNetworks(cidrStrings) {
  const parsed = [];
  const invalid = [];

  for (const raw of cidrStrings) {
    const trimmed = raw.trim();
    if (!trimmed) continue;
    const item = parseCidrString(trimmed);
    if (!item) invalid.push(trimmed);
    else parsed.push(item);
  }

  if (parsed.length === 0) {
    return { summary: null, parsed, invalid, overlaps: [] };
  }

  let minNet = parsed[0].networkInt;
  let maxBcast = parsed[0].broadcastInt;
  for (const item of parsed) {
    if (item.networkInt < minNet) minNet = item.networkInt;
    if (item.broadcastInt > maxBcast) maxBcast = item.broadcastInt;
  }

  const diff = ((minNet >>> 0) ^ (maxBcast >>> 0)) >>> 0;
  const summaryPrefix = Math.clz32(diff);
  const summary = calculateSubnet(intToIp(minNet >>> 0), summaryPrefix);

  const overlaps = [];
  for (let i = 0; i < parsed.length; i++) {
    for (let j = i + 1; j < parsed.length; j++) {
      const a = parsed[i];
      const b = parsed[j];
      if (a.networkInt <= b.broadcastInt && b.networkInt <= a.broadcastInt) {
        overlaps.push({ a: a.cidr, b: b.cidr });
      }
    }
  }

  return { summary, parsed, invalid, overlaps };
}

// ==================== LONGEST PREFIX MATCH (LPM) ROUTER ====================
function lookupRoute(destIpStr, routes) {
  const destInt = parseIp(destIpStr);
  if (destInt === null) return null;

  const evaluated = [];
  let winner = null;

  for (const route of routes) {
    const parsed = parseCidrString(route.cidr);
    if (!parsed) continue;
    const matched = ((destInt & parsed.maskInt) >>> 0) === parsed.networkInt;
    const entry = {
      ...route,
      parsed,
      matched,
      isWinner: false,
    };
    evaluated.push(entry);

    if (matched) {
      if (
        !winner ||
        parsed.prefix > winner.parsed.prefix ||
        (parsed.prefix === winner.parsed.prefix && (route.metric || 0) < (winner.metric || 0))
      ) {
        winner = entry;
      }
    }
  }

  if (winner) winner.isWinner = true;
  return { destIp: intToIp(destInt), destInt, winner, evaluated };
}

// ==================== IPv6 128-BIT ENGINE (BigInt) ====================
function parseIpv6(ipStr) {
  if (typeof ipStr !== "string") return null;
  const trimmed = ipStr.trim().toLowerCase();
  if (!trimmed) return null;

  const doubleColonParts = trimmed.split("::");
  if (doubleColonParts.length > 2) return null;

  let groups = [];
  if (doubleColonParts.length === 2) {
    const left = doubleColonParts[0] ? doubleColonParts[0].split(":") : [];
    const right = doubleColonParts[1] ? doubleColonParts[1].split(":") : [];
    const missing = 8 - (left.length + right.length);
    if (missing < 1) return null;
    groups = [...left, ...Array(missing).fill("0"), ...right];
  } else {
    groups = trimmed.split(":");
    if (groups.length !== 8) return null;
  }

  let result = 0n;
  for (const g of groups) {
    if (!/^[0-9a-f]{1,4}$/.test(g)) return null;
    result = (result << 16n) | BigInt(parseInt(g, 16));
  }
  return result;
}

function bigIntToIpv6Full(val) {
  const groups = [];
  for (let i = 7; i >= 0; i--) {
    const chunk = Number((val >> BigInt(i * 16)) & 0xffffn);
    groups.push(chunk.toString(16).padStart(4, "0"));
  }
  return groups.join(":");
}

function compressIpv6(fullStr) {
  const parts = fullStr.split(":").map((g) => parseInt(g, 16).toString(16));
  let bestStart = -1;
  let bestLen = 0;
  let curStart = -1;
  let curLen = 0;

  for (let i = 0; i < parts.length; i++) {
    if (parts[i] === "0") {
      if (curStart === -1) curStart = i;
      curLen++;
      if (curLen > bestLen) {
        bestStart = curStart;
        bestLen = curLen;
      }
    } else {
      curStart = -1;
      curLen = 0;
    }
  }

  if (bestLen < 2) return parts.join(":");
  const left = parts.slice(0, bestStart).join(":");
  const right = parts.slice(bestStart + bestLen).join(":");
  return `${left}::${right}`;
}

function getIpv6Scope(ipBig) {
  if (ipBig === 1n) return "Loopback (::1/128)";
  if (ipBig === 0n) return "Unspecified (::/128)";
  if ((ipBig >> 120n) === 0xffn) return "Multicast (ff00::/8)";
  if ((ipBig >> 118n) === 0x3fan) return "Link-Local Unicast (fe80::/10)";
  if ((ipBig >> 121n) === 0x7en) return "Unique Local / ULA (fc00::/7)";
  if ((ipBig >> 96n) === 0x20010db8n) return "Documentation (2001:db8::/32)";
  if ((ipBig >> 32n) === 0xffffn) return "IPv4-Mapped IPv6 (::ffff:0:0/96)";
  if ((ipBig >> 125n) === 1n) return "Global Unicast (2000::/3)";
  return "Reserved / Special-Use";
}

function calculateIpv6Subnet(ipStr, prefixInput) {
  const ipBig = parseIpv6(ipStr);
  const prefix = Number(prefixInput);

  if (ipBig === null) {
    throw new Error("Enter a valid IPv6 address (e.g., 2001:db8:abcd:12::1 or fe80::1).");
  }
  if (!Number.isInteger(prefix) || prefix < 0 || prefix > 128) {
    throw new Error("IPv6 prefix length must be an integer between 0 and 128.");
  }

  const allOnes = (1n << 128n) - 1n;
  const maskBig = prefix === 0 ? 0n : ((allOnes << BigInt(128 - prefix)) & allOnes);
  const networkBig = ipBig & maskBig;
  const endBig = networkBig | (~maskBig & allOnes);
  const totalAddresses = 1n << BigInt(128 - prefix);
  const slash64Count = prefix <= 64 ? 1n << BigInt(64 - prefix) : 0n;

  const fullIp = bigIntToIpv6Full(ipBig);
  const fullNet = bigIntToIpv6Full(networkBig);
  const fullEnd = bigIntToIpv6Full(endBig);

  return {
    cidr: `${compressIpv6(fullNet)}/${prefix}`,
    compressed: compressIpv6(fullIp),
    expanded: fullIp,
    prefix,
    network: compressIpv6(fullNet),
    networkExpanded: fullNet,
    endAddress: compressIpv6(fullEnd),
    endExpanded: fullEnd,
    totalAddresses: totalAddresses.toString(),
    slash64Count: slash64Count.toString(),
    scope: getIpv6Scope(ipBig),
  };
}

// ==================== MULTI-VENDOR CLI & IaC GENERATOR ====================
function generateCliConfig(data, opts = {}, vlsmResult = null) {
  const platform = opts.platform || "cisco";
  const defaultIfaces = {
    cisco: "GigabitEthernet0/0",
    junos: "ge-0/0/0",
    mikrotik: "ether1",
    arista: "Ethernet1",
    linux: "eth0",
    terraform: "vpc-main",
  };

  const hostname = (opts.hostname || "R1-CORE").trim().replace(/\s+/g, "-") || "R1-CORE";
  const iface = (opts.iface || defaultIfaces[platform] || "eth0").trim() || defaultIfaces[platform] || "eth0";
  const ipMode = opts.ipMode || "first";
  const assignedIp = ipMode === "active" ? data.ip : ipMode === "last" ? data.lastHost : data.firstHost;

  const rawVlan = String(opts.vlanId ?? "").trim();
  const parsedVlan = Number(rawVlan);
  const vlanNum = rawVlan !== "" && Number.isInteger(parsedVlan) && parsedVlan >= 1 && parsedVlan <= 4094 ? parsedVlan : null;

  const dns = (opts.dns || "8.8.8.8").trim() || "8.8.8.8";
  const nextHop = (opts.nextHop || "203.0.113.1").trim() || "203.0.113.1";
  const rawArea = String(opts.ospfArea ?? "0").trim();
  const parsedArea = Number(rawArea);
  const ospfArea = rawArea !== "" && Number.isInteger(parsedArea) && parsedArea >= 0 && parsedArea <= 255 ? parsedArea : 0;

  const enableInterface = opts.enableInterface !== false;
  const enableDhcp = Boolean(opts.enableDhcp);
  const enableOspf = Boolean(opts.enableOspf);
  const enableStatic = Boolean(opts.enableStatic);
  const enableAcl = Boolean(opts.enableAcl);
  const enableVerify = opts.enableVerify !== false;

  const poolName = `LAN_${data.network.replace(/\./g, "_")}`;
  const canDhcp = data.prefix <= 29;
  const poolStartIp = canDhcp ? intToIp((data.networkInt + 2) >>> 0) : data.firstHost;
  const slug = (s) =>
    String(s || "subnet").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "") || "subnet";

  // ---------- 1. CISCO IOS (Packet Tracer / Catalyst / ISR) ----------
  if (platform === "cisco") {
    const lines = [
      `! =========================================================`,
      `! Cisco IOS Configuration — ${data.cidr}`,
      `! Paste in User EXEC (>) or Privileged EXEC (#) mode`,
      `! =========================================================`,
      `enable`,
      `configure terminal`,
      `hostname ${hostname}`,
      `!`,
    ];

    if (enableInterface) {
      if (vlanNum) {
        lines.push(
          `vlan ${vlanNum}`,
          ` name VLAN_${vlanNum}`,
          `exit`,
          `!`,
          `interface Vlan${vlanNum}`,
          ` description Gateway for ${data.cidr} (${data.scope})`,
          ` ip address ${assignedIp} ${data.mask}`,
          ` no shutdown`,
          `exit`,
          `!`
        );
      } else {
        lines.push(
          `interface ${iface}`,
          ` description Gateway for ${data.cidr} (${data.scope})`,
          ` ip address ${assignedIp} ${data.mask}`,
          ` no shutdown`,
          `exit`,
          `!`
        );
      }
    }

    if (enableDhcp) {
      if (canDhcp) {
        lines.push(
          `ip dhcp excluded-address ${data.firstHost}`,
          `ip dhcp pool ${poolName}`,
          ` network ${data.network} ${data.mask}`,
          ` default-router ${assignedIp}`,
          ` dns-server ${dns}`,
          `exit`,
          `!`
        );
      } else {
        lines.push(`! DHCP skipped: /${data.prefix} is too small for a dynamic pool`, `!`);
      }
    }

    if (enableOspf) {
      lines.push(
        `router ospf 1`,
        ` network ${data.network} ${data.wildcard} area ${ospfArea}`,
        `exit`,
        `!`
      );
    }

    if (enableStatic) {
      lines.push(`ip route 0.0.0.0 0.0.0.0 ${nextHop}`, `!`);
    }

    if (enableAcl) {
      lines.push(
        `ip access-list standard ALLOW_${poolName}`,
        ` permit ${data.network} ${data.wildcard}`,
        `exit`,
        `!`
      );
    }

    lines.push(`end`, `write memory`);

    if (enableVerify) {
      lines.push(
        ``,
        `! --- Verification Commands (Run in Privileged EXEC #) ---`,
        `show ip interface brief`,
        `show ip route`
      );
      if (enableDhcp && canDhcp) lines.push(`show ip dhcp binding`);
      if (enableOspf) lines.push(`show ip ospf neighbor`);
    }
    return { code: lines.join("\n"), filename: `${hostname.toLowerCase()}-cisco-ios.txt` };
  }

  // ---------- 2. JUNIPER JUNOS ----------
  if (platform === "junos") {
    const unit = vlanNum || 0;
    const lines = [
      `# =========================================================`,
      `# Juniper Junos Set-Style CLI — ${data.cidr}`,
      `# =========================================================`,
      `configure`,
      `set system host-name ${hostname}`,
    ];

    if (enableInterface) {
      if (vlanNum) {
        lines.push(
          `set interfaces ${iface} vlan-tagging`,
          `set interfaces ${iface} unit ${unit} vlan-id ${vlanNum}`
        );
      }
      lines.push(
        `set interfaces ${iface} unit ${unit} description "Subnet ${data.cidr}"`,
        `set interfaces ${iface} unit ${unit} family inet address ${assignedIp}/${data.prefix}`
      );
    }

    if (enableDhcp) {
      if (canDhcp) {
        lines.push(
          `set system services dhcp-local-server group ${poolName} interface ${iface}.${unit}`,
          `set access address-assignment pool ${poolName} family inet network ${data.cidr}`,
          `set access address-assignment pool ${poolName} family inet range R1 low ${poolStartIp}`,
          `set access address-assignment pool ${poolName} family inet range R1 high ${data.lastHost}`,
          `set access address-assignment pool ${poolName} family inet dhcp-attributes router ${assignedIp}`,
          `set access address-assignment pool ${poolName} family inet dhcp-attributes name-server ${dns}`
        );
      } else {
        lines.push(`# DHCP skipped: /${data.prefix} is too small for a dynamic pool`);
      }
    }

    if (enableOspf) {
      lines.push(`set protocols ospf area 0.0.0.${ospfArea} interface ${iface}.${unit}`);
    }

    if (enableStatic) {
      lines.push(`set routing-options static route 0.0.0.0/0 next-hop ${nextHop}`);
    }

    if (enableAcl) {
      lines.push(
        `set firewall family inet filter ALLOW_${poolName} term PERMIT_SUBNET from source-address ${data.cidr}`,
        `set firewall family inet filter ALLOW_${poolName} term PERMIT_SUBNET then accept`
      );
    }

    lines.push(`commit check`, `commit and-quit`);

    if (enableVerify) {
      lines.push(
        ``,
        `# --- Verification Commands ---`,
        `show interfaces terse ${iface}`,
        `show route ${data.cidr}`
      );
    }
    return { code: lines.join("\n"), filename: `${hostname.toLowerCase()}-junos.txt` };
  }

  // ---------- 3. MIKROTIK ROUTEROS (v7) ----------
  if (platform === "mikrotik") {
    const targetIf = vlanNum ? `vlan${vlanNum}` : iface;
    const lines = [
      `# =========================================================`,
      `# MikroTik RouterOS v7 Script — ${data.cidr}`,
      `# Paste directly into WinBox Terminal or SSH`,
      `# =========================================================`,
      `/system identity set name="${hostname}"`,
    ];

    if (enableInterface) {
      if (vlanNum) {
        lines.push(`/interface vlan add name=${targetIf} vlan-id=${vlanNum} interface=${iface}`);
      }
      lines.push(`/ip address add address=${assignedIp}/${data.prefix} interface=${targetIf} comment="Subnet ${data.cidr}"`);
    }

    if (enableDhcp) {
      if (canDhcp) {
        lines.push(
          `/ip pool add name=pool_${poolName.toLowerCase()} ranges=${poolStartIp}-${data.lastHost}`,
          `/ip dhcp-server network add address=${data.cidr} gateway=${assignedIp} dns-server=${dns}`,
          `/ip dhcp-server add name=dhcp_${poolName.toLowerCase()} interface=${targetIf} address-pool=pool_${poolName.toLowerCase()} disabled=no`
        );
      } else {
        lines.push(`# DHCP skipped: /${data.prefix} is too small for a dynamic pool`);
      }
    }

    if (enableOspf) {
      lines.push(
        `/routing ospf instance add name=ospf-v2 version=2`,
        `/routing ospf area add name=area${ospfArea} instance=ospf-v2 area-id=0.0.0.${ospfArea}`,
        `/routing ospf interface-template add networks=${data.cidr} area=area${ospfArea}`
      );
    }

    if (enableStatic) {
      lines.push(`/ip route add dst-address=0.0.0.0/0 gateway=${nextHop} comment="Default Route"`);
    }

    if (enableAcl) {
      lines.push(`/ip firewall filter add chain=forward src-address=${data.cidr} action=accept comment="Allow ${data.cidr}"`);
    }

    if (enableVerify) {
      lines.push(
        ``,
        `# --- Verification Commands ---`,
        `/ip address print`,
        `/ip route print`
      );
    }
    return { code: lines.join("\n"), filename: `${hostname.toLowerCase()}-mikrotik.rsc` };
  }

  // ---------- 4. ARISTA EOS ----------
  if (platform === "arista") {
    const lines = [
      `! =========================================================`,
      `! Arista EOS Configuration — ${data.cidr}`,
      `! =========================================================`,
      `enable`,
      `configure terminal`,
      `hostname ${hostname}`,
      `ip routing`,
      `!`,
    ];

    if (enableInterface) {
      if (vlanNum) {
        lines.push(
          `vlan ${vlanNum}`,
          ` name VLAN_${vlanNum}`,
          `!`,
          `interface Vlan${vlanNum}`,
          ` description Gateway for ${data.cidr}`,
          ` ip address ${assignedIp}/${data.prefix}`,
          ` no shutdown`,
          `!`
        );
      } else {
        lines.push(
          `interface ${iface}`,
          ` description Gateway for ${data.cidr}`,
          ` no switchport`,
          ` ip address ${assignedIp}/${data.prefix}`,
          ` no shutdown`,
          `!`
        );
      }
    }

    if (enableDhcp && canDhcp) {
      lines.push(
        `dhcp server`,
        ` subnet ${data.cidr}`,
        `  range ${poolStartIp} ${data.lastHost}`,
        `  default-gateway ${assignedIp}`,
        `  dns server ipv4 ${dns}`,
        `!`
      );
    }

    if (enableOspf) {
      lines.push(
        `router ospf 1`,
        ` network ${data.cidr} area 0.0.0.${ospfArea}`,
        `!`
      );
    }

    if (enableStatic) {
      lines.push(`ip route 0.0.0.0/0 ${nextHop}`, `!`);
    }

    if (enableAcl) {
      lines.push(
        `ip access-list standard ALLOW_${poolName}`,
        ` permit ${data.cidr}`,
        `!`
      );
    }

    lines.push(`end`, `write memory`);
    if (enableVerify) {
      lines.push(``, `! --- Verification ---`, `show ip interface brief`, `show ip route`);
    }
    return { code: lines.join("\n"), filename: `${hostname.toLowerCase()}-arista-eos.txt` };
  }

  // ---------- 5. LINUX (iproute2 / Netplan / UFW) ----------
  if (platform === "linux") {
    const targetIf = vlanNum ? `${iface}.${vlanNum}` : iface;
    const lines = [
      `# =========================================================`,
      `# Linux Networking CLI (iproute2 + Netplan) — ${data.cidr}`,
      `# =========================================================`,
      `sudo hostnamectl set-hostname ${hostname}`,
    ];

    if (enableInterface) {
      if (vlanNum) {
        lines.push(`sudo ip link add link ${iface} name ${targetIf} type vlan id ${vlanNum}`);
      }
      lines.push(
        `sudo ip addr add ${assignedIp}/${data.prefix} dev ${targetIf}`,
        `sudo ip link set ${targetIf} up`
      );
    }

    if (enableStatic) {
      lines.push(`sudo ip route replace default via ${nextHop} dev ${targetIf}`);
    }

    if (enableAcl) {
      lines.push(`sudo ufw allow from ${data.cidr} comment "Permit ${data.cidr}"`);
    }

    lines.push(
      ``,
      `# Persistent Netplan Config (/etc/netplan/01-subnet-studio.yaml)`,
      `cat <<'EOF' | sudo tee /etc/netplan/01-subnet-studio.yaml`,
      `network:`,
      `  version: 2`,
      `  ethernets:`,
      `    ${iface}:`,
      `      addresses: [${assignedIp}/${data.prefix}]`,
      `      nameservers:`,
      `        addresses: [${dns}]`
    );
    if (enableStatic) {
      lines.push(`      routes:`, `        - to: default`, `          via: ${nextHop}`);
    }
    lines.push(`EOF`, `sudo netplan apply`);

    if (enableVerify) {
      lines.push(
        ``,
        `# --- Verification Commands ---`,
        `ip -c addr show dev ${targetIf}`,
        `ip -c route`,
        `ping -c 3 ${enableStatic ? nextHop : data.firstHost}`
      );
    }
    return { code: lines.join("\n"), filename: `${hostname.toLowerCase()}-linux-net.sh` };
  }

  // ---------- 6. TERRAFORM AWS VPC (IaC) ----------
  const subnetsToRender =
    vlsmResult && vlsmResult.allocations.some((a) => !a.overflow)
      ? vlsmResult.allocations.filter((a) => !a.overflow)
      : [{ name: "primary", subnet: data }];

  const vpcBlock = vlsmResult ? vlsmResult.base.cidr : data.cidr;
  const lines = [
    `# =========================================================`,
    `# Terraform AWS VPC & Subnets — Generated by Subnet Studio`,
    `# =========================================================`,
    `resource "aws_vpc" "main" {`,
    `  cidr_block           = "${vpcBlock}"`,
    `  enable_dns_hostnames = true`,
    `  enable_dns_support   = true`,
    `  tags = { Name = "${hostname.toLowerCase()}-vpc" }`,
    `}`,
    ``,
  ];

  subnetsToRender.forEach((item, idx) => {
    lines.push(
      `resource "aws_subnet" "${slug(item.name)}_${idx + 1}" {`,
      `  vpc_id     = aws_vpc.main.id`,
      `  cidr_block = "${item.subnet.cidr}"`,
      `  tags       = { Name = "${item.name}" }`,
      `}`,
      ``
    );
  });

  if (enableStatic) {
    lines.push(
      `resource "aws_internet_gateway" "igw" {`,
      `  vpc_id = aws_vpc.main.id`,
      `}`,
      ``,
      `resource "aws_route_table" "public_rt" {`,
      `  vpc_id = aws_vpc.main.id`,
      `  route {`,
      `    cidr_block = "0.0.0.0/0"`,
      `    gateway_id = aws_internet_gateway.igw.id`,
      `  }`,
      `}`,
      ``
    );
  }

  if (enableAcl) {
    lines.push(
      `resource "aws_security_group" "allow_internal" {`,
      `  name        = "allow-${slug(hostname)}-subnet"`,
      `  description = "Permit internal traffic from ${data.cidr}"`,
      `  vpc_id      = aws_vpc.main.id`,
      `  ingress {`,
      `    from_port   = 0`,
      `    to_port     = 0`,
      `    protocol    = "-1"`,
      `    cidr_blocks = ["${data.cidr}"]`,
      `  }`,
      `}`
    );
  }

  return { code: lines.join("\n"), filename: `${hostname.toLowerCase()}-aws-vpc.tf` };
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    parseIp,
    intToIp,
    intToHex,
    toIpv4MappedIpv6,
    toReverseDns,
    getIpClass,
    calculateSubnet,
    parseCidrString,
    isIpInSubnet,
    calculateVlsm,
    summarizeNetworks,
    lookupRoute,
    parseIpv6,
    compressIpv6,
    calculateIpv6Subnet,
    generateCliConfig,
  };
}