---
title: CIDR and Subnetting
tags:
  - networking
  - subnetting
  - cidr
status: ai-draft
publish: true
type: fact-concept
created: 2026-11-29
---

## Core Idea

**Subnetting** logically divides a large network into smaller sub-networks for security isolation and broadcast efficiency, while **CIDR (Classless Inter-Domain Routing)** eliminates the massive IP waste of rigid classful boundaries.

## Explanation

### Why Subnetting Matters

> [!info]
> **Subnetting** is dividing a large network into smaller sub-networks (subnets).

> [!important]
> It is a **logical division, not a physical one**.

> [!note] 500-Employee Company Example
> If Engineering, HR, Finance, Marketing, and Sales all share one flat network, anyone inspecting traffic could capture HR/Finance salary data (security risk), and traffic meant for one team unnecessarily broadcasts to all 500 devices (performance bottleneck).

Every subnet has two core components:

1. **Network address** (identifies the subnet)
2. **Subnet mask** (draws the boundary between network bits and host bits)

### Classful Subnetting vs. CIDR

> [!important]
> Two subnetting approaches exist: **Classful** (rigid, legacy) and **Classless (CIDR)**.

- **Classful Ranges:** Class A (`1–126`, `/8`), Class B (`128–191`, `/16`), Class C (`192–223`, `/24`), **Class D** (`224–239`, reserved for multicasting), **Class E** (`240–255`, reserved for research/experimental use).

> [!note] The Classful Waste Problem
> For a 500-employee requirement: Class C gives only 256 hosts (too small), so you must jump to Class B (65,536 hosts)—wasting ~65,000 IP addresses.

> [!important]
> **CIDR (Classless Inter-Domain Routing)** allocates exact prefix lengths (e.g., `/25` → 126 usable hosts, `/26` → 62 usable hosts) so you get only the addresses you need.

### Subnet Mask Shortcut Trick

Memorize the single-octet prefix values:

| Prefix (within an octet) | Decimal Value |
| :--- | :--- |
| `/1` | `128` |
| `/2` | `192` |
| `/3` | `224` |
| `/4` | `240` |
| `/5` | `248` |
| `/6` | `252` |
| `/7` | `254` |
| `/8` | `255` |

> [!important] Calculation Method
> Break the total prefix length into multiples of `8`, then replace each chunk using the table above:
> - `/12` → `/8 + /4` → `255.240.0.0`
> - `/26` → `/8 + /8 + /8 + /2` → `255.255.255.192`
> - **Usable hosts:** Out of 32 total bits, `32 - 26 = 6` host bits → $2^6 = 64$ addresses, minus 2 (network + broadcast) = **62 usable hosts**.
## Related

- [[networking-for-devops]]
- [[ip-addressing-and-nat]]
- [[aws-vpc-networking-and-peering]]

## Flashcards

#flashcards

Why does subnetting improve both security and performance?::It logically isolates network segments (limiting traffic inspection) and shrinks broadcast domains.

What is the subnet mask for a `/26` CIDR prefix, and how many usable hosts does it provide?::`255.255.255.192` (`/8 + /8 + /8 + /2`), giving $2^6 - 2 = 62$ usable hosts.

What are Class D (`224–239`) and Class E (`240–255`) IPv4 ranges reserved for?::Class D is reserved for multicasting; Class E is reserved for research/experimental use.

#review
