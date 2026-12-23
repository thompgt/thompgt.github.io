---
title: NBA Scout Pro
summary: An end-to-end NBA player analytics app, from a medallion lakehouse on Parquet and Iceberg through dbt gold models to a Next.js dashboard with percentile radars, shot charts, player archetypes and AI scouting reports.
tags: [PyTorch, Causal Inference, Double ML, dbt, Pandera, scikit-learn, Iceberg, Parquet, Neon, Next.js]
order: 3
featured: true
repo: https://github.com/thompgt/nba-scout-pro
cover: /images/projects/nba-scout-court.jpg
highlights:
  - '**Medallion lakehouse:** ingested live player stats and shot telemetry from `nba_api` (with retries, timeouts and polite rate limiting) into an append-only **bronze** layer of **Parquet** files, then typed, deduplicated **silver** tables in **Apache Iceberg** via `pyiceberg`, partitioned by season.'
  - '**Data contracts:** **Pandera** schemas validate every silver table, and **dbt** tests on gold check uniqueness, relationships, value ranges and that rolling form features never look ahead.'
  - '**dbt-duckdb gold models:** per-game and per-100-possession profiles with a small-sample flag, within-season percentiles, rolling 10-game form built only from prior games, and a 2 ft half-court shot grid with zone splits from every field-goal attempt.'
  - '**Player archetypes:** **PCA** and **K-Means** in **scikit-learn** map each season''s players into archetypes such as floor generals, rim-running bigs and offensive engines, stored as their own gold table.'
  - '**Serving:** gold tables publish to **Neon** Postgres through an atomic staging-table swap, and a cached **Next.js** + **Tailwind** dashboard compares two players with a percentile radar, box score, SVG shot charts, the archetype map and a **Google Gemini** scouting report.'
  - '**Security and CI:** secrets only from the environment, TLS enforced for Neon, least-privilege pipeline and read-only app roles, parameterized inserts, and **GitHub Actions** running the offline test suite and web build with no credentials.'
screenshots:
  - src: /images/projects/nba-scout-archetypes.png
    alt: Scatter plot of NBA players on two principal components, coloured by archetype - rotation piece, floor general, rim-running big and offensive engine
    caption: Player archetypes from PCA and K-Means clustering on season stats.
stack:
  - { name: Python, color: '#3776AB', logo: python }
  - { name: Parquet, color: '#50ABF1', logo: apacheparquet }
  - { name: Apache Iceberg, color: '#2B6CB0' }
  - { name: DuckDB, color: '#FFF000', logo: duckdb, dark: true }
  - { name: dbt, color: '#FF694B' }
  - { name: Pandera, color: '#5A3E99' }
  - { name: pandas, color: '#150458', logo: pandas }
  - { name: scikit-learn, color: '#F7931E', logo: scikitlearn }
  - { name: Neon, color: '#00E599', dark: true }
  - { name: PostgreSQL, color: '#4169E1', logo: postgresql }
  - { name: Next.js, color: '#000000', logo: nextdotjs }
  - { name: Tailwind CSS, color: '#06B6D4', logo: tailwindcss }
  - { name: Google Gemini, color: '#8E75B2', logo: googlegemini }
  - { name: GitHub Actions, color: '#2088FF', logo: githubactions }
  - { name: pytest, color: '#0A9EDC', logo: pytest }
stackLayers:
  - { layer: Ingestion, tools: 'nba_api with retries, timeouts and rate limiting; two most recent seasons with data by default' }
  - { layer: Storage, tools: 'Append-only Parquet (bronze); Apache Iceberg via pyiceberg with a SQLite catalog (silver and gold)' }
  - { layer: Quality, tools: 'Pandera contracts on silver; dbt tests on gold, including a no-look-ahead check on form features' }
  - { layer: Transform, tools: 'dbt-core + dbt-duckdb models; PCA and K-Means archetypes in Python after dbt' }
  - { layer: Serving, tools: 'Neon Postgres gold schema, loaded through a staging table swapped in one transaction' }
  - { layer: App, tools: 'Next.js + Tailwind dashboard with Gemini scouting reports; legacy Streamlit UI' }
  - { layer: Delivery, tools: 'pytest on synthetic data, GitHub Actions for the pipeline tests and web build' }
---

Comparing two NBA players usually means flipping between box scores, shot charts and opinion. NBA Scout Pro puts it in one place. A local-first medallion pipeline pulls stats and every shot from the NBA's API into Parquet and Iceberg, dbt builds tested gold tables of profiles, percentiles, recent form and shot zones, and clustering groups players into archetypes. The gold layer is published to Neon and served by a Next.js dashboard that lines two players up side by side and asks Gemini for a written scouting report.
