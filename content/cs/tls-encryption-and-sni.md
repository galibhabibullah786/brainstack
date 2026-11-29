---
title: TLS Encryption, Forward Secrecy, and SNI
tags:
  - networking
  - security
  - tls
status: ai-draft
publish: true
type: fact-concept
created: 2026-11-29
---

## Core Idea

**TLS (Transport Layer Security)** replaces deprecated SSL to provide **Encryption**, **Authentication** (via CA-signed certificates), and **Integrity**, combining asymmetric key exchange (with **Diffie-Hellman** for forward secrecy) and fast symmetric encryption, while **SNI** enables hosting multiple HTTPS domains on one IP.

## Explanation

### Why TLS Replaced Plaintext HTTP & SSL

> [!note] Plaintext Risk
> Early HTTP sent credentials in plaintext—any attacker inspecting café Wi-Fi traffic could steal usernames and passwords directly.

> [!important]
> **SSL (Secure Sockets Layer)** had security vulnerabilities and is now **broken/deprecated**. Its successor is **TLS**, with **TLS 1.3** as the current standard. Saying "SSL certificate" today is legacy terminology for TLS.

TLS provides three core guarantees:

1. **Encryption** (confidentiality)
2. **Authentication** (verifying server identity)
3. **Integrity** (detecting tampering)

### Certificates & Certificate Authorities (CAs)

> [!important]
> Authentication uses digital **TLS certificates** containing the domain, public key, issuer, and validity period.

- **Certificate Authorities (CAs)** are trusted organizations that verify domain ownership before issuing certificates—without CAs, anyone could impersonate any website.

### Symmetric + Asymmetric Encryption & Forward Secrecy

> [!important]
> TLS uses **both** asymmetric and symmetric encryption:

- **Asymmetric encryption:** Anything encrypted with a public key can only be decrypted with the corresponding private key (used during handshake/authentication).
- **Symmetric encryption:** Used for fast bulk data transfer once a shared session key is established.

> [!note] Lack of Forward Secrecy in Legacy TLS
> In older TLS 1.1/1.2 RSA key exchange, if an attacker recorded encrypted traffic and later compromised the server's private key, they could **retroactively decrypt** all past sessions.

- **Solution — Diffie-Hellman (DH / ECDH):** Client and server use ephemeral key pairs + math to independently derive a shared symmetric key that is never transmitted over the wire.

### SNI (Server Name Indication)

> [!note] The One-Site-Per-IP Limitation
> Because TLS encrypts the HTTP request (including the `Host` header), a server hosting multiple domains on one IP couldn't tell which site's TLS certificate to present before decryption.

- **SNI Fix:** Adds an unencrypted **target hostname extension** in the TLS `ClientHello` handshake so the server knows which domain's certificate to return.

![[tls-encryption-and-sni--handshake-with-sni.png]]
*Full TLS handshake flow with SNI hostname extension.*
## Related

- [[networking-for-devops]]
- [[http-evolution-and-quic]]
- [[proxies-and-load-balancers]]
- [[dns-resolution-and-records]]

## Flashcards

#flashcards

What three security guarantees does TLS provide?::Encryption, Authentication (via CA-signed certificates), and Integrity.

Why does TLS use both asymmetric and symmetric encryption?::Asymmetric encryption handles handshake authentication/key exchange, while symmetric encryption handles fast bulk data transfer.

How does Diffie-Hellman (DH/ECDH) provide forward secrecy?::Client and server independently derive an ephemeral shared key without transmitting it, so compromising the server's private key later cannot decrypt past recorded sessions.

What problem does SNI (Server Name Indication) solve?::It sends the target hostname unencrypted in the TLS `ClientHello` so one IP can host multiple HTTPS domains and return the right certificate.

#review
