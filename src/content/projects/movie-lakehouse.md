---
title: Movie Lakehouse, OLAP Cube & Review Analyser
summary: A movie data platform that takes IMDb, MovieLens and review data through raw, silver and gold layers with Polars, dbt and DuckDB, then serves it as Atoti OLAP cubes. A separate FastAPI and React app scores review sentiment and shows the words behind each result.
tags: [Atoti, dbt, Polars, DuckDB, Dimensional Modeling, scikit-learn, TypeScript, Data Quality, Docker]
order: 4
featured: true
repo: https://github.com/thompgt/IMDb_Sentiment_Analyzer
cover: /images/projects/movies-clapperboard-2008.jpg
coverCredit:
  text: 'Card photo: a clapperboard on the set of an O2 commercial, September 2008, by Mattbr, CC BY 2.0'
  url: https://commons.wikimedia.org/wiki/File:Clapperboard,_O2_film,_September_2008.jpg
highlights:
  - '**Medallion architecture:** a **raw (bronze)** layer of append-only Parquet partitions where every column lands as a string with lineage columns (ingest date, source file, ingested-at), so a bad value never blocks landing; typed **silver** models; and **gold** star-schema marts (dim_film, dim_person, fact_film, a film × genre bridge) in one **DuckDB** file.'
  - '**Ingestion at scale on one machine:** **Polars** streams the multi-GB IMDb TSV dumps to zstd Parquet without loading them into memory, alongside MovieLens and the aclImdb review corpus. A manifest table records each landed table''s sha256, bytes, rows and duration, and column checks fail loudly when an upstream column is renamed.'
  - '**No personal data, licence-checked sources:** people land as IMDb ids only (no names or birth years) and MovieLens ratings are rolled up to counts at landing, so no user ids are stored; tests fail if a personal column ever appears. Every source''s terms are checked and documented, which is why TMDB was dropped: its terms forbid ML use of its data.'
  - '**Data budget without broken joins:** every source is trimmed to one shared set of the 10,000 most-rated MovieLens films, so IMDb credits, ratings and reviews all cover the same films and the joins still line up. With the full MovieLens set, 32 million ratings land as about 1.3 million rows of counts.'
  - '**dbt transformations:** silver models and gold marts built with **dbt-core + dbt-duckdb**, tested with unique, not-null, relationship and accepted-value tests plus a custom test for **point-in-time** talent features. It recounts each director''s and actor''s earlier films and fails if a later one slipped in. The ratings of those earlier films are today''s, since IMDb publishes no past ones.'
  - '**ActivePivot (Atoti) cube:** five cubes at the grain each question needs (Films, Film genres, Credits, MovieLens ratings, Rating history), with **vote-weighted** ratings rather than means of means, fractional genre counts so totals never double-count, an IMDb vs MovieLens gap measure, and career spans, explored in Atoti''s built-in web app.'
  - '**What-if scenarios:** change the minimum votes a film needs, or the minimum films a director needs, and compare how the director rankings shift side by side.'
  - '**Rating history:** IMDb publishes no past ratings, so a small snapshot command saves dated copies, and the cube shows votes gained and rating change for each film since its previous snapshot.'
  - '**Explainable review analyser:** a TF-IDF and logistic regression model served through a typed **FastAPI** API to a **React + TypeScript** app. Each result shows its probability and the words that drove it, and the frontend''s types are generated from the API schema.'
stack:
  - { name: Python, color: '#3776AB', logo: python }
  - { name: Polars, color: '#CD792C', logo: polars }
  - { name: DuckDB, color: '#FFF000', logo: duckdb, dark: true }
  - { name: dbt, color: '#FF694B' }
  - { name: Atoti / ActivePivot, color: '#1E2A47' }
  - { name: Parquet, color: '#50ABF1' }
  - { name: httpx, color: '#2B2B2B' }
  - { name: scikit-learn, color: '#F7931E', logo: scikitlearn }
  - { name: FastAPI, color: '#009688', logo: fastapi }
  - { name: React 19, color: '#61DAFB', logo: react, dark: true }
  - { name: TypeScript, color: '#3178C6', logo: typescript }
  - { name: Vite, color: '#646CFF', logo: vite }
  - { name: Tailwind CSS, color: '#06B6D4', logo: tailwindcss }
  - { name: Docker, color: '#2496ED', logo: docker }
  - { name: pytest, color: '#0A9EDC', logo: pytest }
  - { name: GitHub Actions, color: '#2088FF', logo: githubactions }
stackLayers:
  - { layer: Sources, tools: 'IMDb non-commercial dataset dumps, MovieLens, the aclImdb review corpus (Maas et al., 2011)' }
  - { layer: Ingestion, tools: 'Python with httpx and Polars; append-only raw Parquet partitions with lineage columns and an ingest manifest' }
  - { layer: Storage, tools: 'Parquet (zstd) and a single DuckDB warehouse file with raw, silver and gold schemas' }
  - { layer: Transformation, tools: 'dbt-core + dbt-duckdb: typed silver models, gold marts and point-in-time talent features' }
  - { layer: Serving, tools: 'Atoti Community Edition (ActivePivot): five in-memory OLAP cubes over the gold layer, with what-if scenarios' }
  - { layer: Review analyser, tools: 'scikit-learn model behind a FastAPI API; React, TypeScript, Vite, Tailwind CSS and shadcn/ui frontend' }
  - { layer: Orchestration, tools: 'A movies CLI: ingest, snapshot, build, profile, manifest, serve' }
  - { layer: Quality, tools: 'dbt data tests, pytest on fixture warehouses with no network, column checks at landing, no-personal-data tests, Vitest for the web app, ruff and ESLint in GitHub Actions' }
---

I started this as an IMDb review sentiment classifier and kept asking bigger questions about the films behind the reviews: do IMDb and MovieLens audiences agree, how have genres shifted by decade, and how do directors' and actors' track records build up over their careers? Answering those needed a proper data platform, so I built one on free tools. The data lands as text in a bronze layer, trimmed to one shared set of films, dbt shapes them into typed silver tables and gold marts in DuckDB, and an Atoti (ActivePivot) cube serves the gold layer for slice-and-dice analysis. The original classifier is still here, now as a web app that explains each prediction.
