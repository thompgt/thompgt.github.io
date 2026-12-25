---
title: STP Trading Platform
summary: A paper-trading platform that takes stock, option and futures orders from pre-trade risk checks through simulated execution to settlement and reconciliation without manual steps. AI agents only draft, and a person approves.
tags: [Trading Systems, Event-Driven Architecture, Kafka, DuckDB, Node.js, OpenTelemetry, Docker, AI Agents]
order: 6
repo: https://github.com/thompgt/trading-platform-stp
cover: /images/projects/stp-nyse-floor.jpg
coverCredit:
  text: 'Card photo: a floor broker with an order ticket at the New York Stock Exchange, by Thomas J. O''Halloran, Library of Congress, public domain'
  url: https://commons.wikimedia.org/wiki/File:NY_stock_exchange_traders_floor_LC-U9-10548-6.jpg
highlights:
  - 'Built an order domain in **PostgreSQL** with a **state machine**, **pre-trade risk** checks on buying power, short selling, concentration and price limits, idempotent retries, and a **transactional outbox** relayed to **Kafka** (Redpanda). Order events trigger execution, fills trigger settlement, and the order blotter updates live over **Server-Sent Events**.'
  - 'Gave traders control of live orders: cancel and amend, partial fills limited by market volume, day, immediate-or-cancel and fill-or-kill orders, market hours, and a **kill switch** that cancels every open order. A simulated **smart order router** splits orders across lit and dark venues.'
  - 'Added **derivatives**: options priced with **Black-Scholes** and Greeks, plus futures, forwards and CFDs, with margin requirements and cash settlement.'
  - 'Modelled post-trade processing with trade matching, **delivery-versus-payment** settlement, a **double-entry ledger** in integer cents, reconciliation against custodian and counterparty feeds, and a PDF report. Each account can settle the same day (**T+0**) or on **T+1**, using the NYSE calendar.'
  - 'Built portfolio accounting with **tax lots**, realized gains, time- and money-weighted returns against a benchmark, and a daily close that applies splits and dividends, then reconciles positions and cash.'
  - 'Split storage by job: **DuckDB** for market-data bars and analytics, Postgres for anything that can change an order, a position or a balance, with checksummed SQL migrations applied under an advisory lock so two deploys can never fork the schema.'
  - 'Wrote a deterministic bar-by-bar replay engine over **Yahoo Finance** data that trades at the next bar''s open and pays commission, fees and half the bid-ask spread, with indicators and performance metrics written from scratch.'
  - 'Kept gen-AI where a human still signs: **Groq** (gpt-oss-120b) agents propose strategy parameters, answer research questions from read-only database lookups, and draft compliance and break triage. Every response is validated by **zod**, and a fixed set of **AI evals** checks answers for invented numbers and prompt injection. Rules, not the model, detect every violation.'
  - 'Made it observable with **OpenTelemetry** traces that follow an order from request to settlement across the event bus, and **Prometheus** and **Grafana** dashboards that put service health beside trading P&L. Tested with **Vitest** in GitHub Actions CI and packaged with **Docker Compose**.'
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
  - { name: OpenTelemetry, color: '#425CC7', logo: opentelemetry }
  - { name: OpenAPI, color: '#6BA539', logo: openapiinitiative }
  - { name: Apache Parquet, color: '#50ABF1', logo: apacheparquet }
  - { name: Vitest, color: '#6E9F18', logo: vitest }
  - { name: Docker, color: '#2496ED', logo: docker }
  - { name: GitHub Actions, color: '#2088FF', logo: githubactions }
stackLayers:
  - { layer: Market data, tools: 'yahoo-finance2 ingestion into DuckDB with batched, transactional upserts' }
  - { layer: Orders, tools: 'PostgreSQL order domain, state machine, pre-trade risk, idempotency keys, checksummed migrations' }
  - { layer: Events, tools: 'Transactional outbox relayed to Kafka (Redpanda via kafkajs) or an in-process bus, Server-Sent Events to the UI' }
  - { layer: Execution, tools: 'Simulated smart order router with partial fills and market hours, plus a deterministic replay engine and strategy runner' }
  - { layer: Derivatives, tools: 'Black-Scholes prices and Greeks for options, margin for futures, forwards, CFDs and written options' }
  - { layer: Post-trade, tools: 'Matching, enrichment, DVP settlement at T+0 or T+1, double-entry ledger, reconciliation, PDF reports' }
  - { layer: Portfolio, tools: 'Tax lots, realized gains, benchmark returns, corporate actions, daily close, Parquet archive' }
  - { layer: Gen AI, tools: 'Groq (gpt-oss-120b) in JSON mode, zod-validated with bounded retries, read-only copilot tools, runbook lookup, AI evals' }
  - { layer: Frontend, tools: 'React 19 + Vite, react-router, hand-rolled SVG charts, per-route error boundaries' }
  - { layer: Observability, tools: 'OpenTelemetry traces, prom-client metrics, Prometheus, file-provisioned Grafana, structured logs with request ids' }
  - { layer: Quality & delivery, tools: 'Vitest, supertest, Testing Library, GitHub Actions CI, Docker and Docker Compose' }
---

A trade is not finished when it is executed. Between an order being entered and cash actually moving there are a dozen handoffs, from risk checks and routing to settlement and reconciliation, and in many firms some of them are still done by hand. Straight-through processing is the goal of removing those manual steps. This platform explores the tension at its centre: automate the deterministic parts so every number can be re-derived and defended, use gen-AI only to draft for a person who still signs off, and monitor everything, because when no one watches each step the monitoring is the control.
