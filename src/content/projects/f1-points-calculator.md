---
title: F1 Points Calculator
summary: Re-scores every Formula 1 season since 1950 under modern, historical, or custom points systems to show how each championship would have finished.
tags: [Google BigQuery, DuckDB, FastAPI, Vertex AI, Cloud Run, ChromaDB, Redis, Sports Analytics]
order: 2
featured: true
repo: https://github.com/thompgt/F1_points_application
cover: /images/projects/mclaren-2007-usgp.jpg
coverCredit:
  text: 'Card photo: Lewis Hamilton, McLaren MP4-22, 2007 US Grand Prix, by Eric W, CC BY 2.0'
  url: https://commons.wikimedia.org/wiki/File:Lewis_Hamilton_2007_USA_3.jpg
highlights:
  - Re-scores any season from 1950 onward under modern, historical, or fully custom points systems, applying the FIA countback rules to break ties, behind a typed **FastAPI** + **Pydantic v2** API with OpenAPI docs.
  - Built a versioned **DuckDB** data lake with raw, staging, and marts layers (bronze / silver / gold) stored as Parquet, plus an optional cloud copy in **Google BigQuery** and deployment on **Cloud Run**.
  - 'Answers **what-if** questions, such as a season without one driver, and keeps the shared drives of the 1950s together, so drivers who shared a car still split its points. A title is only awarded once the season is over; until then there is a leader.'
  - 'Predicts each race''s finishing order from the grid, qualifying pace and recent form with **scikit-learn**. A past race is predicted by a model trained only on earlier seasons, and shown next to what really happened.'
  - 'Generates AI season reports through a RAG pipeline (Wikipedia → **ChromaDB** → a language model), exported as ReportLab PDFs with embedded Plotly charts. A gateway picks the first model available from Gemini, **Vertex AI**, an OpenAI-compatible API and a local **Ollama**. Each report is cached for its exact scoring rules and season data, so a changed rule or result gets a new one.'
  - Exposes championship data to AI assistants through a **FastMCP** server and an in-browser race assistant, with **Redis**-backed rate limits and **Prometheus** metrics for monitoring.
screenshots:
  - src: https://raw.githubusercontent.com/thompgt/F1_points_application/main/images/actual_vs_adjusted_1988.png
    alt: Bar chart comparing actual and modern-recalculated points for each driver in the 1988 season
    caption: The 1988 season, actual points vs. re-scored under the modern system.
  - src: https://raw.githubusercontent.com/thompgt/F1_points_application/main/images/cumulative_points_2021.png
    alt: Line chart of cumulative points race by race for the 2021 season
    caption: Race-by-race cumulative points in 2021, re-scored under the modern system.
stack:
  - { name: Python 3.13, color: '#3776AB', logo: python }
  - { name: FastAPI, color: '#009688', logo: fastapi }
  - { name: Pydantic, color: '#E92063', logo: pydantic }
  - { name: pandas, color: '#150458', logo: pandas }
  - { name: Plotly, color: '#3F4F75', logo: plotly }
  - { name: SQLAlchemy, color: '#D71F00', logo: sqlalchemy }
  - { name: DuckDB, color: '#FFF000', logo: duckdb, dark: true }
  - { name: PostgreSQL, color: '#4169E1', logo: postgresql }
  - { name: Redis, color: '#DC382D', logo: redis }
  - { name: BigQuery, color: '#669DF6', logo: googlebigquery }
  - { name: Google Cloud, color: '#4285F4', logo: googlecloud }
  - { name: Ollama, color: '#000000', logo: ollama }
  - { name: Gemini, color: '#8E75B2', logo: googlegemini }
  - { name: Prometheus, color: '#E6522C', logo: prometheus }
  - { name: Docker, color: '#2496ED', logo: docker }
  - { name: GitHub Actions, color: '#2088FF', logo: githubactions }
stackLayers:
  - { layer: Data sources, tools: 'Ergast database (1950–2024), Jolpica API for 2025 onward, optional fastf1 telemetry' }
  - { layer: Storage, tools: 'Versioned DuckDB lake (bronze / silver / gold Parquet), SQLAlchemy 2 over SQLite or PostgreSQL for caches, Google BigQuery cloud copy' }
  - { layer: Scoring & stats, tools: 'pandas points systems with FIA countback, per-season driver and constructor stats' }
  - { layer: Predictions, tools: 'scikit-learn finishing-order model, with past races predicted from earlier seasons only' }
  - { layer: Caching, tools: 'Redis or database-backed head-to-head cache, in-process lru_cache' }
  - { layer: Serving, tools: 'FastAPI + Pydantic v2, uvicorn, server-rendered Jinja2 pages with ES-module JavaScript and Plotly.js' }
  - { layer: AI, tools: 'Season reports with ChromaDB retrieval and a chat assistant, both through one gateway (Gemini, Vertex AI, OpenAI-compatible, then Ollama llama3.1:8b), MCP server over SSE' }
  - { layer: Reports, tools: 'ReportLab PDFs with Kaleido-rendered charts, cached by scoring rules and season data, optional Google Cloud Storage copies' }
  - { layer: Observability, tools: 'Prometheus metrics, health / readiness / liveness probes, structured logging, rate limiting' }
  - { layer: Delivery, tools: 'Docker, Google Cloud Run, GitHub Actions (lint and tests on pull requests and pushes to main)' }
---

Formula 1 has changed its points system many times: a win was worth 8 points in the 1950s, 9 in the 1980s, and 25 today, so titles from different eras can't be compared fairly. F1 Points Calculator fixes that by replaying the real finishing order of every race in a season and re-scoring it under whichever system you choose, whether that's the modern scale, a historical one, or one you design yourself. It answers questions like whether the 1988 title would have been closer under today's rules, and it shows that the result is rarely a simple rescale, because the shape of a whole season changes with how deep the points go. Behind the interface is a FastAPI service backed by a versioned DuckDB data lake, with AI-generated season reports and an assistant you can ask about any race.
