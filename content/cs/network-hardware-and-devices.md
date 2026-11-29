---
title: Network Hardware and Layer Devices
tags:
  - networking
  - hardware
  - routing
status: ai-draft
publish: true
type: fact-concept
created: 2026-11-29
---

## Core Idea

Core networking devices—**NICs, hubs, bridges, switches, routers, modems, gateways, and firewalls**—map directly to OSI layers based on whether they forward raw signals (L1), MAC addresses (L2), or IP packets across separate networks (L3/L4).

## Explanation

### NIC (Network Interface Card)

> [!info]
> Every device that communicates over the internet—laptops, phones, cloud servers, smart TVs, printers—has a **NIC** with a unique 12-digit **MAC (Media Access Control) address**.

- **Types:** **Wired NIC** (Ethernet port) and **Wireless NIC** (Wi-Fi radio). Most modern devices carry both (legacy hardware used separate plug-in cards; modern hardware integrates them on the motherboard).

> [!important]
> A **NIC operates at both Layer 1 and Layer 2**—Layer 1 for physically transmitting/receiving signals, and Layer 2 for MAC addressing.

- **Inspecting MAC addresses:** macOS (`ifconfig`), Windows (`ipconfig /all`).

> [!note] Privacy Consideration
> A MAC address is not as sensitive as a bank password, but it shouldn't be publicly exposed either—it is a privacy/security identifier.

### Layer 1 vs. Layer 2: Hub, Bridge, and Switch

- **Hub (Layer 1 only):**

> [!important]
> A hub connects multiple devices with limited ports and **broadcasts the signal to all of them**—it has no memory of MAC addresses.

- **Bridge (Layer 2):**

> [!important]
> The moment MAC addressing enters the picture, think **Layer 2**. A bridge learns MAC addresses and forwards traffic only to the intended device (saving bandwidth vs. a hub), and can join two hub-connected local networks so they act as a single network.

- **Switch (Layer 2 — "The Successor to the Bridge"):**
  - Fixes the bridge's port-count limitation while keeping efficient MAC-based routing.

> [!note]
> A switch is essentially *"a hub + a bridge combined"*, letting you build large networks connecting PCs, servers, routers, cameras, and firewalls.

### Layer 3+: Router, Modem, and Default Gateway

- **Router:**

> [!important]
> A router **connects two or more separate networks together** (unlike a bridge, which joins two local segments into one). Maintains a routing table to forward packets along the best path (**hop-by-hop routing**). *(Note: The source material notes routers operate at Layer 3/Layer 4 for packet/port-aware forwarding.)*

> [!note]
> Your home network is one network; your ISP is another; Google/Amazon's server network is another. The router connects these separate networks.

- **Modem (Modulation + Demodulation):** Translates raw analog/optical signals from the ISP's line for the router.

> [!note]
> Modern ISP hardware typically combines the router + modem into one physical box, even though they remain distinct conceptual functions.

- **Gateway & Default Gateway:**

> [!important]
> A **gateway** connects two networks using different protocols and translates between them. Your **Default Gateway** is simply your router's IP address—the exit point from your local network to the outside world.

### Firewalls

- **Two types:** **Network** firewalls and **Host-based** firewalls.
- **Placement / Tiers:** Can be placed **Outside** or **Inside** network boundaries across **3-Tier** architectures.

### Why Both MAC and IP Addresses Are Needed

> [!important]
> Broadcasting by MAC works on a local network, but is a security and bandwidth disaster on public networks—which is why **IP addressing** exists. However, **MAC addresses are still required at the final "last mile" hop** once a packet reaches the destination local network.
## Related

- [[networking-for-devops]]
- [[osi-and-tcp-ip-models]]
- [[ip-addressing-and-nat]]
- [[aws-vpc-networking-and-peering]]

## Flashcards

#flashcards

At which OSI layers does a Network Interface Card (NIC) operate?::Layer 1 (physical signal transmission) and Layer 2 (MAC addressing).

How does a Switch differ from a Hub?::A Hub (Layer 1) broadcasts blindly to all ports; a Switch (Layer 2) learns MAC addresses and forwards frames only to the intended port.

How does a Router differ from a Bridge?::A Bridge joins two local segments into one network (Layer 2); a Router connects separate networks together using routing tables (hop-by-hop routing).

What is a Default Gateway?::Your router's IP address — the exit point from your local network to external networks.

Why are MAC addresses still needed even when routing by IP?::IP handles cross-network routing, while MAC addresses handle the final "last mile" physical hop on the destination local network.

#review
