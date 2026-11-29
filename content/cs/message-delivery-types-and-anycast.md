---
title: Message Delivery Types and Anycast
tags:
  - networking
  - routing
  - dns
status: ai-draft
publish: true
type: fact-concept
created: 2026-11-29
---

## Core Idea

Networks support four distinct message delivery patterns—**Unicast**, **Broadcast**, **Multicast**, and **Anycast**—with **Anycast** powering global low-latency services like [[dns-resolution-and-records|DNS]] resolvers and CDNs by routing a single shared IP to the nearest physical server.

## Explanation

### Four Delivery Types

1. **Unicast:** One-to-one communication (a single sender to a single specific receiver).
2. **Broadcast:** One-to-all communication within a local network segment.
3. **Multicast:** One-to-many communication targeting a specific subscribed group.
4. **Anycast:** One-to-nearest communication among multiple nodes sharing the same IP.

### Anycast Deep Dive

> [!important]
> **Anycast:** Multiple servers around the world share the **same IP address**. When a client queries that IP, the network routes the request to whichever physical server is **geographically/topologically nearest** to the client.

> [!note] Real-World Examples: DNS Resolvers & CDNs
> - **DNS Resolvers:** When you type `chaicode.com`, no server is literally named that—servers only have IP addresses. Your query goes to a **DNS resolver**, whose IP is often an anycast address.
> - **Cloudflare `1.1.1.1`:** Simultaneously hosted on hundreds of physical servers worldwide sharing `1.1.1.1`. A query from Mumbai routes to the nearest Mumbai machine answering for `1.1.1.1`—same IP, different physical server depending on location.
> - **CDNs (Content Delivery Networks)** also rely heavily on Anycast to serve cached content from edge locations close to users.
## Related

- [[networking-for-devops]]
- [[dns-resolution-and-records]]
- [[proxies-and-load-balancers]]

## Flashcards

#flashcards

What are the four message delivery types in networking?::Unicast (1-to-1), Broadcast (1-to-all), Multicast (1-to-group), and Anycast (1-to-nearest).

How does Anycast routing work?::Multiple servers worldwide share the same IP address, and client requests route to the geographically nearest server.

Give two common real-world uses of Anycast.::Public DNS resolvers (such as Cloudflare 1.1.1.1) and Content Delivery Networks (CDNs).

#review
