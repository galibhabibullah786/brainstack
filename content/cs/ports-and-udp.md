---
title: Ports, Multiplexing, and UDP
tags:
  - networking
  - transport-layer
  - udp
status: ai-draft
publish: true
type: fact-concept
created: 2026-11-29
---

## Core Idea

**Port numbers** (16-bit integers from `0` to `65,535`) identify which application on a host should receive incoming data, enabling **multiplexing/demultiplexing**, while **UDP** provides a lightweight, stateless transport protocol without handshakes or delivery guarantees.

## Explanation

### Port Numbers & Ranges

> [!note] Flat Number Analogy
> If IP and [[network-hardware-and-devices|MAC addresses]] get a packet to the right building (host), **port numbers** are the specific flat/apartment number—identifying which running service receives the data.

A port is a **16-bit number** → $2^{16} = 65,535$ possible ports:

- **0–1023:** Well-known / reserved ports
- **1024–49151:** Registered ports
- **49152+:** Dynamic / ephemeral ports

**Common Reserved Ports (Memorize):**

| Port | Protocol | Purpose |
| :--- | :--- | :--- |
| **20 / 21** | FTP | File Transfer Protocol |
| **22** | SSH | Secure Shell (remote server access) |
| **25** | SMTP | Simple Mail Transfer Protocol (email) |
| **53** | DNS | Domain Name System |
| **80** | HTTP | Unencrypted web traffic |
| **443** | HTTPS | Encrypted web traffic (TLS) |
| **587** | SMTP (TLS) | Modern SMTP with encryption |
| **3389** | RDP | Remote Desktop Protocol |

### Multiplexing & Demultiplexing

> [!note] Multi-App Switching
> You can watch an Instagram Reel, reply to a WhatsApp message, and open a YouTube link simultaneously on one device because of:

> [!important]
> - **Multiplexing:** Combining data from multiple applications on the sender into network packets tagged with source/destination ports.
> - **Demultiplexing:** Reading destination port numbers on the receiver to deliver each packet to the right application.

### UDP (User Datagram Protocol)

> [!info]
> **UDP** is a connectionless, lightweight Transport-layer protocol:

> [!important]
> - **Stateless:** No connection state tracked; no handshake.
> - **Independent datagrams:** Each packet (datagram) is sent independently.
> - **No guarantees:** No ordering, no retransmission, no delivery guarantee.
> - **Lightweight:** Only an **8-byte header**.

- **Common UDP Use Cases:**
  1. **Video** streaming
  2. **VoIP** (voice calls)
  3. **[[dns-resolution-and-records|DNS]]** lookups
  4. **WebRTC** (real-time media)

- **Tradeoffs:**
  - **Advantages:** Minimal latency, zero connection setup overhead, low header size.
  - **Disadvantages:** Packet loss, out-of-order arrival, no built-in congestion/flow control.
## Related

- [[networking-for-devops]]
- [[tcp-connections-and-handshakes]]
- [[dns-resolution-and-records]]
- [[http-evolution-and-quic]]

## Flashcards

#flashcards

How many possible port numbers exist, and what are the three port ranges?::65,535 ($2^{16}$): Well-known (`0–1023`), Registered (`1024–49151`), and Dynamic/Ephemeral (`49152+`).

What are the default ports for SSH, DNS, HTTP, HTTPS, and RDP?::SSH: `22`, DNS: `53`, HTTP: `80`, HTTPS: `443`, RDP: `3389`.

What is the difference between multiplexing and demultiplexing at the Transport layer?::Multiplexing combines data from multiple apps into port-tagged packets on the sender; demultiplexing routes incoming packets to the right app by destination port.

What are the key characteristics and header size of UDP?::Stateless, connectionless, no handshake or delivery guarantees, with a lightweight 8-byte header (used for Video, VoIP, DNS, WebRTC).

#review
