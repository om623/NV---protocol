# NV Protocol

<p align="center">
  <strong>USDC-native multichain infrastructure and financial intelligence.</strong>
</p>

<p align="center">
  <a href="https://nv---protocol.nv-protocol.workers.dev/">Live Platform</a>
  ·
  <a href="https://youtu.be/H8l-CtxNSyE">Product Demo</a>
  ·
  <a href="https://github.com/om623/NV---protocol">Source Code</a>
</p>

---

## Overview

**NV Protocol** is an independently developed platform combining USDC-focused multichain financial workflows with a financial intelligence experience.

Built with **Arc Mainnet** as a central part of its architecture, the project integrates **Circle's Cross-Chain Transfer Protocol (CCTP) V2** for USDC movement across supported networks. The platform brings together Swap and Bridge experiences with two intelligence components: **NV Intelligence** and **NV Agent**.

The project is being developed incrementally, with an emphasis on practical functionality, verifiable information, user experience, and infrastructure that can evolve alongside the broader digital-asset ecosystem.

## Core Components

### Swap and Bridge

NV Protocol brings token exchange and cross-chain transfer experiences into a single web interface. Its cross-chain architecture incorporates Circle CCTP V2 for supported USDC routes.

Route availability and execution requirements depend on the selected networks, assets, wallet, and the relevant protocol integrations.

### Arc and USDC

Arc Mainnet is a central network in the project's current architecture. NV Protocol combines its Arc integration with Circle CCTP V2 to support USDC workflows across supported networks.

### NV Intelligence

**NV Intelligence** is the platform's financial information layer. Its intended coverage spans several areas of the global financial landscape, including:

- Crypto and Web3
- Public equities and small-cap markets
- Dividends and mergers and acquisitions (M&A)
- Economics and central banks
- Politics and geopolitics
- Tokenization and regulation
- REITs and Brazilian FIIs
- Global markets

The intelligence core is designed to organize information from multiple sources, identify related events, reduce duplication, and provide source-based context to NV Agent.

### NV Agent

**NV Agent** is a conversational interface designed to answer questions using available information and context from NV Intelligence. Its approach emphasizes source attribution and avoiding unsupported claims or unsubstantiated investment recommendations.

The information available to the agent depends on the sources and runtime configuration enabled in the platform.

## Architecture Overview

The following is a conceptual view of the platform's main components, not a deployment diagram or a guarantee that every route is available in every environment.

```text
                         NV PROTOCOL
                              |
              +---------------+----------------+
              |                                |
       Financial Workflows              Intelligence Layer
              |                                |
        Swap / Bridge                    NV Intelligence
              |                                |
     Wallet & Network Layer              Source Processing
              |                                |
     Supported Integrations                  NV Agent
              |                                |
        Circle CCTP V2                  Contextual Responses
              |
       Supported USDC Routes
        including Arc Mainnet
```

## Technology and Implementation

The repository contains a web application and supporting workspace packages. The implementation includes frontend application code, wallet and network integrations, bridge-related modules, API components, scripts, and technical documentation.

For the authoritative list of dependencies, scripts, and configuration, refer to the workspace and application `package.json` files and the source code in this repository.

## Repository Structure

The repository includes, among other project areas:

- `artifacts/` — application and supporting artifacts
- `docs/` — project documentation
- `api/` — API-related project components
- `scripts/` — development and utility scripts

The structure may evolve as development continues.

## Getting Started

The repository is organized as a JavaScript/TypeScript project. Before running it locally, review the root and application-level package manifests to confirm the required Node.js and package-manager versions and the available scripts.

Clone the repository:

```bash
git clone https://github.com/om623/NV---protocol.git
cd NV---protocol
```

Install dependencies and run the application using the package manager and scripts specified by the relevant `package.json` files.

> **Note:** Setup commands can change as the project evolves. The package manifests are the source of truth for current scripts and dependencies.

## Security and User Responsibility

Blockchain transactions require careful review. Users should independently verify the selected network, asset, destination address, transaction details, and fees in their wallet before approving any transaction.

The project team reports that the platform has undergone an **internal security review**. This README does not claim that the code has been audited by an independent third party or that the platform has received a formal security certification.

## Current Project Stage

According to the project team, NV Protocol has evolved from an Arc Testnet prototype to a platform with Arc Mainnet integration. The project team also reports published smart contracts, mainnet test transactions, and test users.

The project is independently built and funded and is currently pre-revenue. It has not received previous funding from Circle or Arc.

No user-count, transaction-volume, total value locked (TVL), or revenue metrics are claimed in this overview.

## Development Direction

Current development priorities include:

- Continuing to improve Swap and Bridge experiences across supported routes.
- Maintaining network and token integrations.
- Improving wallet connectivity and transaction feedback.
- Expanding NV Intelligence coverage and information quality.
- Improving NV Agent context and source attribution.
- Strengthening technical documentation, testing, and security practices.

This section describes development direction and should not be interpreted as a commitment to specific delivery dates.

## Links

- **Live platform:** https://nv---protocol.nv-protocol.workers.dev/
- **Product demo:** https://youtu.be/H8l-CtxNSyE
- **GitHub repository:** https://github.com/om623/NV---protocol

## Disclaimer

NV Protocol is a software platform and information interface. Nothing in the platform or this repository constitutes financial, investment, legal, or tax advice. Digital-asset transactions involve risk. Users are responsible for evaluating transactions and independently verifying relevant information before taking action.

---

<p align="center">
  <strong>NV PROTOCOL</strong><br />
  <sub>SWAP · BRIDGE · CCTP · INTELLIGENCE</sub>
</p>
