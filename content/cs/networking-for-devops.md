---
title: Networking for DevOps (Bootcamp Study Notes)
tags:
  - networking
  - devops
  - tcp-ip
  - dns
  - tls
  - http
  - aws-vpc
status: ai-draft
publish: true
type: literature-note
created: 2026-11-29
source-url: ""
author: Chai aur DevOps (Bootcamp Study Notes)
extracted-date: 2026-11-29
---

## Summary

Comprehensive foundational computer networking notes tailored for DevOps, Cloud, Backend, and Security engineering. The material bridges conceptual theory ([[osi-and-tcp-ip-models|OSI vs. TCP/IP models]], encapsulation, addressing, routing, [[tcp-flow-and-congestion-control|TCP flow/congestion control]], [[dns-resolution-and-records|DNS]], [[tls-encryption-and-sni|TLS]], [[http-evolution-and-quic|HTTP/1.1–3]], [[websockets-and-realtime-communication|WebSockets]], [[proxies-and-load-balancers|proxies & load balancing]]) with hands-on infrastructure and troubleshooting patterns ([[icmp-and-network-diagnostics|ICMP black holes]], [[tcp-connections-and-handshakes|TIME_WAIT scaling]], NAT Gateways, [[ssh-and-bastion-access|Bastion hosts]], and [[aws-vpc-networking-and-peering|AWS VPC networking]]).

## Key Ideas

### 1. Origins, Internet vs. Web, and Topologies

- **ARPANET (1969)** was funded by the US DoD (Department of Defense) for resilience through redundancy (no single point of failure). In **1983**, ARPANET adopted **TCP/IP**, marking the true birth of the unified [[internet-vs-world-wide-web|internet]].
- **Physical Internet vs. WWW:**

> [!important]
> The internet is physical (cables, routers, data centers, submarine optical fiber), and nobody owns it as a whole; everybody owns a piece of it.

- **World Wide Web (1991, Tim Berners-Lee):** An application layer running *on top* of the internet, built on **HTML**, **HTTP**, and **URL**.
- **Client vs. Server:** A server is a *role, not a size*—any program listening on a port and responding to requests.
- **WAN vs. Internet:** A WAN can be a fully private network (e.g., a bank's backbone or AWS Availability Zones); the internet is simply the largest public WAN.
- **Topologies:** Bus, Ring, Star, Mesh, and Tree (hybrid of Bus + Star).

### 2. Layered Models & Encapsulation

> [!important]
> [[osi-and-tcp-ip-models|Layered models]] enforce **separation of concerns**: any single layer can be improved or swapped out without breaking the rest of the system.

- **OSI (7 layers):** Physical, Data Link (MAC, frames), Network (IP, routing), Transport (ports, segmentation, flow/error control), Session (auth), Presentation (encryption, compression, ASCII↔binary), Application.
- **TCP/IP (4 layers):** Application (combines OSI 5–7), Transport, Internet, Network Access (combines OSI 1–2).
- **Encapsulation / Decapsulation:** Each layer treats the upper layer's PDU (Segment → Packet → Frame) as an opaque **payload** and wraps it with its own header (and L2 trailer).

### 3. Message Delivery Types & Anycast

- **Unicast** (1-to-1), **Broadcast** (1-to-all), **Multicast** (1-to-group), **Anycast** (1-to-nearest).

> [!important]
> **[[message-delivery-types-and-anycast|Anycast]]:** Multiple servers worldwide share the same IP; requests route to the geographically nearest server (e.g., Cloudflare `1.1.1.1` DNS resolvers and CDNs).

### 4. Network Hardware & Firewalls

- **NIC:** Provides wired/wireless connectivity and a unique 12-digit **MAC address** (operates at L1 + L2).
- **Hub (L1)** broadcasts blindly; **Bridge (L2)** and **Switch (L2)** learn MAC addresses and forward efficiently.
- **Router (L3/L4)** connects separate networks via routing tables (**hop-by-hop routing**).
- **Modem** (Modulation/Demodulation) translates ISP raw signals; **Default Gateway** is the router's IP acting as the local network's exit point.
- **[[network-hardware-and-devices|Firewalls]]:** Network vs. Host-based (placed outside/inside, tiered).

### 5. IP Addressing, Subnetting, NAT, and ICMP

- **[[ip-addressing-and-nat|IPv4 vs. IPv6]]:** IPv6 uses 128 bits (8 hex groups × 16 bits) and eliminates NAT scarcity; both coexist globally.
- **Private (RFC 1918)** vs. **Public** (assigned by RIRs: ARIN, APNIC, RIPE, LACNIC, AFRINIC) vs. **Static / Elastic IP**.
- **[[cidr-and-subnetting|Subnetting & CIDR]]:** Divides networks logically for security and broadcast efficiency. Classful addressing wastes IPs; **CIDR** allocates exact prefix sizes (`/1`–`/8` octet shortcut).
- **IP Packet & MTU:** 20-byte header + data, bounded by **MTU** (~1500 bytes) to avoid fragmentation.
- **NAT / PAT:** Maps multiple private IPs to a single public IP + port table.
- **[[icmp-and-network-diagnostics|ICMP & Diagnostics]]:** `ping` and `traceroute` rely on ICMP; blocking ICMP can cause a **TCP Black Hole**.

### 6. Transport Layer: Ports, UDP, and TCP

- **[[ports-and-udp|Ports]]:** 16-bit numbers (0–65,535) enabling **multiplexing** and **demultiplexing** across apps (e.g., 22 SSH, 53 DNS, 80 HTTP, 443 HTTPS).
- **UDP:** Stateless, lightweight (8-byte header), no handshake—ideal for Video, VoIP, DNS, WebRTC.
- **[[tcp-connections-and-handshakes|TCP]]:** Connection-oriented (4-tuple socket identity), 3-way handshake, sequence/ACK ordering, 4-way termination, **`TIME_WAIT` (2×MSL ≈ 4 min)** resource retention.
- **[[tcp-flow-and-congestion-control|Flow vs. Congestion Control]]:** Flow control protects the receiver (sliding window); congestion control protects the network (Slow Start, Congestion Avoidance, ECN).
- **HOL Blocking:** TCP strict ordering stalls independent streams; solved by **QUIC** or mitigated via **connection pooling**.

### 7. DNS, TLS, HTTP Evolution, and WebSockets

- **[[dns-resolution-and-records|DNS]]:** UDP port 53 by default; 13 root servers → TLD → authoritative servers; records (`A`, `AAAA`, `CNAME`, `MX`, `TXT`, `PTR`); recursive vs. iterative queries.
- **[[tls-encryption-and-sni|TLS (1.3)]]:** Replaces deprecated SSL; provides Encryption, Authentication (CAs), and Integrity; uses asymmetric key exchange (**DH/ECDH** for forward secrecy) + symmetric session encryption; **SNI** enables multiple HTTPS sites per IP.
- **[[http-evolution-and-quic|HTTP Evolution]]:** HTTP/1.0 (new TCP per request) → HTTP/1.1 (keep-alive, pipelining flaws) → HTTP/2 (multiplexing + HPACK, still TCP HOL-bound) → **HTTP/3 over QUIC/UDP** (0-RTT, connection migration, no HOL blocking).
- **[[websockets-and-realtime-communication|WebSockets]]:** Full-duplex persistent communication over TCP via an HTTP Upgrade handshake (`ws://` / `wss://` on ports 80/443).

### 8. Proxies, Load Balancers, SSH, and AWS VPC

- **[[proxies-and-load-balancers|Forward Proxy vs. Reverse Proxy]]:** Forward sits in front of the client (anonymity, caching, filtering); Reverse sits in front of the server (CDNs, TLS, API gateway, A/B testing).
- **Load Balancers:** Layer 4 (IP/port, connection state) vs. Layer 7 (payload-aware, holds TLS certs, warm backend pools).
- **[[ssh-and-bastion-access|SSH]]:** Port 22, encrypted remote shell, key-based auth (`authorized_keys` + `.ssh/`), port forwarding, and **Bastion/Jump hosts**.
- **[[aws-vpc-networking-and-peering|AWS VPC]]:** Region-scoped, spans AZs; subnets are single-AZ (`/16`–`/28`, 5 IPs reserved); **IGW** (1 per VPC) vs. **NAT Gateway** (lives in public subnet with Elastic IP, must be wired into private route table); **Security Groups** (stateful, per-resource) vs. **NACLs** (stateless, per-subnet); **VPC Peering** (non-transitive mesh) vs. **Transit Gateway** (L3 hub/star).

## Extracted Atomic Notes

- [[internet-vs-world-wide-web]] — ARPANET resilience, physical internet vs. WWW, client/server roles, WANs, and topologies.
- [[osi-and-tcp-ip-models]] — Layered separation of concerns, OSI 7 layers vs. TCP/IP 4 layers, PDUs, and encapsulation.
- [[message-delivery-types-and-anycast]] — Unicast, broadcast, multicast, and anycast routing (`1.1.1.1`, CDNs).
- [[network-hardware-and-devices]] — NICs, MAC addresses, hubs, bridges, switches, routers, modems, gateways, and firewalls.
- [[ip-addressing-and-nat]] — IPv4/IPv6, public vs. private (RFC 1918), MTU/fragmentation, and NAT/PAT translation.
- [[cidr-and-subnetting]] — Logical subnetting, classful waste vs. CIDR, and the `/prefix` mask shortcut.
- [[icmp-and-network-diagnostics]] — ARP, ICMP diagnostics (`ping`, `traceroute`), and troubleshooting TCP Black Holes.
- [[ports-and-udp]] — 16-bit port ranges, common reserved ports, multiplexing, and stateless UDP datagrams.
- [[tcp-connections-and-handshakes]] — 4-tuple sockets, 3-way/4-way handshakes, segment header, and `TIME_WAIT` scaling.
- [[tcp-flow-and-congestion-control]] — Sliding window flow control, Slow Start, Congestion Avoidance, ECN, and HOL blocking.
- [[dns-resolution-and-records]] — Domain hierarchy, 13 root servers, recursive/iterative queries, and DNS record types.
- [[tls-encryption-and-sni]] — TLS 1.3 vs. SSL, CAs, forward secrecy (DH/ECDH), and Server Name Indication (SNI).
- [[http-evolution-and-quic]] — HTTP/1.0 through HTTP/3 over QUIC (0-RTT, connection migration, solving HOL blocking).
- [[websockets-and-realtime-communication]] — Polling vs. full-duplex WebSockets, `wss://`, and HTTP upgrade handshakes.
- [[proxies-and-load-balancers]] — Forward vs. reverse proxies and Layer 4 vs. Layer 7 load balancing tradeoffs.
- [[ssh-and-bastion-access]] — SSH key-based auth, port forwarding/tunneling, and bastion jump-host workflows.
- [[aws-vpc-networking-and-peering]] — Regions/AZs, subnets, IGW vs. NAT Gateway, SGs vs. NACLs, peering, and Transit Gateway.

#review 