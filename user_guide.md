# Subnet Studio — User Guide

This guide walks through every module in **Subnet Studio**, from basic IPv4 calculations and visual simulations to generating paste-ready router and cloud CLI configurations.

---

## Top Controls & Global Shortcuts

* **IPv4 Address or CIDR Input:** Enter either a plain IP (`192.168.10.42`) or full CIDR notation (`10.0.5.130/26`). The **Subnet Mask** dropdown and **CIDR Prefix Length** slider stay synchronized automatically.
* **Common Networks Presets:** Load real-world profiles (`/24` Office LAN, `/26` Cloud Subnet, `/16` VPC, `/30` Router Link, `/22` ISP CGNAT, or `/32` Single Host) in one click.
* **Quick Term Briefs & Tools Guide:** Click any chip in the top bar—or click **Tools & Terms Guide**—to open a searchable plain-English glossary covering `CIDR`, `Subnet Mask`, `Wildcard Mask`, `VLSM`, `LPM`, `OSPF`, `VLAN`, `DHCP`, `Supernetting`, `IPv6`, `RFC 1918`, and `IaC`. Press `Esc` to close.
* **Copy Share Link:** Encodes your current IP, prefix length, and active tab into the URL hash (`#ip=...&p=...&tab=...`) so anyone opening the link sees your exact configuration.
* **Light / Dark Mode:** Toggle the visual theme anytime from the top-right header.

---

## 1. CIDR & Bit Lab

Use this tab to inspect any IPv4 subnet, size a network from a device count, or explore how binary masking works.

1. **Host Requirement Sizer:** Type the number of usable devices needed (for example, `50`) and click **Find Optimal Prefix**. Subnet Studio selects the tightest valid CIDR prefix (`/26`, 62 usable hosts) and reports spare capacity.
2. **Interactive 32-Bit Binary Matrix:** Click any `0` or `1` bit to toggle it live. Blue bits represent the locked **Network Prefix**; green bits represent the **Host Interface**. Each octet displays its active bit weights (`128 + 64 + ...`) summing to the decimal value.
3. **Bitwise AND Strip:** Inspect `IPv4 Address AND Subnet Mask = Network ID` directly beneath the bit matrix.
4. **Address Properties & Encodings:** Click **Copy** on any card—including Network ID, Broadcast, First/Last Host, Subnet Mask, Wildcard Mask, Historical Class, Hexadecimal, Unsigned 32-Bit Integer, IPv4-Mapped IPv6, and Reverse DNS PTR.
5. **Step-by-Step Math Breakdown:** Follow the 4-step hand derivation for the currently active network.

---

## 2. Tree & VLSM

Use this tab to segment one parent block (such as `192.168.10.0/24` or `10.0.0.0/16`) into multiple non-overlapping subnets.

### Interactive Split / Merge Subnet Tree
* Click **Split** on any row to divide that block into two equal halves (for example, `/25` into two `/26` blocks).
* Click any **Segment Label** to rename it inline (such as `Finance VLAN` or `Server DMZ`).
* Click **Merge** on sibling leaf blocks to recombine them into their parent prefix.
* Click **Reset Tree** to restore the default layout for your active parent block.

### Automated VLSM Allocator
1. Enter each segment name and required host count (click **+ Add Segment** or **Load Enterprise Sample** as needed).
2. *(Optional)* Enable **Allow RFC 3021 `/31`** to allocate efficient 2-IP `/31` blocks for point-to-point router links instead of `/30`.
3. The allocator sorts requests largest-first to ensure clean binary alignment, displays utilization percentages and unallocated space, and flags an overflow warning if requests exceed the parent block.
4. Click **Export CSV** (for spreadsheets/IPAM) or **Export JSON** (for scripts and automation). Your VLSM segments also feed directly into the Terraform generator in Tab 5.

---

## 3. LPM Router Lab

Use this tab to simulate how hosts and routers make forwarding decisions.

1. Enter any destination IPv4 address or select one of the 5 test scenarios: **Same-Subnet Host**, **Subnet Broadcast**, **Branch Office (`10.20.5.12`)**, **Specific `/32` Host (`10.20.5.100`)**, or **Default Route (`8.8.8.8`)**.
2. Click **Transmit Packet** to animate the packet path across the network topology.
3. Inspect the live diagnostics:
   * **Packet Header Strip:** Shows how Layer-3 Source and Destination IPs remain constant end-to-end while the Layer-2 Destination MAC rewrites at each hop and IPv4 TTL decrements (`64 -> 63`).
   * **Live Routing Table (Longest Prefix Match):** Highlights every matching route and marks the winning longest-prefix match in green (for example, `10.20.5.100/32` overrides `10.20.5.0/24`, `10.20.0.0/16`, and `0.0.0.0/0`).
   * **Local Subnet Prefix Bit Check:** Compares source and destination prefix bits (green for matching bits, red for mismatches).

---

## 4. IPv6 Studio

Use this tab for exact 128-bit IPv6 calculations powered by native `BigInt` arithmetic.

1. Enter any full or shortened IPv6 address (for example, `2001:db8:abcd:0012::1`) and drag the `/0`–`/128` prefix slider—or click a quick profile (`Enterprise Site /48`, `Home ISP /56`, `Standard LAN /64`, `Private ULA /48`, `Link-Local /64`, or `Loopback /128`).
2. Copy the RFC 5952 compressed address, full 32-hex-digit expanded notation, start/end network boundaries, scope classification, exact address count, and number of available `/64` SLAAC LAN subnets.

---

## 5. CLI Builder & Supernet

### Interactive Multi-Vendor CLI & IaC Command Generator
1. Select your target platform:
   * **Cisco IOS (Packet Tracer):** Generates `configure terminal` scripts for Packet Tracer, GNS3, Catalyst switches, and ISR routers using dotted subnet masks and wildcard masks.
   * **Juniper Junos:** Generates `set`-style commands ending with `commit check` and `commit and-quit`.
   * **MikroTik RouterOS:** Generates RouterOS v7 `.rsc` commands ready for WinBox Terminal or SSH.
   * **Arista EOS:** Generates `ip routing` + slash-notation interface, DHCP, OSPF, and ACL syntax.
   * **Linux / Netplan:** Generates live `iproute2` commands, UFW firewall rules, and persistent `/etc/netplan/01-subnet-studio.yaml` configuration.
   * **Terraform AWS VPC:** Generates `aws_vpc` and `aws_subnet` resources synced to your active VLSM plan, plus optional Internet Gateway, Route Table, and Security Group blocks.
2. Customize **Device Hostname**, **Interface Name**, **Interface IP Assignment** (`First Usable`, `Active Input IP`, or `Last Usable`), optional **VLAN ID** (switches automatically to SVI/subinterface syntax), **DHCP DNS Server**, **Upstream Next-Hop IP**, and **OSPF Area ID**.
3. Toggle the modules you want included: **Interface IP & Bring Up**, **DHCP Server Pool**, **OSPF Routing**, **Default Static Route**, **Firewall / ACL Permit**, and **Verification Commands**.
4. Click **Copy CLI Script** to paste directly into your terminal, or **Download File** to save the script locally.

> **Note:** DHCP pool generation is automatically skipped on prefixes smaller than `/29` (`/30`, `/31`, `/32`) to prevent invalid router pool configurations.

### IP Membership Check, Route Summarizer & Overlap Auditor
* **IP Membership Check:** Type any IPv4 address to verify immediately whether it falls inside (`MATCH`) or outside (`OUTSIDE`) your active subnet.
* **Route Summarizer (Supernetting) & Overlap Auditor:** Paste one CIDR block or IP per line and click **Compute Summary & Audit Overlaps** to calculate the tightest aggregate summary route and catch overlapping address ranges before deployment.

---

## 6. Origin & Classes

* **Global IPv4 Allocation Lifecycle:** Visualizes the 5-tier hierarchy from RFC 791 binary specification through **IANA**, the **5 RIRs** (ARIN, RIPE NCC, APNIC, LACNIC, AFRINIC), **ISPs / RFC 1918 private blocks**, and local **DHCP** leases.
* **IPv4 Address Classes (Classful vs. CIDR):** Automatically highlights the historical class (`A`–`E`) matching your active IP, showing leading binary bits, first-octet range, default mask, and modern CIDR context.
* **Complete CIDR Quick-Reference (`/0` to `/32`):** Click any row to apply that prefix directly in the CIDR Inspector.
* **Network Engineering Verification Drill:** Practice CIDR sizing, wildcard masks, LPM routing, IPv6 `/64` counts, and L2/L3 header behavior with instant explanations and a live score/streak counter.