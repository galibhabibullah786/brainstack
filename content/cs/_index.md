---
title: Computer Science
tags:
  - cs
status: linked
publish: true
type: moc
created: 2026-11-29
---

# Computer Science

Map of Content for computer science, networking, security, and systems notes.

## Source Literature Notes

- [[networking-for-devops]] — Master study guide indexing core networking concepts, protocols, and AWS VPC patterns from the DevOps Networking Bootcamp PDF.

## Networking Fundamentals & Models

- [[internet-vs-world-wide-web]] — Distinguishes the physical internet infrastructure (ARPANET, cables, WANs) from the World Wide Web application layer.
- [[osi-and-tcp-ip-models]] — Contrasts the 7-layer OSI conceptual model with the 4-layer TCP/IP stack and explains PDU encapsulation.
- [[message-delivery-types-and-anycast]] — Compares unicast, broadcast, multicast, and anycast routing behind global DNS resolvers and CDNs.
- [[network-hardware-and-devices]] — Maps NICs, hubs, bridges, switches, routers, modems, gateways, and firewalls to their operating OSI layers.

## IP Addressing, Subnetting & Diagnostics

- [[ip-addressing-and-nat]] — Covers IPv4 vs. IPv6, RFC 1918 private addressing, packet MTU limits, and NAT/PAT port translation.
- [[cidr-and-subnetting]] — Explains logical subnetting, classful waste vs. CIDR, and the octet shortcut for calculating subnet masks.
- [[icmp-and-network-diagnostics]] — Troubleshooting guide for `ping`, `traceroute`, and diagnosing TCP Black Holes caused by dropped ICMP traffic.

## Transport Layer (UDP & TCP)

- [[ports-and-udp]] — Reviews 16-bit port ranges, essential reserved ports, multiplexing, and stateless UDP datagrams.
- [[tcp-connections-and-handshakes]] — Details TCP's 4-tuple socket identity, 3-way/4-way handshakes, segment flags, and `TIME_WAIT` resource retention.
- [[tcp-flow-and-congestion-control]] — Separates sliding-window flow control from Slow Start/Congestion Avoidance/ECN and explains Head-of-Line blocking.

## Application, Security & Real-Time Protocols

- [[dns-resolution-and-records]] — Traces recursive/iterative DNS lookups through root, TLD, and authoritative servers alongside key record types.
- [[tls-encryption-and-sni]] — Explains how TLS 1.3 provides encryption, CA authentication, forward secrecy via Diffie-Hellman, and SNI multi-hosting.
- [[http-evolution-and-quic]] — Tracks HTTP's progression from HTTP/1.0 to HTTP/2 multiplexing and HTTP/3 over QUIC (0-RTT and connection migration).
- [[websockets-and-realtime-communication]] — Contrasts polling with full-duplex `wss://` WebSockets upgraded from HTTP on ports 80 and 443.

## Proxies, Access & Cloud Networking

- [[proxies-and-load-balancers]] — Compares forward vs. reverse proxies and Layer 4 vs. Layer 7 load balancing tradeoffs.
- [[ssh-and-bastion-access]] — Covers SSH key-based authentication, port forwarding, and the production bastion/jump-host workflow.
- [[aws-vpc-networking-and-peering]] — Summarizes AWS VPCs, AZ-scoped subnets, IGW vs. NAT Gateway routing, Security Groups vs. NACLs, and Transit Gateways.
