# NV Protocol

<p align="center">
  <strong>Home of Investors.</strong><br />
  <sub>Discover · Understand · Connect · Act</sub>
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

**NV Protocol** is an independently developed financial intelligence and multichain financial platform designed to bring market information, global developments, company research, conversational assistance, and digital-asset workflows into one environment.

Its central product idea is simple: investors should be able to discover relevant developments, understand their context, investigate markets and companies, and access financial tools without constantly moving between disconnected platforms.

NV combines three connected layers:

- **NV Intelligence** — market, news, economic and company information.
- **NV Agent** — a conversational interface for retrieving, contextualizing and explaining available information, with transaction-related assistance.
- **Financial infrastructure** — wallet connectivity, swaps, cross-chain transfers and USDC-focused workflows across supported networks.

The product is under active refinement. Feature presence in the codebase does not, by itself, imply that every data source, market, network route or transaction flow is continuously available in production.

## Product Pillars

### 1. NV Intelligence

NV Intelligence is the information layer of the platform. It is designed to consolidate and organize information across financial markets and the wider global environment, including:

- Cryptoassets, DeFi and Web3
- Global equities, indices and market movements
- Macroeconomics, inflation, interest rates and central banks
- Politics and geopolitics
- Corporate developments, dividends and M&A
- Tokenization, regulation and digital-asset infrastructure
- Commodities, currencies, REITs and Brazilian FIIs

The news pipeline includes source aggregation, refresh scheduling, deduplication, related-story clustering, multi-source context and categorization by topic and geography. The codebase contains a catalog of provider integrations; some providers require credentials or additional configuration before they can be used.

The goal is not simply to display more headlines, but to help users identify what matters, understand why it matters and follow developments across sources.

### 2. Global Markets

The Global Markets experience brings together market information and indicators across multiple asset classes. The current codebase includes a catalog of cryptoassets, indices, fiat currencies, commodities and stablecoins, alongside integrations with market-data services.

Depending on asset and provider availability, market views can include:

- Prices and percentage changes
- Market capitalization and trading volume
- Charts and historical views
- Technical indicators such as RSI
- Market sentiment and crypto dominance
- DeFi total value locked (TVL) and stablecoin metrics

**Data-quality note:** Some code paths include fallback or simulated values when live providers are unavailable. These values must not be interpreted as live market data. The platform is being refined to make live, delayed, unavailable and fallback data states clearer and more consistently traceable.

### 3. Global Radar

Global Radar is the company and global-business intelligence area. The repository documents a curated company directory spanning multiple sectors and geographic regions, with capabilities such as:

- Company discovery by name, ticker, country, region and sector
- Company profiles and available corporate relationships
- Global presence and subsidiary information where available
- Financial and stock-market information for supported companies
- Related news and country-level context
- Company comparison, favorites and search history
- Country and economic indicator views

The current documented dataset is a curated directory, not an exhaustive census of global companies. Data completeness varies by company, geography, source and public availability. Private-company information and some corporate relationships may be limited.

### 4. NV Agent

**NV Agent** is the conversational interface connecting users to the platform's available information and financial workflows.

The codebase includes intent handling for areas such as:

- Market summaries, prices, rankings and market movements
- News discovery and contextual questions
- DeFi and TVL information
- Wallet-related queries across supported ecosystems
- Swap, bridge, transfer and payment assistance
- Help, navigation and general interaction

Agent context modules are designed to combine relevant market, news, wallet and transaction information. The implementation also includes conversation-memory components, multilingual phrase matching and spoken-response support where the browser provides compatible speech capabilities.

The agent is being refined to improve intent recognition, factual precision, source awareness, explanatory quality and safe handling of transaction requests. Transaction execution depends on the relevant integration, wallet signing and explicit user authorization. The presence of payment-policy or agent-payment code does not mean that fully autonomous end-to-end payments are enabled in production.

### 5. Multichain Financial Infrastructure

NV Protocol combines wallet and network integrations with token exchange and cross-chain transfer experiences.

The repository's network registry contains **30 configured networks** across mainnet and testnet environments. This is a configuration inventory, not a guarantee that every feature or route is live on every network.

Key components include:

- Wallet connectivity and network selection
- Swap and bridge route discovery through supported integrations
- Circle Cross-Chain Transfer Protocol (CCTP) V2 for supported USDC routes
- Arc Mainnet integration
- EVM and Solana-related code paths
- USDC payment and transaction-related modules

CCTP flows can involve wallet approval, burn initiation, attestation and message receipt. Actual route availability depends on supported chains, tokens, wallet state, liquidity, provider availability and protocol requirements.

### 6. Additional Platform Areas

The codebase also includes supporting experiences and modules, such as:

- Executive and macroeconomic dashboards
- Portfolio and wallet views
- Market tickers, history and reporting/export features
- Educational and explanatory interface elements
- Multilingual interface support
- NVULT profile, avatar customization, progression and achievement features
- API routes and data integrations for selected market, company, news and economic sources

Availability and completeness vary by module and configuration. These areas are part of the broader platform, rather than a claim that every feature has completed production validation.

## Conceptual Architecture

The following is a high-level product view, not a deployment diagram:

```text
                           NV PROTOCOL
                                |
          +---------------------+---------------------+
          |                     |                     |
    NV Intelligence          NV Agent         Financial Workflows
          |                     |                     |
   +------+------+       Context & Intent       Wallet Layer
   |      |      |       Interpretation          Swap / Bridge
 News  Markets Radar       Explanation           USDC / CCTP
   |      |      |       User Assistance          Supported Chains
   +------+------+
          |
   Global Information Context
```

## Codebase Snapshot

The following figures describe structures and catalogs found during static repository inspection. They are not uptime, performance, coverage or production-availability guarantees and may change as the project evolves.

| Area | Repository-level observation |
|---|---|
| Network registry | 30 configured networks across mainnet and testnet |
| News provider catalog | 60 provider records, with some requiring additional credentials/configuration |
| Market catalog | 148 seeded asset records across several asset classes |
| Global Radar | Curated company directory documented across 30 sectors and 7 regions |
| NV Agent | Approximately 20 intent families and extensive Portuguese/English phrase-pattern matching |

These figures describe code and configuration, not independently verified live service outcomes.

## Technology and Repository

The repository contains a JavaScript/TypeScript application workspace and supporting packages for frontend experiences, APIs, integrations, scripts and documentation.

For the authoritative dependency list, runtime scripts and environment requirements, consult the relevant root and application-level `package.json` files and the source code.

### Repository Structure

- `artifacts/` — application and supporting artifacts
- `docs/` — technical and product documentation
- `api/` — API-related components
- `scripts/` — development and utility scripts

The repository structure may evolve.

## Getting Started

Clone the repository:

```bash
git clone https://github.com/om623/NV---protocol.git
cd NV---protocol
```

Review the root and application-level `package.json` files for the current Node.js requirements, package manager, environment variables and available scripts before installing and running the application. Setup commands may change as development continues; the package manifests are the source of truth.

## Security, Data Integrity and User Responsibility

Security and information integrity are core requirements for a financial platform.

- The project team reports an internal security review. This README does **not** claim an independent third-party smart-contract audit or formal security certification.
- Users should verify the selected network, asset, destination address, transaction details and fees in their wallet before signing.
- Market and news information may depend on external providers, API credentials, rate limits, source publication times and network availability.
- Fallback or simulated values must not be treated as verified live data.
- Nothing in this repository or platform should be interpreted as financial, investment, legal or tax advice.

## Project Stage

According to the project team, NV Protocol has Arc Mainnet integration, published smart contracts, mainnet test transactions and test users. The project is independently developed and funded and is currently pre-revenue.

No user-count, transaction-volume, TVL, revenue or independently audited-security metrics are claimed here.

## Current Development Priorities

The project is in a refinement phase focused on strengthening what already exists:

1. Improve accuracy, freshness, provenance and consistency of information.
2. Refine NV Agent intent recognition, context, explanations and source-aware responses.
3. Validate Global Markets data and clearly distinguish live, delayed, unavailable and fallback values.
4. Improve Global Radar company coverage, data completeness and cross-source consistency.
5. Test integration between modules and repair functional, navigation and interface issues.
6. Strengthen reliability, security review, documentation and release readiness.

The objective is to publish a coherent and dependable product, with known limitations documented rather than hidden.

## Links

- **Live platform:** https://nv---protocol.nv-protocol.workers.dev/
- **Product demo:** https://youtu.be/H8l-CtxNSyE
- **GitHub repository:** https://github.com/om623/NV---protocol

## Disclaimer

NV Protocol is a software platform and information interface. It does not provide financial, investment, legal or tax advice. Digital-asset transactions involve risk, and users are responsible for independently evaluating information and verifying every transaction before approval.

---

<p align="center">
  <strong>NV PROTOCOL</strong><br />
  <sub>HOME OF INVESTORS · INTELLIGENCE · MULTICHAIN FINANCIAL INFRASTRUCTURE</sub>
</p>
