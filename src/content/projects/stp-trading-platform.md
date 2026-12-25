---
title: STP Trading Platform
summary: A straight-through processing trading platform that takes a paper trade from market data through pre-trade risk, order lifecycle, compliance surveillance and settlement, with gen-AI agents that only draft for a human and full Prometheus and Grafana monitoring.
tags: [Trading Systems, Event-Driven Architecture, Kafka, DuckDB, Node.js, OpenTelemetry, Docker, AI Agents]
order: 6
repo: https://github.com/thompgt/trading-platform-stp
cover: /images/projects/stp-nyse-floor.jpg
coverCredit:
  text: 'Card photo: a floor broker with an order ticket at the New York Stock Exchange, by Thomas J. O''Halloran, Library of Congress, public domain'
  url: https://commons.wikimedia.org/wiki/File:NY_stock_exchange_traders_floor_LC-U9-10548-6.jpg
highlights:
  - 'Built an order domain in **PostgreSQL** with a **state machine** (NEW → PENDING_RISK → WORKING or REJECTED), **pre-trade risk** checks on buying power, short selling and concentration, idempotent retries, and a **transactional outbox** relayed to **Kafka** (Redpanda) and streamed live to the order blotter over **Server-Sent Events**.'
  - 'Split storage by job: **DuckDB** for market-data bars and analytics, Postgres for anything that can change an order, a position or a balance, with checksummed SQL migrations applied under an advisory lock so two deploys can never fork the schema.'
  - 'Modelled post-trade processing as a five-stage settlement run: trade matching and enrichment, **delivery-versus-payment** settlement on a **T+1** NYSE calendar, a **double-entry ledger** in integer cents, reconciliation against custodian and counterparty feeds, and a PDF report.'
  - 'Wrote a deterministic bar-by-bar replay engine (step, rewind, jump to date) over **Yahoo Finance** data, an indicator library from scratch (SMA, EMA, RSI, MACD, Bollinger, ATR) and performance analytics (P&L, drawdown, Sharpe, Sortino), plus a simulated **smart order router** across lit and dark venues with transaction-cost estimates.'
  - 'Kept gen-AI where a human still signs: **Groq** (Llama 3.3 70B) agents propose strategy parameters, answer research questions with read-only database tools, and draft compliance and break triage from runbooks, with every response validated by **zod**, retried on schema failure and bounded by deadlines. Rules, not the model, detect every violation.'
  - 'Instrumented everything with **Prometheus** and a file-provisioned **Grafana** dashboard that puts service health and trading P&L side by side, behind API-key auth, rate limiting and security headers, tested with **Vitest** and **supertest** in GitHub Actions CI and shipped with **Docker Compose**.'
screenshots:
  - src: https://raw.githubusercontent.com/thompgt/trading-platform-stp/main/docs/screenshots/paper-trading.png
    alt: Paper trading page with a price chart, trade markers, equity curve and drawdown
    caption: Paper trading replay with P&L, drawdown and risk-adjusted performance metrics
  - src: https://raw.githubusercontent.com/thompgt/trading-platform-stp/main/docs/screenshots/risk-compliance.png
    alt: Risk and compliance page with rule-based alerts and an AI-drafted triage note
    caption: Rule-based risk alerts, with an AI-drafted compliance triage marked for human review
  - src: https://raw.githubusercontent.com/thompgt/trading-platform-stp/main/docs/screenshots/grafana.png
    alt: Grafana dashboard with trading performance and service health panels
    caption: Grafana dashboard showing trading P&L next to service health
stack:
  - { name: Node.js, color: '#339933', logo: nodedotjs }
  - { name: Express 5, color: '#000000', logo: express }
  - { name: PostgreSQL, color: '#4169E1', logo: postgresql }
  - { name: DuckDB, color: '#FFF000', logo: duckdb, dark: true }
  - { name: Kafka (Redpanda), color: '#231F20', logo: apachekafka }
  - { name: Zod, color: '#3E67B1', logo: zod }
  - { name: Groq, color: '#F55036' }
  - { name: React 19, color: '#61DAFB', logo: react, dark: true }
  - { name: Vite, color: '#646CFF', logo: vite }
  - { name: Prometheus, color: '#E6522C', logo: prometheus }
  - { name: Grafana, color: '#F46800', logo: grafana }
  - { name: Vitest, color: '#6E9F18', logo: vitest }
  - { name: Docker, color: '#2496ED', logo: docker }
  - { name: GitHub Actions, color: '#2088FF', logo: githubactions }
stackLayers:
  - { layer: Market data, tools: 'yahoo-finance2 ingestion into DuckDB with batched, transactional upserts' }
  - { layer: Orders, tools: 'PostgreSQL order domain, state machine, pre-trade risk, idempotency keys, checksummed migrations' }
  - { layer: Events, tools: 'Transactional outbox relayed to Kafka (Redpanda via kafkajs) or an in-process bus, Server-Sent Events to the UI' }
  - { layer: Execution, tools: 'Deterministic replay engine, strategy runner, simulated smart order router and transaction-cost analysis' }
  - { layer: Post-trade, tools: 'Matching, enrichment, DVP settlement on a T+1 calendar, double-entry ledger, reconciliation, PDF reports' }
  - { layer: Gen AI, tools: 'Groq (Llama 3.3 70B) in JSON mode, zod-validated with bounded retries, read-only copilot tools, runbook retrieval' }
  - { layer: Frontend, tools: 'React 19 + Vite, react-router, hand-rolled SVG charts, per-route error boundaries' }
  - { layer: Observability, tools: 'prom-client metrics, Prometheus, file-provisioned Grafana, structured logs with request ids' }
  - { layer: Quality & delivery, tools: 'Vitest, supertest, Testing Library, GitHub Actions CI, Docker and Docker Compose' }
---

A trade is not finished when it is executed. Between an order being entered and cash actually moving there are a dozen handoffs, from risk checks and routing to settlement and reconciliation, and in many firms some of them are still done by hand. Straight-through processing is the goal of removing those manual steps. This platform explores the tension at its centre: automate the deterministic parts so every number can be re-derived and defended, use gen-AI only to draft for a person who still signs off, and monitor everything, because when no one watches each step the monitoring is the control.
