const ipInput = document.getElementById("ip-input");
const maskSelect = document.getElementById("mask-select");
const cidrSlider = document.getElementById("cidr-slider");
const cidrLabel = document.getElementById("cidr-label");
const errorMsg = document.getElementById("error-msg");
const shareLinkBtn = document.getElementById("share-link-btn");
const themeToggleBtn = document.getElementById("theme-toggle-btn");
const guideToggleBtn = document.getElementById("guide-toggle-btn");
const guideDrawer = document.getElementById("guide-drawer");
const closeGuideBtn = document.getElementById("close-guide-btn");
const glossarySearch = document.getElementById("glossary-search");
const glossaryGrid = document.getElementById("glossary-grid");
const toastEl = document.getElementById("toast");

// Inspector
const summaryTextEl = document.getElementById("summary-text");
const badgeClassEl = document.getElementById("badge-class");
const badgeScopeEl = document.getElementById("badge-scope");
const octetsEl = document.getElementById("octets");
const resultsEl = document.getElementById("results");
const netBitsEl = document.getElementById("net-bits");
const hostBitsEl = document.getElementById("host-bits");
const stepsListEl = document.getElementById("steps-list");
const devicesInput = document.getElementById("devices-input");
const findCidrBtn = document.getElementById("find-cidr-btn");
const plannerMsg = document.getElementById("planner-msg");
const andIpBin = document.getElementById("and-ip-bin");
const andIpDec = document.getElementById("and-ip-dec");
const andMaskBin = document.getElementById("and-mask-bin");
const andMaskDec = document.getElementById("and-mask-dec");
const andNetBin = document.getElementById("and-net-bin");
const andNetDec = document.getElementById("and-net-dec");

// Tree & VLSM
const treeParentLabel = document.getElementById("tree-parent-label");
const treeBarEl = document.getElementById("tree-bar");
const treeTableBody = document.getElementById("tree-table-body");
const resetTreeBtn = document.getElementById("reset-tree-btn");
const vlsmParentLabel = document.getElementById("vlsm-parent-label");
const vlsmInputsEl = document.getElementById("vlsm-inputs");
const addVlsmRowBtn = document.getElementById("add-vlsm-row");
const resetVlsmBtn = document.getElementById("reset-vlsm-btn");
const vlsmRfc3021 = document.getElementById("vlsm-rfc3021");
const vlsmBarEl = document.getElementById("vlsm-bar");
const vlsmStatsEl = document.getElementById("vlsm-stats");
const vlsmTableBody = document.getElementById("vlsm-table-body");
const exportCsvBtn = document.getElementById("export-csv-btn");
const exportJsonBtn = document.getElementById("export-json-btn");

// LPM Router Lab
const destIpInput = document.getElementById("dest-ip-input");
const sendPacketBtn = document.getElementById("send-packet-btn");
const simArena = document.getElementById("sim-arena");
const packetDot = document.getElementById("packet-dot");
const simSrcIp = document.getElementById("sim-src-ip");
const simPeerName = document.getElementById("sim-peer-name");
const simPeerIp = document.getElementById("sim-peer-ip");
const simGwIp = document.getElementById("sim-gw-ip");
const simBranchIp = document.getElementById("sim-branch-ip");
const simExtIp = document.getElementById("sim-ext-ip");
const simLog = document.getElementById("sim-log");
const packetHeadersEl = document.getElementById("packet-headers");
const routeTableBody = document.getElementById("route-table-body");
const cmpPrefix = document.getElementById("cmp-prefix");
const bitCompareEl = document.getElementById("bit-compare");
const nodeSource = document.getElementById("node-source");
const nodePeer = document.getElementById("node-peer");
const nodeRouter = document.getElementById("node-router");
const nodeBranch = document.getElementById("node-branch");
const nodeOutside = document.getElementById("node-outside");

// IPv6 Studio
const ipv6Input = document.getElementById("ipv6-input");
const ipv6Prefix = document.getElementById("ipv6-prefix");
const ipv6PrefixLabel = document.getElementById("ipv6-prefix-label");
const ipv6Error = document.getElementById("ipv6-error");
const ipv6Results = document.getElementById("ipv6-results");

// Interactive CLI Builder & Supernet
const cfgActiveCidr = document.getElementById("cfg-active-cidr");
const cliHostname = document.getElementById("cli-hostname");
const cliIface = document.getElementById("cli-iface");
const cliIpMode = document.getElementById("cli-ip-mode");
const cliVlan = document.getElementById("cli-vlan");
const cliDns = document.getElementById("cli-dns");
const cliNextHop = document.getElementById("cli-nexthop");
const cliOspfArea = document.getElementById("cli-ospf-area");
const cliOptIface = document.getElementById("cli-opt-iface");
const cliOptDhcp = document.getElementById("cli-opt-dhcp");
const cliOptOspf = document.getElementById("cli-opt-ospf");
const cliOptStatic = document.getElementById("cli-opt-static");
const cliOptAcl = document.getElementById("cli-opt-acl");
const cliOptVerify = document.getElementById("cli-opt-verify");
const cliTermTitle = document.getElementById("cli-term-title");
const configOutput = document.getElementById("config-output");
const copyCfgBtn = document.getElementById("copy-cfg-btn");
const downloadCfgBtn = document.getElementById("download-cfg-btn");
const memberSubnetLabel = document.getElementById("member-subnet-label");
const memberIpInput = document.getElementById("member-ip-input");
const memberResultEl = document.getElementById("member-result");
const supernetInput = document.getElementById("supernet-input");
const summarizeBtn = document.getElementById("summarize-btn");
const supernetOutput = document.getElementById("supernet-output");

// Architecture & Drill
const archActiveIp = document.getElementById("arch-active-ip");
const classTableBody = document.getElementById("class-table-body");
const cidrRefBody = document.getElementById("cidr-ref-body");
const quizStreakEl = document.getElementById("quiz-streak");
const quizQuestionEl = document.getElementById("quiz-question");
const quizOptionsEl = document.getElementById("quiz-options");
const quizFeedbackEl = document.getElementById("quiz-feedback");
const nextQuizBtn = document.getElementById("next-quiz-btn");

const BIT_WEIGHTS = [128, 64, 32, 16, 8, 4, 2, 1];
const PALETTE = [
  "#38bdf8", "#34d399", "#fbbf24", "#f472b6",
  "#a78bfa", "#fb923c", "#2dd4bf", "#f87171",
  "#60a5fa", "#4ade80", "#facc15", "#e879f9",
];

const PLATFORM_META = {
  cisco: { label: "Cisco IOS", defaultIface: "GigabitEthernet0/0" },
  junos: { label: "Juniper Junos", defaultIface: "ge-0/0/0" },
  mikrotik: { label: "MikroTik RouterOS", defaultIface: "ether1" },
  arista: { label: "Arista EOS", defaultIface: "Ethernet1" },
  linux: { label: "Linux / Netplan", defaultIface: "eth0" },
  terraform: { label: "Terraform AWS VPC", defaultIface: "vpc-main" },
};

const KNOWN_DEFAULT_IFACES = new Set(Object.values(PLATFORM_META).map((m) => m.defaultIface));

const GLOSSARY_TERMS = [
  { term: "CIDR", full: "Classless Inter-Domain Routing (RFC 4632)", desc: "Modern IP notation using a slash (like /24) to specify how many bits identify the network prefix instead of rigid A/B/C classes.", ex: "Example: 192.168.10.0/24 = 24 network bits + 8 host bits" },
  { term: "Subnet Mask", full: "32-Bit Network Boundary Filter", desc: "Dotted-decimal equivalent of a CIDR prefix. Devices perform Bitwise AND with this mask to extract the Network ID.", ex: "Example: /24 = 255.255.255.0" },
  { term: "Wildcard Mask", full: "Inverse Subnet Mask", desc: "Bitwise opposite of a subnet mask (0s match, 1s ignore). Required by Cisco OSPF network statements and ACLs.", ex: "Example: /24 mask 255.255.255.0 -> wildcard 0.0.0.255" },
  { term: "VLSM", full: "Variable Length Subnet Masking", desc: "Dividing one parent block into subnets of different sizes so each department only consumes the IPs it needs.", ex: "Example: Split /24 into /25 (126), /26 (62), and /30 (2)" },
  { term: "LPM", full: "Longest Prefix Match", desc: "Core router lookup rule: when multiple routes match a destination IP, the route with the highest /prefix length always wins.", ex: "Example: 10.20.5.100/32 beats 10.20.5.0/24 and 0.0.0.0/0" },
  { term: "OSPF", full: "Open Shortest Path First", desc: "Dynamic link-state routing protocol that automatically shares subnet routes between routers in the same area (e.g., Area 0).", ex: "Cisco CLI: network 192.168.10.0 0.0.0.255 area 0" },
  { term: "VLAN", full: "Virtual Local Area Network & SVI", desc: "Logically isolates broadcast domains on a switch; an SVI (interface Vlan10) acts as the Layer-3 gateway for that VLAN.", ex: "Cisco CLI: vlan 10 -> interface Vlan10 -> ip address ..." },
  { term: "DHCP", full: "Dynamic Host Configuration Protocol", desc: "Automatically leases IP addresses, subnet masks, gateways, and DNS servers to joining devices while excluding static router IPs.", ex: "Cisco CLI: ip dhcp pool LAN -> network 192.168.10.0 255.255.255.0" },
  { term: "Supernetting", full: "Route Aggregation / Summarization", desc: "Merging contiguous smaller subnets into one shorter CIDR block to keep router tables compact and fast.", ex: "Example: Four /24 blocks summarize into one /22" },
  { term: "IPv6", full: "Internet Protocol Version 6 (RFC 4291 / 5952)", desc: "128-bit successor to IPv4 written in 8 hex groups. Uses :: to collapse zeros and standardizes LANs at /64.", ex: "Example: 2001:db8:abcd::/48 holds 65,536 /64 LANs" },
  { term: "RFC 1918", full: "Private IPv4 Address Space", desc: "Non-routable internal ranges (10/8, 172.16/12, 192.168/16) freely reused in homes, offices, and cloud VPCs behind NAT.", ex: "Example: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16" },
  { term: "IaC", full: "Infrastructure as Code", desc: "Defining cloud networks, VPCs, and subnets in versioned code files (like Terraform or Netplan) instead of manual clicks.", ex: "Example: Terraform aws_vpc + aws_subnet blocks" },
];

const CLASS_REFERENCE = [
  { letter: "A", bits: "0xxxxxxx", octet: "0 – 127", range: "0.0.0.0 – 127.255.255.255", mask: "255.0.0.0 (/8)", notes: "Very large networks (16.7M hosts). Includes 10.0.0.0/8 private and 127.0.0.0/8 loopback." },
  { letter: "B", bits: "10xxxxxx", octet: "128 – 191", range: "128.0.0.0 – 191.255.255.255", mask: "255.255.0.0 (/16)", notes: "Mid-to-large enterprises (65,534 hosts). Includes 172.16.0.0/12 private." },
  { letter: "C", bits: "110xxxxx", octet: "192 – 223", range: "192.0.0.0 – 223.255.255.255", mask: "255.255.255.0 (/24)", notes: "Small LANs (254 hosts). Includes 192.168.0.0/16 private." },
  { letter: "D", bits: "1110xxxx", octet: "224 – 239", range: "224.0.0.0 – 239.255.255.255", mask: "N/A (Multicast)", notes: "Group multicast delivery (OSPF, VRRP, mDNS). Not assigned to unicast hosts." },
  { letter: "E", bits: "1111xxxx", octet: "240 – 255", range: "240.0.0.0 – 255.255.255.255", mask: "N/A (Reserved)", notes: "Experimental / IETF reserved. 255.255.255.255 is limited broadcast." },
];

let currentData = null;
let activeTab = "inspector";
let activeCfgKind = "cisco";
let lastCliOutput = { code: "", filename: "config.txt" };
let lastVlsmResult = null;
let subnetTreeRoot = null;
let subnetTreeBaseKey = "";
let simTimers = [];
let quizScore = 0;
let quizStreak = 0;
let activeQuiz = null;
let toastTimer = null;

let vlsmRequirements = [
  { name: "Engineering LAN", hosts: 100 },
  { name: "Operations Wi-Fi", hosts: 45 },
  { name: "Guest VLAN", hosts: 20 },
  { name: "Core WAN Link", hosts: 2 },
];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2000);
}

function copyText(value, label = "Copied to clipboard") {
  if (!navigator.clipboard) return;
  navigator.clipboard.writeText(value).then(() => showToast(label));
}

function downloadFile(filename, content, mime = "text/plain") {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

// ===== THEME TOGGLE =====
themeToggleBtn.addEventListener("click", () => {
  const root = document.documentElement;
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  themeToggleBtn.textContent = next === "dark" ? "Light Mode" : "Dark Mode";
});

// ===== GLOSSARY MODAL =====
function renderGlossary(filter = "", highlightTerm = "") {
  const q = filter.trim().toLowerCase();
  const matches = GLOSSARY_TERMS.filter(
    (g) => !q || g.term.toLowerCase().includes(q) || g.full.toLowerCase().includes(q) || g.desc.toLowerCase().includes(q)
  );
  glossaryGrid.innerHTML = matches.length
    ? matches.map((g) => `
      <div class="glossary-card ${highlightTerm && g.term.toLowerCase() === highlightTerm.toLowerCase() ? "highlight" : ""}">
        <div class="glossary-term">${escapeHtml(g.term)}</div>
        <div class="glossary-full">${escapeHtml(g.full)}</div>
        <div class="glossary-desc">${escapeHtml(g.desc)}</div>
        <div class="glossary-ex">${escapeHtml(g.ex)}</div>
      </div>`).join("")
    : `<p style="color:var(--text-muted);font-size:0.86rem;">No matching terms found.</p>`;
}

function openGuide(focusTerm = "") {
  glossarySearch.value = focusTerm;
  renderGlossary(focusTerm, focusTerm);
  guideDrawer.classList.add("open");
  setTimeout(() => glossarySearch.focus(), 50);
}
function closeGuide() { guideDrawer.classList.remove("open"); }

guideToggleBtn.addEventListener("click", () => openGuide(""));
closeGuideBtn.addEventListener("click", closeGuide);
guideDrawer.addEventListener("click", (e) => { if (e.target === guideDrawer) closeGuide(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && guideDrawer.classList.contains("open")) closeGuide(); });
glossarySearch.addEventListener("input", () => renderGlossary(glossarySearch.value));
document.querySelectorAll(".term-chip").forEach((chip) => {
  chip.addEventListener("click", () => openGuide(chip.dataset.term));
});

// ===== URL PERMALINK =====
function loadFromUrlHash() {
  if (!window.location.hash.startsWith("#")) return;
  const params = new URLSearchParams(window.location.hash.slice(1));
  const ip = params.get("ip");
  const p = params.get("p");
  const tab = params.get("tab");
  if (ip && parseIp(ip) !== null) ipInput.value = ip;
  if (p !== null && Number.isInteger(Number(p)) && Number(p) >= 0 && Number(p) <= 32) cidrSlider.value = Number(p);
  if (tab && document.getElementById(`tab-${tab}`)) switchTab(tab);
}

shareLinkBtn.addEventListener("click", () => {
  if (!currentData) return;
  const params = new URLSearchParams({ ip: currentData.ip, p: String(currentData.prefix), tab: activeTab });
  const url = `${window.location.origin}${window.location.pathname}#${params.toString()}`;
  window.history.replaceState(null, "", `#${params.toString()}`);
  copyText(url, "Shareable permalink copied");
});

// ===== INIT DROPDOWN & CIDR TABLE =====
function initStaticControls() {
  for (let p = 0; p <= 32; p++) {
    const maskInt = p === 0 ? 0 : (0xffffffff << (32 - p)) >>> 0;
    const wildcardInt = (~maskInt) >>> 0;
    const maskStr = intToIp(maskInt);
    const wildcardStr = intToIp(wildcardInt);
    const total = Math.pow(2, 32 - p);
    const usable = p === 32 ? 1 : p === 31 ? 2 : total - 2;

    const opt = document.createElement("option");
    opt.value = String(p);
    opt.textContent = `/${p} — ${maskStr}`;
    if (p === 24) opt.selected = true;
    maskSelect.appendChild(opt);

    const tr = document.createElement("tr");
    tr.className = "clickable-row";
    tr.dataset.prefix = String(p);
    tr.innerHTML = `
      <td class="mono"><strong>/${p}</strong></td>
      <td class="mono">${maskStr}</td>
      <td class="mono">${wildcardStr}</td>
      <td class="mono">${total.toLocaleString()}</td>
      <td class="mono">${usable.toLocaleString()}</td>
    `;
    tr.addEventListener("click", () => { cidrSlider.value = p; update(); switchTab("inspector"); });
    cidrRefBody.appendChild(tr);
  }
}

function switchTab(tabName) {
  activeTab = tabName;
  document.querySelectorAll(".tab-btn").forEach((b) => b.classList.toggle("active", b.dataset.tab === tabName));
  document.querySelectorAll(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === `tab-${tabName}`));
  if (tabName === "routing" && currentData) renderRoutingEvaluation();
  if (tabName === "designer" && currentData) { renderSubnetTree(); renderVlsm(); }
  if (tabName === "configs" && currentData) renderConfigs();
}
document.querySelectorAll(".tab-btn").forEach((btn) => btn.addEventListener("click", () => switchTab(btn.dataset.tab)));

// ===== TAB 1: CIDR INSPECTOR & BIT LAB =====
function renderSummary(data) {
  const hostBits = 32 - data.prefix;
  badgeClassEl.textContent = `Class ${data.ipClass.letter}`;
  badgeScopeEl.textContent = data.scope;

  if (data.prefix === 32) {
    summaryTextEl.innerHTML = `<code>${data.ip}/32</code> locks all <strong>32 bits</strong> to target <strong>1 single host</strong> (mask <code>255.255.255.255</code>)—used for firewall rules, loopbacks, and pinned routes.`;
    return;
  }
  if (data.prefix === 31) {
    summaryTextEl.innerHTML = `<code>${data.cidr}</code> is an RFC 3021 point-to-point link providing <strong>2 usable addresses</strong> (<code>${data.firstHost}</code> and <code>${data.lastHost}</code>) with zero wasted IPs.`;
    return;
  }
  summaryTextEl.innerHTML = `<code>${data.cidr}</code> uses the first <strong>${data.prefix} bits</strong> to name the network and the last <strong>${hostBits} bits</strong> for devices—providing <strong>${data.usableHosts.toLocaleString()} usable IPs</strong> (<code>${data.firstHost}</code> to <code>${data.lastHost}</code>), bounded by Network ID <code>${data.network}</code> and Broadcast <code>${data.broadcast}</code>.`;
}

function toggleBitAt(bitIndex) {
  const rawIp = ipInput.value.split("/")[0];
  const currentInt = parseIp(rawIp);
  if (currentInt === null) return;
  const nextInt = (currentInt ^ ((1 << (31 - bitIndex)) >>> 0)) >>> 0;
  ipInput.value = intToIp(nextInt);
  update();
}

function renderBits(data) {
  octetsEl.innerHTML = "";
  const decParts = data.ip.split(".");
  for (let octet = 0; octet < 4; octet++) {
    const box = document.createElement("div");
    box.className = "octet-box";
    const dec = document.createElement("div");
    dec.className = "octet-dec";
    dec.textContent = `Octet ${octet + 1} · ${decParts[octet]}`;
    const weightsGrid = document.createElement("div");
    weightsGrid.className = "bit-weights";
    const bitsGrid = document.createElement("div");
    bitsGrid.className = "bits";

    const activeWeights = [];
    for (let b = 0; b < 8; b++) {
      const bitIndex = octet * 8 + b;
      const bitChar = data.ipBinary[bitIndex];
      const weight = BIT_WEIGHTS[b];
      const wSpan = document.createElement("span");
      wSpan.className = `bit-weight ${bitChar === "1" ? "active" : ""}`;
      wSpan.textContent = weight;
      weightsGrid.appendChild(wSpan);

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `bit-btn ${bitIndex < data.prefix ? "net" : "host"} ${bitChar === "1" ? "is-one" : ""}`;
      btn.textContent = bitChar;
      btn.title = `Toggle bit ${bitIndex + 1} (weight ${weight})`;
      btn.addEventListener("click", () => toggleBitAt(bitIndex));
      bitsGrid.appendChild(btn);
      if (bitChar === "1") activeWeights.push(weight);
    }

    const mathLine = document.createElement("div");
    mathLine.className = "octet-math";
    mathLine.textContent = activeWeights.length ? `${activeWeights.join(" + ")} = ${decParts[octet]}` : "0";
    box.appendChild(dec);
    box.appendChild(weightsGrid);
    box.appendChild(bitsGrid);
    box.appendChild(mathLine);
    octetsEl.appendChild(box);
  }

  andIpBin.textContent = formatBinaryOctets(data.ipBinary);
  andIpDec.textContent = data.ip;
  andMaskBin.textContent = formatBinaryOctets(data.maskBinary);
  andMaskDec.textContent = data.mask;
  andNetBin.textContent = formatBinaryOctets(data.networkBinary);
  andNetDec.textContent = data.network;
}

function renderMetrics(data) {
  const hostBits = 32 - data.prefix;
  const items = [
    { label: "CIDR Block", value: data.cidr, accent: true, desc: `Short network name: starts at ${data.network} with ${data.prefix} locked prefix bits.` },
    { label: "Usable Hosts", value: data.usableHosts.toLocaleString(), accent: true, desc: data.prefix >= 31 ? "Point-to-point / single-host rule applied." : `2^${hostBits} (${data.totalAddresses.toLocaleString()}) total slots minus Network & Broadcast.` },
    { label: "Network Address", value: data.network, desc: "First IP in the block (all host bits 0). Names the subnet; not assigned to PCs." },
    { label: "Broadcast Address", value: data.broadcast, desc: "Last IP in the block (all host bits 1). Delivers packets to every local device." },
    { label: "First Usable Host", value: data.firstHost, desc: "Lowest assignable device IP (usually configured on the default gateway)." },
    { label: "Last Usable Host", value: data.lastHost, desc: "Highest assignable device IP before the broadcast address." },
    { label: "Subnet Mask", value: data.mask, desc: `Dotted-decimal equivalent of /${data.prefix} used by OS network stacks.` },
    { label: "Wildcard Mask", value: data.wildcard, desc: "Inverse mask used in router firewall rules (ACLs) and OSPF statements." },
    { label: "Historical Class", value: `Class ${data.ipClass.letter} (${data.ipClass.leadingBits}…)`, desc: `Pre-CIDR classful default mask: ${data.ipClass.defaultMask}.` },
    { label: "Hexadecimal", value: data.hex, desc: "32-bit hex encoding seen in packet captures and network firmware." },
    { label: "Unsigned 32-Bit Int", value: String(data.ipInt), desc: "Numeric integer stored in IPAM databases and fast lookup tables." },
    { label: "IPv4-Mapped IPv6", value: data.ipv6Mapped, desc: "RFC 4291 dual-stack socket representation." },
    { label: "Reverse DNS PTR", value: data.reverseDns, desc: "Zone format used to resolve an IP address back to a domain name." },
    { label: "Address Scope", value: data.scope, desc: "Determines whether the IP is globally routable or private/special-use." },
  ];

  resultsEl.innerHTML = "";
  for (const item of items) {
    const card = document.createElement("div");
    card.className = "metric";
    card.innerHTML = `
      <div class="metric-top">
        <span class="metric-label">${item.label}</span>
        <button type="button" class="copy-mini">Copy</button>
      </div>
      <div class="metric-value ${item.accent ? "accent" : ""}">${escapeHtml(item.value)}</div>
      <div class="metric-desc">${escapeHtml(item.desc)}</div>
    `;
    card.querySelector(".copy-mini").addEventListener("click", () => copyText(item.value, `Copied ${item.label}`));
    resultsEl.appendChild(card);
  }
}

function renderSteps(data) {
  const hostBits = 32 - data.prefix;
  const steps = [
    { title: `Split 32 bits at /${data.prefix}`, body: `First <code>${data.prefix} bits</code> lock the network prefix; remaining <code>32 - ${data.prefix} = ${hostBits} bits</code> identify hosts.` },
    { title: "Compute total block size", body: `<code>2^${hostBits} = ${data.totalAddresses.toLocaleString()}</code> total IPv4 addresses fit inside this block.` },
    { title: "Find Network ID via Bitwise AND", body: `<code>${data.ip} &amp; ${data.mask}</code> zeroes all host bits, producing <code>${data.network}</code>.` },
    { title: "Find Broadcast & Usable Range", body: data.prefix >= 31 ? `Special prefix <code>/${data.prefix}</code> provides <code>${data.usableHosts}</code> usable IP(s): <code>${data.firstHost}</code> – <code>${data.lastHost}</code>.` : `<code>${data.network} | ${data.wildcard}</code> yields Broadcast <code>${data.broadcast}</code>, leaving <code>${data.usableHosts.toLocaleString()}</code> usable devices (<code>${data.firstHost}</code> – <code>${data.lastHost}</code>).` },
  ];
  stepsListEl.innerHTML = steps.map((s, i) => `
    <div class="step-item">
      <div class="step-num">${i + 1}</div>
      <div class="step-body"><strong>${s.title}</strong><p>${s.body}</p></div>
    </div>
  `).join("");
}

function pickPrefixForDevices() {
  const needed = Number(devicesInput.value);
  if (!Number.isInteger(needed) || needed < 1 || needed > 4294967294) {
    plannerMsg.textContent = "Enter a valid whole number between 1 and 4,294,967,294.";
    return;
  }
  let chosen = 32;
  if (needed > 1) {
    for (let p = 30; p >= 0; p--) {
      if (Math.pow(2, 32 - p) - 2 >= needed) { chosen = p; break; }
    }
  }
  cidrSlider.value = chosen;
  update();
  const cap = chosen === 32 ? 1 : Math.pow(2, 32 - chosen) - 2;
  plannerMsg.textContent = `Optimal prefix: /${chosen} (${intToIp((0xffffffff << (32 - chosen)) >>> 0)}) — supports ${cap.toLocaleString()} usable devices (${(cap - needed).toLocaleString()} spare).`;
}

// ===== TAB 2: TREE & VLSM =====
function createTreeNode(networkInt, prefix, label = "Segment") {
  return { networkInt: networkInt >>> 0, prefix, label, children: null };
}

function ensureTreeInitialized(data, forceReset = false) {
  const key = `${data.network}/${data.prefix}`;
  if (forceReset || subnetTreeBaseKey !== key || !subnetTreeRoot) {
    subnetTreeBaseKey = key;
    subnetTreeRoot = createTreeNode(data.networkInt, data.prefix, "Root Block");
    if (data.prefix <= 30) {
      splitTreeNode(subnetTreeRoot);
      subnetTreeRoot.children[0].label = "Production LAN";
      subnetTreeRoot.children[1].label = "Staging / Services";
    }
  }
}

function splitTreeNode(node) {
  if (node.prefix >= 32) return;
  const nextPrefix = node.prefix + 1;
  const halfSize = Math.pow(2, 32 - nextPrefix);
  node.children = [
    createTreeNode(node.networkInt, nextPrefix, `${node.label} A`),
    createTreeNode((node.networkInt + halfSize) >>> 0, nextPrefix, `${node.label} B`),
  ];
}

function collectTreeLeaves(node, parent = null, out = []) {
  if (!node.children) out.push({ node, parent });
  else {
    collectTreeLeaves(node.children[0], node, out);
    collectTreeLeaves(node.children[1], node, out);
  }
  return out;
}

function renderSubnetTree() {
  if (!currentData) return;
  ensureTreeInitialized(currentData);
  treeParentLabel.textContent = currentData.cidr;
  const leaves = collectTreeLeaves(subnetTreeRoot);
  const totalBase = currentData.totalAddresses;

  treeBarEl.innerHTML = "";
  treeTableBody.innerHTML = "";

  leaves.forEach(({ node, parent }, idx) => {
    const sub = calculateSubnet(intToIp(node.networkInt), node.prefix);
    const pct = (sub.totalAddresses / totalBase) * 100;
    const color = PALETTE[idx % PALETTE.length];

    const seg = document.createElement("div");
    seg.className = "space-seg";
    seg.style.width = `${Math.max(pct, 1.5)}%`;
    seg.style.background = color;
    seg.title = `${node.label}: ${sub.cidr}`;
    seg.textContent = pct >= 10 ? `${sub.cidr}` : `/${sub.prefix}`;
    treeBarEl.appendChild(seg);

    const canMerge = parent && !parent.children[0].children && !parent.children[1].children;
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><input type="text" class="tree-label-input" value="${escapeHtml(node.label)}" /></td>
      <td class="mono" style="color:var(--accent);font-weight:700;">${sub.cidr}</td>
      <td class="mono">${sub.mask}</td>
      <td class="mono">${sub.firstHost} – ${sub.lastHost}</td>
      <td class="mono">${sub.broadcast}</td>
      <td class="mono">${sub.usableHosts.toLocaleString()}</td>
      <td class="mono">
        <button type="button" class="btn-ghost split-btn" ${node.prefix >= 32 ? "disabled" : ""}>Split</button>
        ${canMerge ? `<button type="button" class="btn-ghost merge-btn">Merge</button>` : ""}
      </td>
    `;
    tr.querySelector(".tree-label-input").addEventListener("input", (e) => { node.label = e.target.value; });
    tr.querySelector(".split-btn").addEventListener("click", () => { splitTreeNode(node); renderSubnetTree(); });
    const mergeBtn = tr.querySelector(".merge-btn");
    if (mergeBtn) mergeBtn.addEventListener("click", () => { parent.children = null; renderSubnetTree(); });
    treeTableBody.appendChild(tr);
  });
}

resetTreeBtn.addEventListener("click", () => {
  if (!currentData) return;
  ensureTreeInitialized(currentData, true);
  renderSubnetTree();
});

function renderVlsmInputs() {
  vlsmInputsEl.innerHTML = "";
  vlsmRequirements.forEach((req, idx) => {
    const row = document.createElement("div");
    row.className = "vlsm-row";
    row.innerHTML = `
      <input type="text" value="${escapeHtml(req.name)}" placeholder="Segment name" />
      <input type="number" min="1" value="${req.hosts}" placeholder="Hosts needed" />
      <button type="button" class="btn-ghost btn-danger">Remove</button>
    `;
    const [nameEl, hostsEl, delBtn] = row.children;
    nameEl.addEventListener("input", () => { vlsmRequirements[idx].name = nameEl.value; renderVlsm(); renderConfigs(); });
    hostsEl.addEventListener("input", () => { vlsmRequirements[idx].hosts = Number(hostsEl.value); renderVlsm(); renderConfigs(); });
    delBtn.addEventListener("click", () => { vlsmRequirements.splice(idx, 1); renderVlsmInputs(); renderVlsm(); renderConfigs(); });
    vlsmInputsEl.appendChild(row);
  });
}

function renderVlsm() {
  if (!currentData) return;
  vlsmParentLabel.textContent = currentData.cidr;
  const res = calculateVlsm(currentData.network, currentData.prefix, vlsmRequirements, vlsmRfc3021.checked);
  lastVlsmResult = res;

  vlsmBarEl.innerHTML = "";
  res.allocations.forEach((item, i) => {
    if (item.overflow) return;
    const pct = (item.subnet.totalAddresses / res.base.totalAddresses) * 100;
    const seg = document.createElement("div");
    seg.className = "space-seg";
    seg.style.width = `${Math.max(pct, 1.5)}%`;
    seg.style.background = PALETTE[i % PALETTE.length];
    seg.title = `${item.name}: ${item.subnet.cidr}`;
    seg.textContent = pct >= 9 ? `${item.name} /${item.subnet.prefix}` : `/${item.subnet.prefix}`;
    vlsmBarEl.appendChild(seg);
  });

  if (res.remainingIps > 0) {
    const freePct = (res.remainingIps / res.base.totalAddresses) * 100;
    const freeSeg = document.createElement("div");
    freeSeg.className = "space-seg space-free";
    freeSeg.style.width = `${freePct}%`;
    freeSeg.textContent = freePct >= 14 ? `Unallocated (${res.remainingIps.toLocaleString()} IPs)` : "";
    vlsmBarEl.appendChild(freeSeg);
  }

  vlsmStatsEl.className = `alert-box ${res.overflow ? "err" : "ok"}`;
  vlsmStatsEl.innerHTML = res.overflow
    ? `<strong>Capacity Exceeded:</strong> Segments exceed <code>${res.base.cidr}</code> (${res.base.totalAddresses.toLocaleString()} total IPs). Decrease parent CIDR prefix to expand capacity.`
    : `<strong>Valid VLSM Plan:</strong> Allocated <strong>${res.totalAllocatedIps.toLocaleString()}</strong> of ${res.base.totalAddresses.toLocaleString()} IPs (<strong>${res.spaceUsedPct}%</strong> used, <strong>${res.remainingIps.toLocaleString()}</strong> free).`;

  vlsmTableBody.innerHTML = res.allocations.map((item) => {
    if (item.overflow) {
      return `<tr>
        <td><strong>${escapeHtml(item.name)}</strong></td>
        <td class="mono">${item.requestedHosts.toLocaleString()}</td>
        <td colspan="6" style="color:var(--rose);font-weight:600;">Overflow: needs /${item.requiredPrefix} (${item.requiredBlockSize.toLocaleString()} IPs)</td>
      </tr>`;
    }
    const s = item.subnet;
    return `<tr>
      <td><strong>${escapeHtml(item.name)}</strong></td>
      <td class="mono">${item.requestedHosts.toLocaleString()}</td>
      <td class="mono" style="color:var(--accent);font-weight:700;">${s.cidr}</td>
      <td class="mono">${s.mask}</td>
      <td class="mono">${s.firstHost} – ${s.lastHost}</td>
      <td class="mono">${s.broadcast}</td>
      <td class="mono">${s.usableHosts.toLocaleString()}</td>
      <td class="mono">${item.utilization}%</td>
    </tr>`;
  }).join("");
}

exportCsvBtn.addEventListener("click", () => {
  if (!lastVlsmResult) return;
  const rows = [["Segment", "Requested Hosts", "CIDR", "Mask", "First Host", "Last Host", "Broadcast", "Usable Hosts", "Utilization %"]];
  lastVlsmResult.allocations.forEach((a) => {
    if (!a.overflow) rows.push([a.name, a.requestedHosts, a.subnet.cidr, a.subnet.mask, a.subnet.firstHost, a.subnet.lastHost, a.subnet.broadcast, a.subnet.usableHosts, `${a.utilization}%`]);
  });
  downloadFile("vlsm-plan.csv", rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n"), "text/csv");
  showToast("Exported vlsm-plan.csv");
});

exportJsonBtn.addEventListener("click", () => {
  if (!lastVlsmResult) return;
  const payload = {
    parentNetwork: lastVlsmResult.base.cidr,
    spaceUsedPct: lastVlsmResult.spaceUsedPct,
    remainingIps: lastVlsmResult.remainingIps,
    allocations: lastVlsmResult.allocations.filter((a) => !a.overflow).map((a) => ({
      segment: a.name, requestedHosts: a.requestedHosts, cidr: a.subnet.cidr, mask: a.subnet.mask,
      firstHost: a.subnet.firstHost, lastHost: a.subnet.lastHost, broadcast: a.subnet.broadcast,
      usableHosts: a.subnet.usableHosts, utilizationPct: a.utilization,
    })),
  };
  downloadFile("vlsm-plan.json", JSON.stringify(payload, null, 2), "application/json");
  showToast("Exported vlsm-plan.json");
});

addVlsmRowBtn.addEventListener("click", () => {
  vlsmRequirements.push({ name: `VLAN ${vlsmRequirements.length + 1}`, hosts: 14 });
  renderVlsmInputs(); renderVlsm(); renderConfigs();
});
resetVlsmBtn.addEventListener("click", () => {
  vlsmRequirements = [
    { name: "Engineering LAN", hosts: 100 },
    { name: "Operations Wi-Fi", hosts: 45 },
    { name: "Guest VLAN", hosts: 20 },
    { name: "Core WAN Link", hosts: 2 },
  ];
  renderVlsmInputs(); renderVlsm(); renderConfigs();
});
vlsmRfc3021.addEventListener("change", () => { renderVlsm(); renderConfigs(); });

// ===== TAB 3: LPM ROUTER & PACKET SIMULATOR =====
function getActiveRoutingTable() {
  if (!currentData) return [];
  return [
    { cidr: currentData.cidr, nextHop: "On-Link (ARP)", iface: "eth0", label: "Connected Local LAN", metric: 0, targetNode: "peer" },
    { cidr: "10.20.5.100/32", nextHop: "10.20.5.1", iface: "tun0", label: "Pinned Host Route (/32)", metric: 5, targetNode: "branch" },
    { cidr: "10.20.5.0/24", nextHop: "10.20.5.1", iface: "tun0", label: "Branch Office Static", metric: 10, targetNode: "branch" },
    { cidr: "10.20.0.0/16", nextHop: "10.20.0.254", iface: "tun1", label: "Regional Corporate VPN", metric: 20, targetNode: "branch" },
    { cidr: "0.0.0.0/0", nextHop: currentData.firstHost, iface: "wan0", label: "Default Gateway (Internet)", metric: 100, targetNode: "outside" },
  ];
}

function clearSimHighlights() {
  simTimers.forEach(clearTimeout);
  simTimers = [];
  [nodeSource, nodePeer, nodeRouter, nodeBranch, nodeOutside].forEach((n) => {
    n.classList.remove("active-green", "active-amber", "active-violet", "active-pink");
  });
  packetDot.style.opacity = "0";
}

function getNodeCenter(nodeEl) {
  const arenaRect = simArena.getBoundingClientRect();
  const nodeRect = nodeEl.getBoundingClientRect();
  return {
    x: nodeRect.left - arenaRect.left + nodeRect.width / 2,
    y: nodeRect.top - arenaRect.top + nodeRect.height / 2,
  };
}

function movePacket(toNode, color, immediate = false) {
  const pos = getNodeCenter(toNode);
  packetDot.style.background = color;
  packetDot.style.boxShadow = `0 0 18px ${color}`;
  if (immediate) {
    const prev = packetDot.style.transition;
    packetDot.style.transition = "none";
    packetDot.style.left = `${pos.x}px`;
    packetDot.style.top = `${pos.y}px`;
    packetDot.style.opacity = "1";
    void packetDot.offsetWidth;
    packetDot.style.transition = prev;
  } else {
    packetDot.style.left = `${pos.x}px`;
    packetDot.style.top = `${pos.y}px`;
    packetDot.style.opacity = "1";
  }
}

function renderPacketHeaders(srcIp, dstIp, l2DstMac, ttl, decision) {
  const cells = [
    { k: "L3 Source IP (End-to-End)", v: srcIp },
    { k: "L3 Destination IP (End-to-End)", v: dstIp },
    { k: "L2 Destination MAC", v: l2DstMac },
    { k: "IPv4 TTL", v: ttl },
    { k: "Forwarding Action", v: decision },
  ];
  packetHeadersEl.innerHTML = cells.map((c) => `
    <div class="hdr-cell"><div class="hdr-k">${c.k}</div><div class="hdr-v">${escapeHtml(c.v)}</div></div>
  `).join("");
}

function renderRoutingEvaluation() {
  if (!currentData) return;
  simSrcIp.textContent = currentData.ip;
  simGwIp.textContent = `GW: ${currentData.firstHost}`;
  cmpPrefix.textContent = currentData.prefix;

  const dstInt = parseIp(destIpInput.value);
  if (dstInt === null) {
    bitCompareEl.innerHTML = `<p style="color:var(--rose);font-size:0.81rem;margin-top:0.35rem;">Enter a valid destination IPv4 address.</p>`;
    routeTableBody.innerHTML = "";
    return;
  }

  const srcBin = currentData.ipBinary;
  const dstBin = intToBinary(dstInt);
  const prefix = currentData.prefix;
  const buildRow = (label, bin, other) => {
    let html = `<div class="compare-row"><span class="compare-label">${label}</span><div class="compare-bits">`;
    for (let i = 0; i < 32; i++) {
      if (i > 0 && i % 8 === 0) html += `<span class="c-sep"></span>`;
      const cls = i < prefix ? (bin[i] === other[i] ? "match" : "mismatch") : "ignored";
      html += `<span class="c-bit ${cls}">${bin[i]}</span>`;
    }
    return html + `</div></div>`;
  };
  bitCompareEl.innerHTML = buildRow(`SRC ${currentData.ip}`, srcBin, dstBin) + buildRow(`DST ${intToIp(dstInt)}`, dstBin, srcBin);

  const res = lookupRoute(destIpInput.value, getActiveRoutingTable());
  if (!res) return;
  routeTableBody.innerHTML = res.evaluated.map((e) => {
    const cls = e.isWinner ? "winner-row" : e.matched ? "match-row" : "";
    const status = e.isWinner ? "SELECTED (Longest Match)" : e.matched ? "Matched (Shorter Prefix)" : "No Match";
    return `<tr class="${cls}">
      <td class="mono"><strong>${e.cidr}</strong></td>
      <td class="mono">/${e.parsed.prefix}</td>
      <td class="mono">${e.nextHop}</td>
      <td class="mono">${e.iface}</td>
      <td>${e.label}</td>
      <td class="mono">${status}</td>
    </tr>`;
  }).join("");
  return res;
}

function runPacketSimulation() {
  if (!currentData) return;
  clearSimHighlights();
  const res = renderRoutingEvaluation();
  if (!res || !res.winner) {
    simLog.className = "alert-box err";
    simLog.innerHTML = `<strong>Invalid Destination IP:</strong> Enter a valid IPv4 address.`;
    return;
  }

  const dstIp = res.destIp;
  const dstInt = res.destInt;
  const w = res.winner;
  nodeSource.classList.add("active-green");

  if (currentData.prefix < 31 && dstInt === currentData.broadcastInt) {
    simPeerName.textContent = "All Local Hosts";
    simPeerIp.textContent = `${currentData.firstHost} – ${currentData.lastHost}`;
    movePacket(nodeSource, "#ec4899", true);
    simTimers.push(setTimeout(() => {
      movePacket(nodePeer, "#ec4899");
      nodePeer.classList.add("active-pink");
      nodeRouter.classList.add("active-pink");
    }, 80));
    simLog.className = "alert-box warn";
    simLog.innerHTML = `<strong>Subnet Broadcast:</strong> <code>${dstIp}</code> targets every device inside <code>${currentData.cidr}</code> (L2 MAC <code>FF:FF:FF:FF:FF:FF</code>). Router drops broadcast at the subnet boundary.`;
    renderPacketHeaders(currentData.ip, dstIp, "FF:FF:FF:FF:FF:FF (Broadcast)", "64", "Flood Local L2 Domain");
    return;
  }

  if (w.targetNode === "peer") {
    simPeerName.textContent = "Local Target Host";
    simPeerIp.textContent = dstIp;
    movePacket(nodeSource, "#10b981", true);
    simTimers.push(setTimeout(() => {
      movePacket(nodePeer, "#10b981");
      nodePeer.classList.add("active-green");
    }, 80));
    simLog.className = "alert-box ok";
    simLog.innerHTML = `<strong>Direct Layer-2 Delivery:</strong> Matched connected route <code>${w.cidr}</code> (<strong>/${w.parsed.prefix}</strong>). Host resolves peer MAC via ARP and delivers directly without the router.`;
    renderPacketHeaders(currentData.ip, dstIp, "00:1A:2B:3C:4D:99 (Peer MAC)", "64", "Direct L2 Frame");
    return;
  }

  const isBranch = w.targetNode === "branch";
  const finalNode = isBranch ? nodeBranch : nodeOutside;
  if (isBranch) simBranchIp.textContent = `${dstIp} (via ${w.cidr})`;
  else simExtIp.textContent = dstIp;

  movePacket(nodeSource, "#f59e0b", true);
  simLog.className = "alert-box warn";
  simLog.innerHTML = `<strong>Hop 1 → Default Gateway:</strong> Destination outside local subnet; encapsulating frame to Router MAC <code>AA:BB:CC:00:00:01</code>...`;
  renderPacketHeaders(currentData.ip, dstIp, "AA:BB:CC:00:00:01 (Gateway MAC)", "64 → 63 (Decremented)", `L3 Route via ${w.iface}`);

  simTimers.push(setTimeout(() => {
    movePacket(nodeRouter, "#f59e0b");
    nodeRouter.classList.add("active-amber");
  }, 80));

  simTimers.push(setTimeout(() => {
    movePacket(finalNode, "#a78bfa");
    finalNode.classList.add("active-violet");
    simLog.className = "alert-box ok";
    simLog.innerHTML = `<strong>LPM Selected <code>${w.cidr}</code> (${w.label}):</strong> Router decremented TTL (64 → 63), rewrote L2 MAC headers for next hop <code>${w.nextHop}</code> out <code>${w.iface}</code>, and preserved L3 IPs (<code>${currentData.ip} → ${dstIp}</code>).`;
  }, 780));
}

document.getElementById("sim-presets").addEventListener("click", (e) => {
  const btn = e.target.closest(".btn-ghost");
  if (!btn || !currentData) return;
  const t = btn.dataset.target;
  if (t === "neighbor") destIpInput.value = currentData.ip === currentData.lastHost ? currentData.firstHost : currentData.lastHost;
  else if (t === "broadcast") destIpInput.value = currentData.broadcast;
  else if (t === "branch") destIpInput.value = "10.20.5.12";
  else if (t === "pinned") destIpInput.value = "10.20.5.100";
  else if (t === "internet") destIpInput.value = "8.8.8.8";
  runPacketSimulation();
});
sendPacketBtn.addEventListener("click", runPacketSimulation);
destIpInput.addEventListener("input", renderRoutingEvaluation);

// ===== TAB 4: IPv6 STUDIO =====
function updateIpv6() {
  const p = Number(ipv6Prefix.value);
  ipv6PrefixLabel.textContent = `/${p}`;
  try {
    const v6 = calculateIpv6Subnet(ipv6Input.value, p);
    ipv6Error.textContent = "";
    const items = [
      { label: "Canonical CIDR", value: v6.cidr, accent: true, desc: "RFC 5952 compressed network prefix." },
      { label: "Address Scope", value: v6.scope, accent: true, desc: "IETF IPv6 routing scope classification." },
      { label: "Compressed IPv6", value: v6.compressed, desc: "Shortest legal notation collapsing longest zero run." },
      { label: "Expanded 128-Bit Hex", value: v6.expanded, desc: "Full 32-hex-digit canonical representation." },
      { label: "Network Start", value: v6.network, desc: "First address in this prefix (all host bits 0)." },
      { label: "Network End", value: v6.endAddress, desc: "Last address in this prefix (all host bits 1)." },
      { label: "Available /64 LANs", value: p <= 64 ? BigInt(v6.slash64Count).toLocaleString() : "N/A (> /64)", desc: "Standard SLAAC subnets contained inside this block." },
      { label: "Total 128-Bit Addresses", value: BigInt(v6.totalAddresses).toLocaleString(), desc: `Exact 2^${128 - p} address count via BigInt.` },
    ];
    ipv6Results.innerHTML = "";
    items.forEach((item) => {
      const card = document.createElement("div");
      card.className = "metric";
      card.innerHTML = `
        <div class="metric-top">
          <span class="metric-label">${item.label}</span>
          <button type="button" class="copy-mini">Copy</button>
        </div>
        <div class="metric-value ${item.accent ? "accent" : ""}">${escapeHtml(item.value)}</div>
        <div class="metric-desc">${escapeHtml(item.desc)}</div>
      `;
      card.querySelector(".copy-mini").addEventListener("click", () => copyText(item.value, `Copied ${item.label}`));
      ipv6Results.appendChild(card);
    });
  } catch (err) {
    ipv6Error.textContent = err.message;
  }
}

ipv6Input.addEventListener("input", updateIpv6);
ipv6Prefix.addEventListener("input", updateIpv6);
document.querySelectorAll(".ipv6-preset").forEach((btn) => {
  btn.addEventListener("click", () => { ipv6Input.value = btn.dataset.ip; ipv6Prefix.value = btn.dataset.p; updateIpv6(); });
});

// ===== TAB 5: INTERACTIVE CLI BUILDER & SUPERNET =====
function renderConfigs() {
  if (!currentData) return;
  cfgActiveCidr.textContent = currentData.cidr;

  const generated = generateCliConfig(
    currentData,
    {
      platform: activeCfgKind,
      hostname: cliHostname.value,
      iface: cliIface.value,
      ipMode: cliIpMode.value,
      vlanId: cliVlan.value,
      dns: cliDns.value,
      nextHop: cliNextHop.value,
      ospfArea: cliOspfArea.value,
      enableInterface: cliOptIface.checked,
      enableDhcp: cliOptDhcp.checked,
      enableOspf: cliOptOspf.checked,
      enableStatic: cliOptStatic.checked,
      enableAcl: cliOptAcl.checked,
      enableVerify: cliOptVerify.checked,
    },
    lastVlsmResult
  );

  lastCliOutput = generated;
  const meta = PLATFORM_META[activeCfgKind] || PLATFORM_META.cisco;
  cliTermTitle.textContent = `${meta.label} · ${generated.filename}`;
  configOutput.textContent = generated.code;
}

document.querySelectorAll(".cfg-tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    activeCfgKind = btn.dataset.cfg;
    document.querySelectorAll(".cfg-tab").forEach((b) => b.classList.toggle("active", b === btn));
    if (KNOWN_DEFAULT_IFACES.has(cliIface.value.trim()) || !cliIface.value.trim()) {
      cliIface.value = PLATFORM_META[activeCfgKind].defaultIface;
    }
    renderConfigs();
  });
});

[
  cliHostname, cliIface, cliIpMode, cliVlan, cliDns, cliNextHop, cliOspfArea,
  cliOptIface, cliOptDhcp, cliOptOspf, cliOptStatic, cliOptAcl, cliOptVerify,
].forEach((el) => {
  el.addEventListener("input", renderConfigs);
  el.addEventListener("change", renderConfigs);
});

copyCfgBtn.addEventListener("click", () => copyText(lastCliOutput.code, `Copied ${PLATFORM_META[activeCfgKind].label} CLI script`));
downloadCfgBtn.addEventListener("click", () => {
  downloadFile(lastCliOutput.filename, lastCliOutput.code, "text/plain");
  showToast(`Downloaded ${lastCliOutput.filename}`);
});

function updateMembershipCheck() {
  if (!currentData) return;
  memberSubnetLabel.textContent = currentData.cidr;
  const val = memberIpInput.value.trim();
  if (parseIp(val) === null) {
    memberResultEl.style.color = "var(--rose)";
    memberResultEl.textContent = "Enter a valid IPv4 address.";
    return;
  }
  const inside = isIpInSubnet(val, currentData.network, currentData.prefix);
  memberResultEl.style.color = inside ? "var(--green)" : "var(--rose)";
  memberResultEl.textContent = inside ? `MATCH — ${val} is inside ${currentData.cidr}` : `OUTSIDE — ${val} is not in ${currentData.cidr}`;
}
memberIpInput.addEventListener("input", updateMembershipCheck);

function runSupernetAudit() {
  const res = summarizeNetworks(supernetInput.value.split(/[\n,]+/));
  if (!res.summary) {
    supernetOutput.innerHTML = `<div class="alert-box err">No valid IPv4/CIDR entries found.</div>`;
    return;
  }
  let html = `<div class="alert-box ok"><strong>Summary Route:</strong> <code>${res.summary.cidr}</code> · Mask <code>${res.summary.mask}</code> · Spans <code>${res.summary.network}</code> – <code>${res.summary.broadcast}</code> (${res.summary.totalAddresses.toLocaleString()} IPs across ${res.parsed.length} blocks)</div>`;
  html += res.overlaps.length
    ? `<div class="alert-box warn"><strong>Overlaps Detected (${res.overlaps.length}):</strong> ${res.overlaps.map((o) => `<code>${o.a}</code> overlaps <code>${o.b}</code>`).join(" · ")}</div>`
    : `<div class="alert-box ok"><strong>Overlap Audit Passed:</strong> Zero collisions detected.</div>`;
  if (res.invalid.length) {
    html += `<div class="alert-box err"><strong>Ignored Invalid Entries:</strong> ${res.invalid.map((x) => `<code>${escapeHtml(x)}</code>`).join(", ")}</div>`;
  }
  supernetOutput.innerHTML = html;
}
summarizeBtn.addEventListener("click", runSupernetAudit);

// ===== TAB 6: CLASSES & VERIFICATION DRILL =====
function renderClassTable(activeLetter, activeIp) {
  archActiveIp.textContent = activeIp;
  classTableBody.innerHTML = CLASS_REFERENCE.map((c) => `
    <tr class="${c.letter === activeLetter ? "active-row" : ""}">
      <td class="mono"><strong>Class ${c.letter}</strong></td>
      <td class="mono">${c.bits}</td>
      <td class="mono">${c.octet}</td>
      <td class="mono">${c.range}</td>
      <td class="mono">${c.mask}</td>
      <td>${c.notes}</td>
    </tr>
  `).join("");
}

function loadQuiz() {
  const pool = [
    { q: "A router has routes for 10.20.0.0/16, 10.20.5.0/24, and 0.0.0.0/0. Which route forwards a packet to 10.20.5.44?", opts: ["0.0.0.0/0", "10.20.0.0/16", "10.20.5.0/24"], ans: "10.20.5.0/24", exp: "Longest Prefix Match (LPM) always selects the most specific matching route—/24 beats /16 and /0." },
    { q: "In Cisco IOS, what wildcard mask matches 192.168.10.0/24 in an OSPF network statement?", opts: ["255.255.255.0", "0.0.0.255", "0.0.0.63", "255.255.255.192"], ans: "0.0.0.255", exp: "Wildcard masks invert the subnet mask: 255.255.255.255 minus 255.255.255.0 = 0.0.0.255." },
    { q: "How many standard /64 LAN subnets fit inside an enterprise IPv6 /48 site allocation?", opts: ["256", "4,096", "65,536", "16,777,216"], ans: "65,536", exp: "64 - 48 = 16 subnet ID bits, giving 2^16 = 65,536 distinct /64 LANs." },
    { q: "Which CIDR prefix tightly fits 55 usable IPv4 host interfaces?", opts: ["/27 (30 usable)", "/26 (62 usable)", "/25 (126 usable)", "/24 (254 usable)"], ans: "/26 (62 usable)", exp: "/27 supports only 30 usable hosts; /26 supports 2^6 - 2 = 62 usable hosts." },
    { q: "Which historical IPv4 class has leading binary bits 10xxxxxx (first octet 128–191)?", opts: ["Class A", "Class B", "Class C", "Class D"], ans: "Class B", exp: "Class B spans 128.0.0.0 – 191.255.255.255 with default mask 255.255.0.0 (/16)." },
    { q: "When a packet crosses a Layer-3 router from LAN to WAN, which header field changes at every hop?", opts: ["Layer-3 Source IP", "Layer-3 Destination IP", "Layer-2 MAC addresses & IPv4 TTL", "TCP Destination Port"], ans: "Layer-2 MAC addresses & IPv4 TTL", exp: "Routers decrement TTL and rewrite L2 source/destination MAC addresses per hop while keeping L3 Source and Destination IPs intact (absent NAT)." },
  ];
  activeQuiz = pool[Math.floor(Math.random() * pool.length)];
  quizQuestionEl.textContent = activeQuiz.q;
  quizFeedbackEl.className = "quiz-feedback";
  quizFeedbackEl.innerHTML = "";
  quizOptionsEl.innerHTML = "";

  activeQuiz.opts.forEach((opt) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quiz-opt";
    btn.textContent = opt;
    btn.addEventListener("click", () => {
      const ok = opt === activeQuiz.ans;
      quizOptionsEl.querySelectorAll(".quiz-opt").forEach((b) => {
        b.disabled = true;
        if (b.textContent === activeQuiz.ans) b.classList.add("correct");
        else if (b === btn && !ok) b.classList.add("wrong");
      });
      if (ok) { quizScore++; quizStreak++; } else { quizStreak = 0; }
      quizStreakEl.textContent = `Score: ${quizScore} | Streak: ${quizStreak}`;
      quizFeedbackEl.innerHTML = `<strong>${ok ? "Correct:" : "Explanation:"}</strong> ${activeQuiz.exp}`;
      quizFeedbackEl.classList.add("show");
    });
    quizOptionsEl.appendChild(btn);
  });
}
nextQuizBtn.addEventListener("click", loadQuiz);

// ===== MASTER UPDATE =====
function update() {
  const raw = ipInput.value.trim();
  let ipPart = raw;
  if (raw.includes("/")) {
    const [ipStr, prefixStr] = raw.split("/");
    ipPart = ipStr;
    const pNum = Number(prefixStr);
    if (prefixStr !== "" && Number.isInteger(pNum) && pNum >= 0 && pNum <= 32) {
      cidrSlider.value = pNum;
    }
  }

  const prefix = Number(cidrSlider.value);
  cidrLabel.textContent = `/${prefix}`;
  maskSelect.value = String(prefix);
  netBitsEl.textContent = prefix;
  hostBitsEl.textContent = 32 - prefix;

  cidrRefBody.querySelectorAll("tr").forEach((row) => {
    row.classList.toggle("active-row", Number(row.dataset.prefix) === prefix);
  });

  try {
    const data = calculateSubnet(ipPart, prefix);
    currentData = data;
    errorMsg.textContent = "";

    renderSummary(data);
    renderBits(data);
    renderMetrics(data);
    renderSteps(data);
    renderSubnetTree();
    renderVlsm();
    renderRoutingEvaluation();
    renderConfigs();
    updateMembershipCheck();
    renderClassTable(data.ipClass.letter, data.ip);
  } catch (err) {
    errorMsg.textContent = err.message;
  }
}

ipInput.addEventListener("input", update);
cidrSlider.addEventListener("input", update);
maskSelect.addEventListener("change", () => { cidrSlider.value = maskSelect.value; update(); });
findCidrBtn.addEventListener("click", pickPrefixForDevices);
devicesInput.addEventListener("keydown", (e) => { if (e.key === "Enter") pickPrefixForDevices(); });

document.querySelectorAll(".preset-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    ipInput.value = btn.dataset.ip;
    cidrSlider.value = btn.dataset.cidr;
    plannerMsg.textContent = "";
    update();
  });
});

initStaticControls();
renderGlossary();
renderVlsmInputs();
loadFromUrlHash();
update();
updateIpv6();
runSupernetAudit();
loadQuiz();