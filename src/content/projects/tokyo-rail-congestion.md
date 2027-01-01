---
title: 'Tokyo Rail Live: Congestion, Delays and Next Trains'
summary: A near-real-time data platform for Tokyo-area rail. It takes raw APIs and government PDFs through bronze, silver and gold layers in PostGIS with dbt, to Grafana dashboards showing where crowded lines run, what is disrupted now, and the next trains from any Tokyo Metro or Toei station.
tags: [dbt, Dagster, LightGBM, Grafana, PostgreSQL, Kubernetes, Delta Lake, GitHub Actions, MCP]
order: 5
cover: /images/projects/tokyo-congestion-heatmap.jpg
coverCredit:
  text: 'Card image: the project''s Grafana heatmap; map data © OpenStreetMap contributors'
  url: https://www.openstreetmap.org/copyright
highlights:
  - '**Medallion architecture:** built a layered ETL in **PostgreSQL + PostGIS**: an append-only **bronze** layer that keeps every source record exactly as received, a cleaned **silver** layer of dimensions and facts, and a **gold** layer shaped for the dashboard.'
  - '**Ingestion from APIs, geodata and PDFs:** pulled ODPT''s open-data APIs (stations, lines, timetables, passenger surveys, live service status and train positions) and Open-Meteo''s hourly weather with **httpx**, MLIT''s N02 rail geometry, and the government''s yearly congestion survey, extracted from PDF tables with **pdfplumber**.'
  - '**Change data capture:** each record is hashed and stored only when it differs from its latest version, so reruns are idempotent, bronze holds every record''s full history, and a status that goes Normal → Delayed → Normal is captured at every change. A sightings table records what every poll returned, so "which trains exist now" stays exact.'
  - '**dbt transformations:** staging views, silver and gold models built in dependency order, with seeds for hand-kept mappings, 10 dbt **unit tests** and 15 custom **data tests** (unique keys, valid references, one current state per line, every station located inside Japan). Live facts are modelled as **slowly changing state intervals** (valid_from / valid_to).'
  - '**Near-real-time refresh:** a poller fetches the live feeds every minute and re-runs only the dbt models tagged live (about 3 s), so the dashboard is at most one poll behind.'
  - '**Orchestration with Dagster:** four asset-based jobs fetch the sources, build and test the dbt models, archive train history and retrain the forecast in dependency order. When a data test fails, everything built from that table keeps its last good version while unrelated steps carry on. It runs locally on request, in Docker or on a single-node **Kubernetes** (k3s) cluster where every run is its own locked-down Job, with schedules included but off by default.'
  - '**Versioned train history in Delta Lake:** each finished day of train positions is copied from PostgreSQL into a local **Delta Lake** table and queried with **DuckDB**. A day is replaced in one step, and earlier versions stay readable. Every training run records the table version it learned from, so the same train history can be read again.'
  - '**Next-train board:** pick a line and station, filter by direction and service (local, express and so on), and see the next departures from about 279,000 scheduled ones. Toei trains are adjusted by the **live delay** they report; Tokyo Metro is timetable only and labelled so. It handles national and New Year holidays, trains after midnight, and warns when a disruption makes the timetable unreliable.'
  - '**Grafana dashboards**, provisioned as code, with tabs for congestion, weather and next trains: KPI tiles for disrupted lines, trains running, average delay and data age; a **geomap heatmap** weighted by each line''s morning-peak congestion; live line status; ridership trends; busiest stations; and pipeline freshness.'
  - '**Read-only API and MCP server:** a **FastAPI** service exposes the gold layer as JSON, and an **MCP** server on top of it lets AI assistants answer questions from the data without any way to change it.'
  - '**Delay forecasting with a safety check:** each running Toei train gets a ten-minute-ahead forecast. A **LightGBM** model may replace the simple baseline (the delay stays as it is) only after it beats it on days kept out of training. There is not enough history for that yet, so the baseline is in use.'
  - '**CI with GitHub Actions:** every pull request runs the unit tests, tests the dbt models against a throwaway PostGIS database filled with invented records, and builds the Docker image, with no secrets and no calls to the data sources.'
  - '**Observability and security:** every fetch audited in an ops schema (endpoint, status, duration, rows received and inserted), structured JSON logs with secrets masked, and least-privilege database roles: the loader can only insert into bronze, and Grafana can read gold and nothing else.'
screenshots:
  - src: /images/projects/tokyo-congestion-dashboard.png
    alt: Grafana dashboard with tiles for lines disrupted, trains running, average delay and live data age, a congestion heatmap of Tokyo, and a table of each line's live service status
    caption: The congestion tab of the Grafana dashboard over the gold layer, refreshing every minute while the poller runs.
stack:
  - { name: Python, color: '#3776AB', logo: python }
  - { name: PostgreSQL, color: '#4169E1', logo: postgresql }
  - { name: PostGIS, color: '#336791' }
  - { name: Delta Lake, color: '#00ADD4' }
  - { name: DuckDB, color: '#FFF000', logo: duckdb, dark: true }
  - { name: dbt, color: '#FF694B' }
  - { name: Dagster, color: '#4F43DD' }
  - { name: Grafana, color: '#F46800', logo: grafana }
  - { name: Docker, color: '#2496ED', logo: docker }
  - { name: Kubernetes, color: '#326CE5', logo: kubernetes }
  - { name: httpx, color: '#2B2B2B' }
  - { name: pdfplumber, color: '#6A1B9A' }
  - { name: structlog, color: '#00897B' }
  - { name: pytest, color: '#0A9EDC', logo: pytest }
  - { name: uv, color: '#DE5FE9', logo: uv }
  - { name: Ruff, color: '#D7FF64', logo: ruff, dark: true }
stackLayers:
  - { layer: Sources, tools: 'ODPT open-data APIs (static, timetables and live), MLIT N02 rail geometry, MLIT yearly congestion-survey PDFs, Open-Meteo hourly weather' }
  - { layer: Ingestion, tools: 'Python with httpx and pdfplumber; hash-based change capture into an append-only bronze layer; files kept by content hash' }
  - { layer: Storage, tools: 'PostgreSQL 17 with PostGIS, in Docker; ops, bronze, silver and gold schemas; finished days of train history in a local Delta Lake table' }
  - { layer: Transformation, tools: 'dbt: staging views, silver and gold models, seeds, and data tests; live models re-run after each poll' }
  - { layer: Orchestration, tools: 'Dagster jobs for batch work, optionally as Kubernetes Jobs, with a small poller for the live feeds and a CLI; every request logged in the ops schema' }
  - { layer: Serving, tools: 'Grafana OSS dashboards provisioned from JSON, a FastAPI JSON API and an MCP server, all reading gold through a read-only role' }
  - { layer: Quality, tools: 'dbt unit and data tests, pytest unit and integration tests, GitHub Actions, Ruff, structured JSON logs with secrets masked' }
---

Tokyo's trains are famously crowded, but the numbers on how crowded, and where, are scattered: the government publishes a yearly congestion survey as PDF tables, operators publish ridership surveys, and an open-data API reports live delays and train positions. I built a pipeline that brings all of these together. Raw data lands untouched in a bronze layer, dbt cleans and joins it into silver tables, and gold tables feed Grafana dashboards that show where the most crowded lines run, which ones are disrupted, how delays line up with the weather, and when the next trains leave a station. It runs locally on demand, and refreshes every minute while it is on.
