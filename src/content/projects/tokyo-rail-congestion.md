---
title: Tokyo Rail Congestion Heatmap
summary: A near-real-time data pipeline for Tokyo-area rail, from raw API and PDF sources through bronze, silver and gold layers in PostGIS with dbt, to a Grafana dashboard that maps where crowded lines run and which are disrupted right now.
tags: [dbt, Data Engineering, Grafana, PostgreSQL, Docker, Medallion, CI/CD, pytest, uv, Pydantic]
order: 7
repo: https://github.com/thompgt/station-congestion-heatmap
cover: /images/projects/tokyo-congestion-heatmap.jpg
coverCredit:
  text: 'Card image: the project''s Grafana heatmap; map data © OpenStreetMap contributors'
  url: https://www.openstreetmap.org/copyright
highlights:
  - '**Medallion architecture:** built a layered ETL in **PostgreSQL + PostGIS**: an append-only **bronze** layer that keeps every source record exactly as received, a cleaned **silver** layer of dimensions and facts, and a **gold** layer shaped for the dashboard.'
  - '**Ingestion from APIs, geodata and PDFs:** pulled ODPT''s open-data APIs (stations, lines, passenger surveys, live service status and train positions) with **httpx**, MLIT''s N02 rail geometry, and the government''s yearly congestion survey, extracted from PDF tables with **pdfplumber**.'
  - '**Change data capture:** each record is hashed and stored only when it differs from its latest version, so reruns are idempotent, bronze holds every record''s full history, and a status that goes Normal → Delayed → Normal is captured at every change. A sightings table records what every poll returned, so "which trains exist now" stays exact.'
  - '**dbt transformations:** staging views, silver and gold models built in dependency order, with seeds for hand-kept mappings and 11 custom **data tests** (unique keys, valid references, one current state per line, every station located inside Japan). Live facts are modelled as **slowly changing state intervals** (valid_from / valid_to).'
  - '**Near-real-time refresh:** a poller fetches the live feeds every minute and re-runs only the dbt models tagged live (about 3 s), so the dashboard is at most one poll behind.'
  - '**Grafana dashboard**, provisioned as code: KPI tiles for disrupted lines, trains running, average delay and data age; a **geomap heatmap** weighted by each line''s morning-peak congestion; live line status; ridership trends; busiest stations; and pipeline freshness.'
  - '**Observability and security:** every fetch audited in an ops schema (endpoint, status, duration, rows received and inserted), structured JSON logs with secrets masked, and least-privilege database roles: the loader can only insert into bronze, and Grafana can read gold and nothing else.'
screenshots:
  - src: /images/projects/tokyo-congestion-dashboard.png
    alt: Grafana dashboard with tiles for lines disrupted, trains running, average delay and live data age, a congestion heatmap of Tokyo, and a table of each line's live service status
    caption: The Grafana dashboard over the gold layer, refreshing every minute while the poller runs.
stack:
  - { name: Python, color: '#3776AB', logo: python }
  - { name: PostgreSQL, color: '#4169E1', logo: postgresql }
  - { name: PostGIS, color: '#336791' }
  - { name: dbt, color: '#FF694B' }
  - { name: Grafana, color: '#F46800', logo: grafana }
  - { name: Docker, color: '#2496ED', logo: docker }
  - { name: httpx, color: '#2B2B2B' }
  - { name: pdfplumber, color: '#6A1B9A' }
  - { name: structlog, color: '#00897B' }
  - { name: pytest, color: '#0A9EDC', logo: pytest }
  - { name: uv, color: '#DE5FE9', logo: uv }
  - { name: Ruff, color: '#D7FF64', logo: ruff, dark: true }
stackLayers:
  - { layer: Sources, tools: 'ODPT open-data APIs (static and live), MLIT N02 rail geometry, MLIT yearly congestion-survey PDFs' }
  - { layer: Ingestion, tools: 'Python with httpx and pdfplumber; hash-based change capture into an append-only bronze layer; files kept by content hash' }
  - { layer: Storage, tools: 'PostgreSQL 17 with PostGIS, in Docker; ops, bronze, silver and gold schemas' }
  - { layer: Transformation, tools: 'dbt: staging views, silver and gold models, seeds, and data tests; live models re-run after each poll' }
  - { layer: Orchestration, tools: 'A CLI (migrate, ingest, poll, transform) with a run log of every request in the ops schema' }
  - { layer: Dashboard, tools: 'Grafana OSS, provisioned from JSON, reading gold through a read-only role' }
  - { layer: Quality, tools: 'dbt data tests, pytest unit tests, Ruff, structured JSON logs with secrets masked' }
---

Tokyo's trains are famously crowded, but the numbers on how crowded, and where, are scattered: the government publishes a yearly congestion survey as PDF tables, operators publish ridership surveys, and an open-data API reports live delays and train positions. I built a pipeline that brings all of these together. Raw data lands untouched in a bronze layer, dbt cleans and joins it into silver tables, and gold tables feed a Grafana dashboard that shows where the most crowded lines run and which ones are disrupted right now, refreshed every minute.
