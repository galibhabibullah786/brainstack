---
title: Internet vs World Wide Web
tags:
  - networking
  - fundamentals
status: ai-draft
publish: true
type: fact-concept
created: 2026-11-29
---

## Core Idea

The **Internet** is a global physical transport infrastructure ("a network of networks") that moves data between hosts, whereas the **World Wide Web (WWW)** is just one application running on top of that infrastructure.

## Explanation

### ARPANET & Resilience Through Redundancy

> [!info]
> In **1969**, the US Department of Defense funded **ARPANET** with a core design goal: **resilience through redundancy**, not through any single node's importance. In **1983**, ARPANET adopted **TCP/IP** as its standard communication method—the true birthday of the unified internet, giving every device a common language regardless of manufacturer.

> [!note] Origin Story
> On October 29, 1969, researchers between UCLA and Stanford tried to send the word `"LOGIN."` The system crashed after two letters—so the first message ever sent over the internet was `"LO."`

### Physical Infrastructure vs. Application Layer

> [!important]
> The **internet is physical**: cables, routers, data center buildings, and submarine optical-fiber cables running along ocean floors across continents. **Nobody owns "the internet" as a whole; everybody owns a piece of it.**

- **World Wide Web (1991):** Invented by Tim Berners-Lee to let researchers interlink documents via a browser using three simultaneous inventions:
  1. **HTML** (document format)
  2. **HTTP** (application protocol)
  3. **URL** (resource addressing)

> [!important]
> Combine all three → you get the collection of interlinked pages we call the **"web."**

> [!note] Highway Analogy
> The **Internet** is the highway system. The **World Wide Web** is one type of vehicle (cars) driving on it; WhatsApp, video calls, and online games are other vehicles using the same highway.

### Client vs. Server Roles

- **Client:** Anything that makes a request.
- **Server:** Anything that listens for requests and responds to them.

> [!note] Role, Not Size
> A server is not necessarily a massive machine—it is just a program running on a specific port waiting for incoming requests. It is a **role, not a size**.

### Scope & Network Topologies

> [!important]
> **WAN ≠ Internet.** A WAN (Wide Area Network) can be a fully private network—such as a bank's dedicated backbone connecting Mumbai, Bengaluru, New York, and London offices, or AWS Availability Zones within a region. The internet is simply the largest, public example of a WAN.

- **Network Topologies** (how devices are wired and connected):
  - **Bus**, **Ring**, **Star**, **Mesh**, and **Tree** (a hybrid of Bus + Star).
## Related

- [[networking-for-devops]]
- [[osi-and-tcp-ip-models]]
- [[http-evolution-and-quic]]

## Flashcards

#flashcards

What year did ARPANET adopt TCP/IP, marking the true birth of the unified internet?::1983

What three technologies did Tim Berners-Lee invent in 1991 to create the World Wide Web?::HTML, HTTP, and URL

How does the Internet differ from the World Wide Web?::The Internet is the physical global transport infrastructure; the WWW is an application running on top of it.

What is the difference between a WAN and the Internet?::A WAN can be a fully private network (e.g., a bank's backbone); the Internet is the largest public WAN.

#review
