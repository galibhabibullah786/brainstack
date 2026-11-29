---
title: DNS Resolution, Hierarchy, and Record Types
tags:
  - networking
  - dns
status: ai-draft
publish: true
type: fact-concept
created: 2026-11-29
---

## Core Idea

**DNS (Domain Name System)** translates human-readable domain names into IP addresses over **[[ports-and-udp|UDP]] port 53** by default, using a distributed hierarchy (13 root servers → TLD → authoritative nameservers) and typed records.

## Explanation

### Why DNS Exists & Transport

> [!important]
> DNS is built on top of **UDP using port 53** by default.

> [!note]
> Computers only understand IP addresses, not names like `chaicode.com`. DNS maps names to IPs for human readability, **and** enables load balancing, failover, and zero-downtime server IP changes.

- **Domain Hierarchy:** Subdomain → Domain → **TLD** (Top-Level Domain, e.g., `.com`, `.in`).

### End-to-End DNS Resolution Process

> [!important]
> By default, your DNS resolver is your router, though it can be overridden with public [[message-delivery-types-and-anycast|anycast]] resolvers like Google (`8.8.8.8`) or Cloudflare (`1.1.1.1`).

1. Browser/OS checks local cache; if missing, queries the **DNS Resolver**.
2. Resolver queries one of the **13 Root Servers** globally.

> [!important]
> Only **13 root servers** handle this initial layer for billions of websites—they don't do heavy processing, they simply redirect to the appropriate **TLD server**.

3. TLD server redirects to the domain's **Authoritative Nameserver**.
4. Authoritative server returns the IP, which the resolver caches and returns to the client.

![[dns-resolution-and-records--resolution-flow.png]]
*End-to-end DNS resolution from client through resolver, root, TLD, and authoritative servers.*

- **Query Modes:**
  - **Recursive query:** Client asks resolver to do all the work and return the final answer.
  - **Iterative query:** Resolver asks root/TLD servers and follows referrals step by step.

### DNS Packet & Payload Structure

> [!important]
> Layered headers: `IP Header → UDP Header → DNS Header → DNS Payload`.

- **DNS Payload Sections:** `Question`, `Answer`, `Authority`, `Additional`.

### Common DNS Record Types

| Record | Purpose | Notes / Use Case |
| :--- | :--- | :--- |
| **A** | Maps domain → **IPv4** | Core host record |
| **AAAA** | Maps domain → **IPv6** | Named "4A" because IPv6 (128-bit) is 4× the size of IPv4 (32-bit) |
| **CNAME** | Domain **alias** → canonical domain | Point `.in`/`.org` aliases to one `A` record so IP changes only need 1 update |
| **MX** | Mail Exchange | Routes email to mail servers |
| **TXT** | Arbitrary text | Domain verification, email auth (SPF/DKIM), security policies |
| **PTR** | **Reverse DNS** (IP → domain) | Opposite of `A` record |
## Related

- [[networking-for-devops]]
- [[message-delivery-types-and-anycast]]
- [[ports-and-udp]]
- [[tls-encryption-and-sni]]

## Flashcards

#flashcards

Which transport protocol and port does DNS use by default?::UDP port `53`.

How many DNS root servers handle initial queries globally, and why doesn't that overload them?::13 root servers; they don't do heavy processing, they only redirect resolvers to the appropriate TLD server.

What is the difference between a recursive and an iterative DNS query?::In a recursive query, the resolver does all the work to return the final answer; in an iterative query, the resolver follows referrals step by step from root → TLD → authoritative servers.

What do DNS `A`, `AAAA`, `CNAME`, `MX`, `TXT`, and `PTR` records map?::`A` → IPv4; `AAAA` → IPv6; `CNAME` → domain alias; `MX` → mail server; `TXT` → verification/SPF/policies; `PTR` → reverse DNS (IP → domain).

#review
