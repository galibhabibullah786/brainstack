---
title: IP Addressing, Packets, and NAT
tags:
  - networking
  - tcp-ip
  - nat
status: ai-draft
publish: true
type: fact-concept
created: 2026-11-29
---

## Core Idea

IP addresses identify hosts across networks (complementing ports, which identify applications on a host); **IPv6** solves IPv4 exhaustion, while **NAT/PAT** lets many private **RFC 1918** devices share a single public IPv4 address.

## Explanation

### IPv4 vs. IPv6

- **IPv6 Format:** 8 groups of hexadecimal digits separated by colons (`8 groups × 16 bits = 128 bits total`).

> [!important]
> IPv6 requires **no NAT processing**, since NAT exists specifically to work around IPv4 address scarcity.

> [!note] Dual-Stack Reality
> Migrating to IPv6 requires upgrading all existing infrastructure—complex and slow—so IPv4 and IPv6 coexist globally today rather than IPv6 having fully replaced IPv4.

### Private, Public, Loopback, and Static IPs

- **Checking local IP:** `ifconfig` (macOS/Linux) or `ipconfig` (Windows).

> [!note] Terminal IP vs. "What is my IP"
> Running `ifconfig`/`ipconfig` returns a private IP (`192.168.x.x`, `10.x.x.x`, `172.16.x.x`), whereas Googling "what is my IP" returns your router's public IP—because there are two distinct scopes.

- **Private IPs (RFC 1918):** Scoped to local networks (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`); **Loopback:** `127.0.0.1`.
- **Public IPs:** Managed globally by **Regional Internet Registries (RIRs)**—**ARIN**, **APNIC**, **RIPE**, **LACNIC**, **AFRINIC**—ensuring uniqueness.
- **Static vs. Dynamic IP:**
  - Used for servers, routers, and databases.

> [!important]
> AWS calls a static IP an **Elastic IP**; GCP calls it a **static external IP**.

> [!note]
> *"If someone needs to find you on the internet, you need a static IP. For everything else—browsing, messaging—dynamic IP is fine."*

### IP Packet Structure, Datagram, and MTU

> [!important]
> An IP packet has two primary sections: **Header** (20 bytes) and **Data** (payload).

- **Datagram vs. Packet:** A datagram is a self-contained, independent entity of data (commonly used for [[ports-and-udp|UDP]]/IP units).

![[ip-addressing-and-nat--packet-structure.png]]
*IPv4 packet structure showing header fields and data payload.*

> [!important]
> **MTU (Maximum Transmission Unit):** Practical network limit of **up to 1500 bytes** per packet.

> [!note]
> Exceeding the MTU triggers **fragmentation**, adding overhead and complexity.

### NAT (Network Address Translation) & PAT

> [!important]
> **NAT** allows multiple private-IP devices to share a **single public IP address** (your router's default gateway) when communicating with the internet.

**How NAT / PAT Works (Steps):**

1. All devices in your local network have their own private IP, but share the router's public IP externally.
2. Your router maintains a **NAT table** mapping `(private IP : private port) ↔ (public IP : mapped port)` so responses route back to the exact internal device.
3. **Three Types of NAT:**
   1. **Static NAT** (1-to-1 private-to-public mapping)
   2. **Dynamic NAT** (pool of public IPs)
   3. **PAT (Port Address Translation / Overloading)** (many-to-one using port numbers)
4. **Benefits:** Private IP conservation, Port multiplexing, and basic Load distribution / obscurity.
## Related

- [[networking-for-devops]]
- [[cidr-and-subnetting]]
- [[network-hardware-and-devices]]
- [[aws-vpc-networking-and-peering]]

## Flashcards

#flashcards

How many bits is an IPv6 address, and why does it eliminate NAT?::128 bits (8 hex groups × 16 bits); NAT exists specifically to work around IPv4 scarcity, which IPv6 solves.

What are the three RFC 1918 private IPv4 ranges?::10.0.0.0/8, 172.16.0.0/12, and 192.168.0.0/16.

What is the typical Ethernet MTU, and what happens if a packet exceeds it?::Up to 1500 bytes; exceeding it triggers packet fragmentation, adding overhead and complexity.

How does NAT/PAT allow multiple private-IP devices to share one public IP?::The router maintains a NAT table mapping (private IP : port) ↔ (public IP : mapped port) to route responses back to the right internal host.

#review
