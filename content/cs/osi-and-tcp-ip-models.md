---
title: OSI and TCP/IP Layered Models
tags:
  - networking
  - osi-model
  - tcp-ip
status: ai-draft
publish: true
type: fact-concept
created: 2026-11-29
---

## Core Idea

Layered networking models enforce **separation of concerns**: each layer performs a focused job and treats data from the layer above as an opaque payload, allowing any layer to be improved or swapped without breaking the rest of the stack.

## Explanation

> [!important]
> **Separation of Concerns:** Layered models (standardized by **IEEE** and **IETF**) let engineers independently improve or replace a single layer without rewriting the entire communication stack.

### The OSI Model (7 Layers)

> [!note]
> OSI (**Open Systems Interconnection**) is a **conceptual framework**, not literally implemented 1-to-1 in modern stacks. Mnemonic (top-down): *Please Do Not Throw Sausage Pizza Away* / bottom-up: *People Seem To Need Data Processing*.

| Layer | Name | Key Responsibilities | Scope / Addressing |
| :--- | :--- | :--- | :--- |
| **7** | Application | User-facing protocols (HTTP, DNS, SSH) | Application |
| **6** | Presentation | Encryption, compression, translation (ASCII ↔ binary) | Data format |
| **5** | Session | Authentication, session establishment & maintenance | Session state |
| **4** | Transport | Segmentation, flow control, error control | End-to-end between apps (ports) |
| **3** | Network | Logical addressing (IP), routing, best-path selection / load balancing | End-to-end between hosts (IPs) |
| **2** | Data Link | Physical addressing (12-digit MAC), **frames** | Hop-to-hop delivery (MAC) |
| **1** | Physical | NIC encodes frames into electrical, optical, or radio signals (bits) | Physical medium |

> [!info] Symmetry Across Client & Server
> - **Client → Server (top-down):** Application → Presentation (translate ASCII → binary, compress, encrypt) → Session → Transport → Network → Data Link → Physical.
> - **Server (bottom-up, exact reverse):** Physical → Data Link → Network → Transport → Session → Presentation (decrypt → decompress → binary back to ASCII) → Application.

### The TCP/IP Model (4 Layers)

Developed by **ARPA**, TCP/IP consolidates OSI layers whose responsibilities were closely related in practice:

1. **Application** (combines OSI Layers 5–7)
2. **Transport** (OSI Layer 4)
3. **Internet** (OSI Layer 3)
4. **Network Access** (combines OSI Layers 1–2)

### Encapsulation, Decapsulation, and PDUs

At each layer, the data package has a specific **Protocol Data Unit (PDU)** name:

- **Layer 4 PDU:** Segment (TCP) / Datagram ([[ports-and-udp|UDP]])
- **Layer 3 PDU:** Packet
- **Layer 2 PDU:** Frame

![[osi-and-tcp-ip-models--encapsulation-example.png]]
*Worked encapsulation walkthrough from browser (client) down through TCP/IP layers.*

> [!important]
> **The content inside a PDU is called its payload.** What counts as "payload" changes depending on which layer you inspect:
> - Inside a **Segment**: Application data
> - Inside a **Packet**: TCP header + Application data
> - Inside a **Frame**: IP header + TCP header + Application data

> [!note] Nesting-Doll Mechanism
> This nesting-doll structure (`payload-within-payload-within-payload`) is the literal mechanism of **encapsulation**: each layer treats everything handed to it from above as an opaque blob, wrapping it with its own header (and Layer 2 additionally adds a trailer).

![[osi-and-tcp-ip-models--pdu-nesting.png]]
*PDU nesting across Transport, Network, and Data Link layers.*
## Related

- [[networking-for-devops]]
- [[network-hardware-and-devices]]
- [[ip-addressing-and-nat]]
- [[tcp-connections-and-handshakes]]

## Flashcards

#flashcards

What core architectural principle do layered networking models enforce?::Separation of concerns — any layer can be improved or swapped without breaking the rest of the stack.

What are the 4 layers of the TCP/IP model?::Application (OSI 5–7), Transport (OSI 4), Internet (OSI 3), and Network Access (OSI 1–2).

What are the PDU names at OSI Layers 4, 3, and 2?::Layer 4: Segment (TCP) / Datagram (UDP); Layer 3: Packet; Layer 2: Frame.

In encapsulation, what is the "payload" inside a Layer 3 Packet?::The Transport-layer header (e.g., TCP header) plus the Application data.

#review
