---
title: Proxies and Layer 4 vs Layer 7 Load Balancers
tags:
  - networking
  - load-balancing
  - proxy
status: ai-draft
publish: true
type: fact-concept
created: 2026-11-29
---

## Core Idea

**Forward proxies** sit in front of clients (anonymity, caching, filtering), **reverse proxies** sit in front of servers (CDNs, [[tls-encryption-and-sni|TLS]] termination, API gateways), and load balancers split into **Layer 4** (fast IP/port routing) vs. **Layer 7** (payload-aware routing requiring TLS decryption).

## Explanation

### Forward Proxy vs. Reverse Proxy

> [!note] Analogy
> A proxy acts as a middleman on behalf of someone else—like a friend marking your attendance in class.

> [!important]
> **Forward Proxy** and **Reverse Proxy** sit on opposite sides of the client-server relationship:

1. **Forward Proxy (Client-side):** Sits in front of the client and makes requests on the client's behalf.
   - **Purposes:** 1. Anonymity, 2. Caching, 3. Traffic control, 4. Blacklisting/filtering.
1. **Reverse Proxy (Server-side):** Sits in front of backend servers.

> [!note]
> From the client's perspective it looks like it is talking directly to the origin server, but it is actually talking to the reverse proxy.

   - **Purposes:** 1. Traffic distribution, 2. Caching, 3. Security/DDoS protection, 4. API Gateway, 5. A/B testing.

> [!note] CDNs & Microservices
> **CDNs** act as reverse proxies serving cached content geographically close to users, and microservices rely on reverse proxies for routing.

### Layer 4 vs. Layer 7 Load Balancers

| Dimension | Layer 4 Load Balancer | Layer 7 Load Balancer |
| :--- | :--- | :--- |
| **OSI Layer** | Transport Layer (TCP/UDP) | Application Layer (HTTP/gRPC) |
| **Routing Basis** | IP addresses & port numbers only (**does not inspect payload**) | Parses actual **payload / application data** (URL path, headers, cookies) |
| **Connection Handling** | Maintains per-connection state so all packets of a connection go to the same backend | Maintains **warm/persistent connections** to backend servers |
| **TLS Handling** | Passes encrypted traffic straight through | **Must hold TLS certificates & private keys** to decrypt, inspect, and re-route |
| **Tradeoff** | Faster, lower CPU overhead, protocol-agnostic | Smarter routing & caching, higher CPU/TLS overhead |
## Related

- [[networking-for-devops]]
- [[tls-encryption-and-sni]]
- [[message-delivery-types-and-anycast]]
- [[aws-vpc-networking-and-peering]]

## Flashcards

#flashcards

How do a Forward Proxy and a Reverse Proxy differ?::A Forward Proxy sits in front of clients (anonymity, caching, filtering); a Reverse Proxy sits in front of backend servers (CDNs, TLS termination, API gateway, A/B testing).

How does a Layer 4 Load Balancer differ from a Layer 7 Load Balancer?::Layer 4 routes by IP/port without inspecting payloads; Layer 7 parses application payloads (URLs, headers) and must hold TLS certificates/keys to decrypt HTTPS traffic.

#review
