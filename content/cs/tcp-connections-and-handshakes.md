---
title: TCP Connections, Handshakes, and TIME_WAIT
tags:
  - networking
  - tcp-ip
  - transport-layer
status: ai-draft
publish: true
type: fact-concept
created: 2026-11-29
---

## Core Idea

**TCP** guarantees reliable, ordered delivery over a 4-tuple connection identity using a **3-way handshake**, sequence/ACK tracking, and a **4-way termination** that enters **`TIME_WAIT` (2×MSL)**—a critical state for preventing session hijacking that can exhaust server resources at scale.

## Explanation

### Connection Identity (4-Tuple)

> [!important]
> A TCP connection is uniquely identified by **four values**: `(source IP, source port, destination IP, destination port)`. Together (`source IP+port` = one socket; `destination IP+port` = another socket, plus a file descriptor), this defines the connection.

### The Three-Way Handshake (Connection Setup)

1. **Client → Server:** Sends `SYN` (with initial sequence number).
2. **Server → Client:** Responds with `SYN-ACK`.
3. **Client → Server:** Sends `ACK` — connection is now `ESTABLISHED`.

![[tcp-connections-and-handshakes--three-way-handshake.png]]
*TCP three-way handshake (`SYN` → `SYN-ACK` → `ACK`).*

### Reliable Data Transfer & Persistent Use Cases

- Uses **Sequence Numbers** and **Acknowledgments (ACKs)** so the sender retransmits lost segments and the receiver reassembles them in order.
- **Persistent TCP Use Cases:** 1. Chat apps, 2. Remote shells ([[ssh-and-bastion-access|SSH]]), 3. Web/HTTP, 4. Bidirectional streaming.

### Connection Termination (Four-Way Handshake)

1. Either side (e.g., Client) sends `FIN`.
2. Server sends `ACK`.
3. After finishing remaining data, Server sends `FIN`.
4. Client sends final `ACK` and enters `TIME_WAIT`.

![[tcp-connections-and-handshakes--four-way-termination.png]]
*TCP four-way termination (`FIN` → `ACK` → `FIN` → `ACK`).*

### TCP Segment Structure

> [!important]
> Key TCP header fields include Source Port, Destination Port, Sequence Number, Acknowledgment Number, Data Offset, **Flags** (`SYN`, `ACK`, `FIN`, `RST`, `PSH`, `URG`), Window Size, and Checksum.

![[tcp-connections-and-handshakes--segment-header.png]]
*TCP segment header layout and flag bits.*

### TCP State Machine & Why `TIME_WAIT` Matters

![[tcp-connections-and-handshakes--state-machine.png]]
*Full TCP connection state machine.*

> [!important] Why `TIME_WAIT` Exists
> `TIME_WAIT` prevents **session hijacking** from delayed packets of an old connection and allows straggling/delayed ACKs to be received properly. The client waits **2 × MSL (Maximum Segment Lifetime)**—where `MSL ≈ 2 minutes`, so total wait `≈ up to 4 minutes`—before fully closing.

> [!note] Scalability Concern
> During `TIME_WAIT`, memory and connection state are held for up to 4 minutes. On a busy server handling thousands of short-lived connections, this can become a real **resource-consumption bottleneck**.
## Related

- [[networking-for-devops]]
- [[tcp-flow-and-congestion-control]]
- [[ports-and-udp]]
- [[http-evolution-and-quic]]

## Flashcards

#flashcards

Which four values uniquely identify a TCP connection?::`(source IP, source port, destination IP, destination port)`

What are the steps of the TCP Three-Way Handshake and Four-Way Termination?::Setup: `SYN` → `SYN-ACK` → `ACK`. Termination: `FIN` → `ACK` → `FIN` → `ACK`.

Why does TCP's `TIME_WAIT` state exist, and how long does it hold resources?::It prevents session hijacking from delayed packets and allows straggling ACKs to arrive; it lasts `2 × MSL` (up to ~4 minutes), which can strain busy servers with many short-lived connections.

#review
