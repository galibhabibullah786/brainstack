---
title: AWS VPC Networking, Gateways, and Peering
tags:
  - networking
  - aws-vpc
  - cloud
  - security
status: ai-draft
publish: true
type: fact-concept
created: 2026-11-29
---

## Core Idea

An **AWS VPC** provides an isolated virtual network scoped to a single **Region** (spanning multiple **Availability Zones**), using **Internet Gateways**, **NAT Gateways**, **Route Tables**, **Security Groups**, and **NACLs**—and scales across VPCs via non-transitive **VPC Peering** or hub-and-spoke **Transit Gateways**.

## Explanation

### Regions, Availability Zones, and VPC Isolation

> [!info]
> **VPC (Virtual Private Cloud)** gives each customer a dedicated, isolated private network—even if two customers' EC2 instances run on the same physical host, they cannot reach each other.

> [!important]
> - **Region:** Geographical area with multiple datacenters; **a VPC is scoped to a single Region**.
> - **Availability Zone (AZ):** Independent datacenters within a Region interconnected via encrypted, low-latency links; **a VPC CAN span multiple AZs**.
> - **Environment isolation:** One AWS account can run separate VPCs for Dev, Staging, and Production.

### Subnets & Reserved IPs

- **Default VPC** (`/16` [[cidr-and-subnetting|CIDR]], `/20` subnets per AZ, pre-attached IGW) vs. **Custom VPC**.

> [!important]
> **A subnet is scoped to a single Availability Zone** (AWS supports `/16` to `/28`).

- **AWS Reserves 5 IP Addresses in Every Subnet:**

> [!note]
> For `192.168.10.0/24`, `.0`, `.1`, `.2`, `.3`, and `.255` are all reserved—leaving `.4` through `.254` usable.

### Internet Gateway (IGW) vs. NAT Gateway

- **Internet Gateway (IGW):** Connects VPC resources to the public internet (**only 1 IGW per VPC**).
- **NAT Gateway:** Gives **private-subnet** resources outbound internet access (package updates, external APIs) without accepting new inbound internet connections.

> [!important] NAT Gateway Placement & Route Table Trap
> - The NAT Gateway itself **must live in a public subnet** with a fixed **Elastic IP**.
> - Creating a NAT Gateway is not enough—you **must explicitly attach it to the private subnet's Route Table** (`0.0.0.0/0 → NAT Gateway`), or outbound traffic from private instances will silently fail.

### Firewalls: Security Groups vs. Network ACLs (NACLs)

Firewalls filter **Inbound (Ingress)** and **Outbound (Egress)** traffic at two scopes:

| Feature | Security Group (SG) | Network ACL (NACL) |
| :--- | :--- | :--- |
| **Statefulness** | **Stateful** (return traffic auto-allowed) | **Stateless** (explicit inbound + outbound rules needed) |
| **Scope** | Per-resource (e.g., EC2, RDS) | Per-subnet (uniformly filters entire subnet) |

### Connecting VPCs: Peering vs. Transit Gateway

- **VPC Peering:** Private point-to-point connection between two VPCs (intra-region or cross-region).

> [!note] Non-Transitive Peering & [[icmp-and-network-diagnostics|ICMP]] Troubleshooting
> - **Non-transitive:** If `VPC1 ↔ VPC2` and `VPC2 ↔ VPC3`, `VPC1` **cannot** reach `VPC3` through `VPC2`. With 10+ VPCs, peering becomes an $O(n^2)$ **mesh topology**.
> - **Troubleshooting `ping` failure across peered VPCs:** Even when routes are correct, `ping` fails if Security Groups block ICMP. Fix by adding an inbound rule allowing `All ICMP - IPv4` from the peer VPC's CIDR.

- **Transit Gateway:**

> [!info]
> A **Layer 3 virtual router** connecting multiple VPCs through a **central hub (star topology)**—eliminating the peering mesh. Supports intra-region and cross-region attachments.
## Related

- [[networking-for-devops]]
- [[cidr-and-subnetting]]
- [[ip-addressing-and-nat]]
- [[icmp-and-network-diagnostics]]
- [[ssh-and-bastion-access]]

## Flashcards

#flashcards

What is the scope of an AWS VPC vs. an AWS Subnet?::A VPC is scoped to a single Region and can span multiple Availability Zones; a Subnet is scoped to a single Availability Zone (`/16` to `/28`).

How many IP addresses does AWS reserve in every subnet (e.g., `192.168.10.0/24`)?::5 IPs (`.0`, `.1`, `.2`, `.3`, and `.255` in a `/24`), leaving `.4–.254` usable.

Where must a NAT Gateway live, and what common mistake causes private-subnet outbound traffic to fail?::It must live in a public subnet with an Elastic IP, and you must explicitly attach `0.0.0.0/0 → NAT Gateway` to the private subnet's Route Table.

How do Security Groups differ from Network ACLs (NACLs)?::Security Groups are stateful and per-resource; NACLs are stateless and per-subnet.

Why does Transit Gateway replace VPC Peering at scale?::VPC Peering is non-transitive (forming an $O(n^2)$ mesh), whereas Transit Gateway acts as a central Layer 3 star hub.

#review
