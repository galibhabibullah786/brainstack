---
title: HTTP Evolution and QUIC (HTTP/3)
tags:
  - networking
  - http
  - quic
  - performance
status: ai-draft
publish: true
type: fact-concept
created: 2026-11-29
---

## Core Idea

HTTP evolved from opening a new TCP connection per request (**HTTP/1.0**) to persistent connections (**HTTP/1.1**), binary stream multiplexing (**HTTP/2**), and finally **HTTP/3 over QUIC ([[ports-and-udp|UDP]])**—eliminating TCP [[tcp-flow-and-congestion-control|Head-of-Line blocking]], merging transport + [[tls-encryption-and-sni|TLS]] handshakes, and supporting **0-RTT** and **connection migration**.

## Explanation

### HTTP/1.0 → HTTP/1.1 (Persistent Connections)

> [!note] HTTP/1.0 Overhead
> In HTTP/1.0, every single request/response opened a brand-new TCP connection (3-way handshake → request → response → 4-way termination), causing severe latency.

- **HTTP/1.1 Keep-Alive:** Multiple requests and responses reuse the same TCP connection until complete.
- **HTTP Request Structure:** Method + URL/Path + Protocol version, followed by Headers and optional Body (`curl -v` inspects this).
- **HTTP Response Structure:** Status Line (version + status code like `200`/`404`/`500`/`101`) + Headers + Body.
- **HTTP Pipelining Flaw:** An early attempt at concurrency over one TCP connection that suffered from application-level ordering stalls.

### HTTP/2 — Binary Multiplexing & HPACK

- Multiplexes multiple concurrent streams over a single TCP connection and compresses headers (HPACK vs. plaintext HTTP/1.1 headers).

> [!important]
> **Stream Prioritization:** Certain critical requests/streams can be prioritized for earlier delivery.

> [!note] Remaining Flaw
> HTTP/2 is **still constrained by TCP underneath**—so a single lost TCP packet still triggers transport-level Head-of-Line (HOL) blocking for all multiplexed streams.

![[http-evolution-and-quic--http2-multiplexing.png]]
*HTTP/2 multiplexing over a single TCP connection.*

### HTTP/3 — Built on QUIC (over UDP)

> [!important]
> **HTTP/3** is a binary protocol built on top of **QUIC**, which runs over **UDP** rather than TCP.

Key breakthroughs of QUIC / HTTP/3:

1. **No TCP HOL Blocking:**

> [!note]
> Because QUIC doesn't run on TCP, each stream is independent—a lost packet only stalls that specific stream, leaving other concurrent streams unaffected.

2. **Combined Handshake & 0-RTT:**

> [!important]
> HTTP/2 required separate TCP + TLS handshakes (2+ round trips). QUIC combines transport and TLS 1.3 security into a **single handshake**—and for repeat connections with cached parameters, achieves **0-RTT** data sending.

3. **Connection Migration:**

> [!important]
> QUIC tracks connections via a **Connection ID** rather than TCP's `(IP, port)` tuple—allowing a mobile client switching from Wi-Fi to 5G to keep its session alive without reconnecting.

![[http-evolution-and-quic--http3-quic-handshake.png]]
*HTTP/3 over QUIC combining transport and TLS handshakes.*
## Related

- [[networking-for-devops]]
- [[tcp-flow-and-congestion-control]]
- [[tls-encryption-and-sni]]
- [[websockets-and-realtime-communication]]

## Flashcards

#flashcards

How did HTTP/1.1 improve on HTTP/1.0, and what was HTTP/2's remaining bottleneck?::HTTP/1.1 added persistent keep-alive connections; HTTP/2 added binary multiplexing and HPACK, but remained constrained by TCP Head-of-Line blocking.

What transport protocol does HTTP/3 use, and how does it eliminate HOL blocking?::QUIC over UDP — streams are independent, so a lost packet only stalls that stream without blocking others.

What are QUIC's handshake and mobility advantages?::Combines transport + TLS 1.3 into one handshake (with 0-RTT for repeat connections) and uses a Connection ID for seamless Wi-Fi/5G connection migration.

#review
