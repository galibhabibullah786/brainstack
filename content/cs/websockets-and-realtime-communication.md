---
title: WebSockets and Real-Time Communication
tags:
  - networking
  - websockets
  - http
status: ai-draft
publish: true
type: fact-concept
created: 2026-11-29
---

## Core Idea

**WebSockets** provide **full-duplex, persistent** bidirectional communication over a single TCP connection—replacing wasteful HTTP polling by starting as a standard HTTP request and upgrading via HTTP `101 Switching Protocols` on ports 80/443.

## Explanation

### Why Not Polling or Raw TCP?

- **Polling (Naive solution):** Client repeatedly asks the server for updates—wasting bandwidth and adding latency.

> [!note] Why Build on HTTP Instead of Raw TCP?
> Exposing raw TCP directly at the application level is riskier and often blocked by firewalls. Building WebSocket on top of HTTP gives controlled framing, security, and compatibility with standard **ports 80 and 443**.

### Protocol & Security (`ws://` vs. `wss://`)

> [!important]
> - **WebSocket** is an Application-layer protocol providing **full-duplex, persistent** communication over a single TCP connection.
> - **URL Schemes:** `ws://` (unencrypted) and `wss://` (encrypted via [[tls-encryption-and-sni|TLS]]). **Always use `wss://` in production**, just like HTTPS.

### Handshake & Upgrade Flow

> [!important]
> A WebSocket connection begins as a regular HTTP request that is **upgraded** into a WebSocket connection.

1. Client sends an HTTP `Upgrade: websocket` request.
2. Server responds with `101 Switching Protocols`.
3. The underlying TCP connection stays open for bidirectional `.send()` / `.onmessage` frames until either side calls `.close()`.

![[websockets-and-realtime-communication--upgrade-handshake.png]]
*WebSocket HTTP upgrade handshake transitioning to persistent full-duplex frames.*

> [!note] Version-Specific Upgrade Handling
> The upgrade mechanism differs slightly across HTTP versions: **HTTP/1.1** (`Upgrade` header), **HTTP/2** (Extended `CONNECT` over a stream), and **[[http-evolution-and-quic|HTTP/3]]** (RFC 9220 over QUIC streams).
## Related

- [[networking-for-devops]]
- [[http-evolution-and-quic]]
- [[tcp-connections-and-handshakes]]

## Flashcards

#flashcards

How does a WebSocket connection start and upgrade?::It begins as a standard HTTP request (`Upgrade: websocket`) and transitions via `101 Switching Protocols` to a persistent, full-duplex TCP connection.

Which ports and URL schemes do WebSockets use, and which scheme should be used in production?::Ports `80` and `443` with `ws://` (unencrypted) and `wss://` (encrypted); always use `wss://` in production.

#review
