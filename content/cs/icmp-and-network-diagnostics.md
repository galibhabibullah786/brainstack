---
title: ICMP, ARP, and TCP Black Hole Troubleshooting
tags:
  - networking
  - troubleshooting
  - icmp
status: ai-draft
publish: true
type: process-troubleshooting
created: 2026-11-29
symptoms:
  - TCP connection establishes (handshake succeeds), but data never transmits or stalls silently
  - ping or traceroute times out despite the target host being up
root-cause: Firewalls drop ICMP packets (e.g., to prevent floods/DDoS), blocking essential path/MTU/congestion signaling and creating a TCP Black Hole; additionally, ICMP delivery is not guaranteed.
fix-steps:
  - Verify path reachability and hop-by-hop routing with ping and traceroute
  - Check host and network firewalls / Security Groups for blocked ICMP types (Echo, Destination Unreachable, Fragmentation Needed, TTL Exceeded)
  - Allow required ICMP error/path-discovery traffic (or All ICMP-IPv4 within trusted CIDRs)
---

## Symptoms

- A **TCP Black Hole** occurs: a TCP connection is established, yet actual data never transmits.
- `ping` or `traceroute` fails or hangs at an intermediate hop.

## Root Cause

> [!info]
> **ICMP (Internet Control Message Protocol)** is built on top of IP and exchanges informational/diagnostic messages about network conditions—packet drops, unresponsive servers, expired TTL, and congestion.

Key ICMP message types include:

- **Echo** (Request/Reply, used by `ping`)
- **Destination** Unreachable
- **Fragmentation** Needed
- **TTL** Exceeded (used by `traceroute`)

> [!important]
> - **Many firewalls block ICMP** to prevent ICMP floods and DDoS attacks.
> - **TCP Black Hole:** Blocking ICMP (especially *Fragmentation Needed* / error signaling) can cause connections to establish but stall during data transfer.
> - **ICMP does not guarantee delivery:** Even a "network is congested" notification message is not guaranteed to arrive.

*(Note: **ARP — Address Resolution Protocol** resolves an IP address to its local [[network-hardware-and-devices|MAC address]] via an ARP request on the LAN.)*

## Fix Steps

1. **Test basic reachability and latency** with `ping <target-ip-or-host>` (uses ICMP Echo Request/Reply).
2. **Trace the hop-by-hop path** with `traceroute <target>` to see every intermediate router IP and identify where packets drop.
3. **Inspect firewall / Security Group rules:** Ensure firewalls aren't dropping critical ICMP messages (such as *Destination Unreachable / Fragmentation Needed* for Path MTU Discovery, or *All ICMP-IPv4* between trusted peers).
## Related

- [[networking-for-devops]]
- [[ip-addressing-and-nat]]
- [[aws-vpc-networking-and-peering]]

## Flashcards

#flashcards

Which two common CLI utilities rely on ICMP, and which ICMP messages do they use?::`ping` (Echo Request/Reply) and `traceroute` (TTL Exceeded).

What is a TCP Black Hole?::A failure where a TCP connection establishes, but data never transmits because firewalls drop ICMP messages needed for path/MTU or error signaling.

Does ICMP guarantee message delivery?::No — even "network is congested" notifications are not guaranteed to arrive.

#review
