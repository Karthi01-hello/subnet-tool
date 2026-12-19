# Subnet Studio

**Dual-Stack IPv4/IPv6 CIDR Calculator, Interactive VLSM Planner, LPM Routing Simulator & Multi-Vendor CLI Generator.**

Live Demo: https://karthi01-hello.github.io/subnet-tool/

## Overview

Subnet Studio combines network math, interactive protocol simulations, and production CLI generation inside a single dependency-free web application. Every module includes brief inline explanations and a searchable glossary so both learners and network engineers can design, verify, and deploy subnets quickly.

## Key Capabilities

| Module | What It Does |
| :--- | :--- |
| **CIDR & Bit Lab** | Live IPv4 CIDR/mask inspector, Host Requirement Sizer, click-to-flip 32-bit binary matrix, Bitwise AND visualizer, and copyable Hex / Integer / IPv4-mapped IPv6 / Reverse DNS PTR outputs. |
| **Tree & VLSM** | Recursive Split/Merge subnet tree with inline segment naming plus an automated largest-first VLSM allocator with RFC 3021 `/31` support and CSV / JSON export. |
| **LPM Router Lab** | Animated L2/L3 packet forwarding simulator backed by a live Longest Prefix Match (LPM) routing table, L2 MAC / TTL header inspection, and 32-bit prefix comparison. |
| **IPv6 Studio** | Exact 128-bit `BigInt` IPv6 expansion, RFC 5952 zero compression, scope detection, and `/64` LAN allocation calculator. |
| **CLI Builder & Supernet** | Interactive config generator for Cisco IOS, Juniper Junos, MikroTik RouterOS, Arista EOS, Linux (`iproute2`/Netplan), and Terraform AWS VPC, plus IP membership checking, Route Summarization, and Overlap Auditing. |
| **Origin, Classes & Drill** | 5-tier global IP allocation lifecycle (`IANA -> RIR -> ISP -> DHCP`), Class A-E vs. CIDR breakdown, clickable `/0-/32` table, and a subnetting verification quiz. |

## Project Architecture

```text
subnet-tool/
├── index.html                   # Responsive UI, Light/Dark theme, 6-tab workbench & glossary modal
├── app.js                       # UI state, interactive simulations, URL permalinks & file exports
├── subnet.js                    # Pure JS IPv4, IPv6 (BigInt), VLSM, LPM, Supernet & CLI engines
├── test.js                      # 10 automated Node.js unit test suites (no external dependencies)
├── README.md                    # Project overview and setup guide
├── user_guide.md                # End-user handbook for all 6 modules and CLI platforms
└── .github/
    └── workflows/
        └── deploy.yml           # CI/CD: runs syntax checks & unit tests, then deploys to GitHub Pages
```

## Run Locally

```bash
# Run all 10 unit test suites and check browser script syntax
node test.js && node --check app.js

# Launch local preview server
python3 -m http.server 8000
```

Open `http://localhost:8000` in your browser.

## Documentation

For walkthroughs of every tab, simulator scenario, and vendor CLI workflow, see [user_guide.md](./user_guide.md).
