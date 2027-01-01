---
title: ApexList
summary: A Letterboxd-style platform for rating, reviewing and ranking athletes, with Bayesian leaderboards, AI bios checked against the source stats, and an Iceberg and DuckDB pipeline for NFL data.
tags: [SQLAlchemy, React, MCP, FastAPI, Apache Iceberg, TypeScript, Redis, LLM Guardrails, Social Media]
order: 11
cover: /images/projects/apex-list-sports-balls.jpg
coverCredit:
  text: 'Card photo: Balls, by Marcus Quigmire, CC BY-SA 2.0'
  url: https://commons.wikimedia.org/wiki/File:Balls_(3078867052).jpg
highlights:
  - '**Fair rankings:** Bayesian averages pull athletes with few reviews toward the overall mean, so one 10/10 can''t top a leaderboard. Each sport is ranked in SQL, and athletes with under three reviews always sit below the rest.'
  - '**Guardrails on AI bios:** Stats and awards come from code, and Gemini writes only the bio. Each bio is checked for numbers, in digits or words, and for honours such as titles, cups and named awards. If the source stats don''t back one up, a plain template is used instead. The check can''t spot every false claim, such as a wrong playing style.'
  - '**NFL data pipeline:** nflverse files are checked, loaded into an **Apache Iceberg** table by season, totalled with **DuckDB** and published to PostgreSQL. A bad load can be rolled back, and one that would lose over 20% of a season is refused.'
  - '**Safe under concurrency:** The database allows one active review per user and athlete, so a double submit becomes an edit. **Redis** caches rankings and rating distributions with jittered expiry, and when the rankings expire only one request per server process rebuilds them.'
  - '**Social features:** Follows, a feed, comments, likes and notifications, plus review reporting with an admin queue, behind a versioned **FastAPI** API with rate limits, cursor paging and revocable logins.'
screenshots:
  - src: /images/projects/apex-list-rankings.png
    alt: 'ApexList Global Rankings page, showing an F1 list of four drivers with their weighted ratings'
    caption: The rankings page, running locally with sample ratings.
  - src: /images/projects/apex-list-share-card.png
    alt: 'ApexList share card: Rate the GOATs, with NBA, F1, soccer, MLB and NFL tags'
    caption: The share card ApexList uses for social link previews.
stack:
  - { name: Python, color: '#3776AB', logo: python }
  - { name: FastAPI, color: '#009688', logo: fastapi }
  - { name: Pydantic, color: '#E92063', logo: pydantic }
  - { name: SQLAlchemy, color: '#D71F00', logo: sqlalchemy }
  - { name: PostgreSQL, color: '#4169E1', logo: postgresql }
  - { name: Redis, color: '#FF4438', logo: redis }
  - { name: Apache Iceberg, color: '#2B6CB0' }
  - { name: Apache Arrow, color: '#2B2B2B', logo: apachearrow }
  - { name: DuckDB, color: '#FFF000', logo: duckdb, dark: true }
  - { name: Google Gemini, color: '#8E75B2', logo: googlegemini }
  - { name: React, color: '#61DAFB', logo: react, dark: true }
  - { name: TypeScript, color: '#3178C6', logo: typescript }
  - { name: Vite, color: '#646CFF', logo: vite }
  - { name: Docker, color: '#2496ED', logo: docker }
  - { name: Prometheus, color: '#E6522C', logo: prometheus }
  - { name: Grafana, color: '#F46800', logo: grafana }
  - { name: GitHub Actions, color: '#2088FF', logo: githubactions }
stackLayers:
  - { layer: Frontend, tools: 'React 19, TypeScript, Vite and React Router' }
  - { layer: API, tools: 'FastAPI with async SQLAlchemy; versioned routes, rate limits, cursor paging and standard problem+json errors' }
  - { layer: Database, tools: 'PostgreSQL with JSONB for each sport''s stats and trigram fuzzy search; Alembic migrations' }
  - { layer: Cache, tools: 'Redis for rankings and rating distributions' }
  - { layer: Profiles, tools: 'FastMCP server with stat tools for the NBA, F1 (Jolpica), NFL and MLB; Gemini structured output with a grounding check' }
  - { layer: NFL pipeline, tools: 'nflverse Parquet, Apache Arrow, Apache Iceberg (PyIceberg) and DuckDB, run from a command line' }
  - { layer: Quality, tools: 'pytest and Vitest suites, Ruff and ESLint, run by GitHub Actions on every pull request' }
  - { layer: Monitoring, tools: 'Prometheus and Grafana in an optional local Docker Compose stack' }
---

ApexList is [Letterboxd](https://letterboxd.com) for athletes. You log the athletes you've watched, rate them from 1 to 10, write reviews, follow other fans, and see where everyone lands in each sport's GOAT debate.

Two problems shaped the design. Every sport keeps different stats, so athletes share one table with a flexible stats column, and NFL season totals come from a separate game-by-game pipeline. And a language model will happily invent a championship, so it only gets to write the bio, and its numbers and honours are checked against the source stats before anything is saved.
