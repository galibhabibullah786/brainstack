---
title: SSH and Bastion Host Access
tags:
  - networking
  - security
  - ssh
status: ai-draft
publish: true
type: fact-concept
created: 2026-11-29
---

## Core Idea

**SSH (Secure Shell)** provides encrypted remote shell access and port forwarding on **port 22** using asymmetric **key-based authentication** (`authorized_keys`), and is paired with **Bastion/Jump hosts** in production to reach private-subnet servers safely.

## Explanation

### SSH Fundamentals

> [!important]
> **SSH** is a cryptographic protocol enabling secure connections to remote servers over **port 22** by default—encrypting all commands, responses, and logs in transit.

### Authentication Methods

1. **Password-based authentication (Not Recommended):** Vulnerable to brute-force attacks against weak passwords.
2. **Key-based authentication (Universal Standard):** Uses an asymmetric key pair:
   - **Public key:** Stored on the target server in `~/.ssh/authorized_keys` (safe to share).
   - **Private key:** Kept strictly secret on your local machine inside `~/.ssh/` (never push or share).

### SSH Tunneling / Port Forwarding & Bastion Hosts

- **SSH Tunneling / Port Forwarding:** Securely forwards local/remote ports over an encrypted SSH channel.

> [!note] Production Bastion / Jump Host Pattern
> In real cloud environments, you almost never get direct SSH access to private/internal servers. Instead, you **SSH into a public "jump" (bastion) host first**, and then SSH from the bastion into private-subnet resources.
## Related

- [[networking-for-devops]]
- [[ports-and-udp]]
- [[tls-encryption-and-sni]]
- [[aws-vpc-networking-and-peering]]

## Flashcards

#flashcards

Which port does SSH use by default, and where are allowed public keys stored on the server?::Port `22`; public keys are stored in `~/.ssh/authorized_keys` (while private keys stay secret in `~/.ssh/`).

What is the Bastion / Jump Host pattern in production cloud networks?::SSH into a public jump host first, then SSH from the bastion into private-subnet servers that have no direct public access.

#review
