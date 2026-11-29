---
title: TCP Flow Control, Congestion Control, and HOL Blocking
tags:
  - networking
  - tcp-ip
  - performance
status: ai-draft
publish: true
type: fact-concept
created: 2026-11-29
---

## Core Idea

TCP separates **flow control** (protecting the receiver's buffer via a dynamic sliding window) from **congestion control** (protecting the network via Slow Start, Congestion Avoidance, and ECN), but its strict ordering creates **Head-of-Line (HOL) blocking**.

## Explanation

### Flow Control vs. Congestion Control

> [!important]
> - **Flow control** deals with the **receiver's capacity** (its CPU, RAM, current load, buffer state) so the sender doesn't overwhelm the receiver.
> - **Congestion control** deals with the **network/infrastructure's capacity** (routers, middleboxes, links).

### Flow Control: Sliding Window & Window Scaling

> [!important]
> **Receive Window (`rwnd`):** A field in the TCP header specifying how much data can be sent before an ACK is required. This value adjusts dynamically in real time based on the receiver's buffer state.

> [!note] Sliding Window Example
> Suppose you need to transfer 10 segments and `rwnd = 4`. The sender sends segments 1–4 at once. When ACK for 1 arrives, the window slides forward so segment 5 can be sent; when ACKs for 2 and 3 arrive, segments 6 and 7 are sent, and so on.

- **Window Scaling:** Extends the 16-bit window field when high-bandwidth, high-latency links need larger buffers.

### Congestion Control: Slow Start, Congestion Avoidance, and ECN

To minimize latency without overloading the network, TCP adjusts a **Congestion Window (`cwnd`)** using two main algorithms:

1. **TCP Slow Start:**

> [!info]
> Despite its name, Slow Start's growth is **exponential**: it starts from `1 MSS` and doubles `cwnd` each RTT until reaching the slow-start threshold (`ssthresh`).

   ![[tcp-flow-and-congestion-control--slow-start.png]]
   *TCP Slow Start exponential window growth.*

2. **TCP Congestion Avoidance:**

> [!info]
> After passing `ssthresh`, TCP switches from exponential growth to **linear growth** (`+1 MSS` per RTT).

3. **ECN (Explicit Congestion Notification):**

> [!note]
> When a router detects overload, it sets the **ECN flag** in the IP packet; the receiver sees it and signals the sender in its ACK to slow down *before* packets are dropped.

4. **When Congestion Is Detected (via ECN or Packet Loss):**
   1. Reduce `ssthresh` (halve it—with a floor: **cannot go below 2 MSS**).
   2. Reset `cwnd` and restart growth.

![[tcp-flow-and-congestion-control--congestion-cycle.png]]
*Full TCP congestion control cycle (Slow Start → Congestion Avoidance → Loss/ECN → Reset).*

### Head-of-Line (HOL) Blocking & Connection Pooling

> [!important] Head-of-Line (HOL) Blocking
> Because TCP guarantees strict byte ordering, if packets `1, 3, 4` arrive while packet `2` is lost, packets `3` and `4` cannot be delivered to the application until `2` is retransmitted and received.

- **Multiplexing over 1 TCP connection:** If Application 1 and Application 2 share one TCP connection and App 2's packet drops, App 1 stalls too.
- **Connection Pooling:**

> [!note]
> Creating multiple separate TCP connections so unrelated streams don't share one connection's fate—heavily used in modern database access via ORMs like **Prisma** and **Sequelize**.

- **[[http-evolution-and-quic|QUIC]]:**

> [!important]
> HOL blocking is directly addressed in newer protocols like **QUIC**, which runs independent streams over [[ports-and-udp|UDP]] so one lost stream doesn't block others.
## Related

- [[networking-for-devops]]
- [[tcp-connections-and-handshakes]]
- [[http-evolution-and-quic]]

## Flashcards

#flashcards

How does TCP flow control differ from TCP congestion control?::Flow control protects the receiver's capacity (CPU, RAM, buffer via sliding window); congestion control protects the network's capacity (routers and links).

How does TCP Slow Start grow the congestion window (`cwnd`), and what happens after `ssthresh`?::Slow Start grows `cwnd` exponentially (doubling per RTT from `1 MSS`); after `ssthresh`, Congestion Avoidance switches to linear growth (`+1 MSS` per RTT).

What two actions does TCP take when congestion is detected (via packet loss or ECN), and what is the `ssthresh` floor?::It halves `ssthresh` (never below `2 MSS`) and resets `cwnd`.

What is Head-of-Line (HOL) blocking in TCP, and how is it mitigated?::Strict ordering stalls later packets when an earlier packet is lost; mitigated by connection pooling (multiple TCP connections) or solved by QUIC's independent streams.

#review
