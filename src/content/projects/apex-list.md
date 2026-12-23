---
title: ApexList
summary: A Letterboxd-style social platform for rating, reviewing, and ranking athletes across the NBA, F1, soccer, MLB, and NFL, with AI agents that build each athlete's profile.
tags: [SQLAlchemy, React, MCP, FastAPI, Apache Arrow, TypeScript, Redis, Multi-Agent Systems]
order: 10
cover: /images/projects/apex-list-sports-balls.jpg
coverCredit:
  text: 'Card photo: Balls, by Marcus Quigmire, CC BY-SA 2.0'
  url: https://commons.wikimedia.org/wiki/File:Balls_(3078867052).jpg
highlights:
  - Lets users rate athletes on a 1–10 scale, write reviews, follow other users, and browse community "GOAT" lists ranked with Bayesian ratings, behind an async **FastAPI** + **SQLAlchemy** API.
  - Builds athlete profiles with a **FastMCP** ingestion server whose tools pull stats from sources like the Ergast F1 and NBA APIs, scrape web context, and synthesize validated **Pydantic** profiles with an LLM.
  - Stores stats for every sport in one table using **PostgreSQL** JSONB, with schema changes managed by Alembic migrations, and caches rating distributions in **Redis** with single-flight locks and jittered expiry so a cold cache doesn't flood the database.
  - Covers accounts end to end, including email verification, password reset, token revocation, review moderation and reporting, blocking, and account deletion, with a **React 19** + **TypeScript** front end built on Vite.
screenshots:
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
  - { name: React, color: '#61DAFB', logo: react, dark: true }
  - { name: TypeScript, color: '#3178C6', logo: typescript }
  - { name: Vite, color: '#646CFF', logo: vite }
  - { name: Docker, color: '#2496ED', logo: docker }
---

Athlete data is spread across dozens of sources and changes every season, so ApexList builds and updates player profiles automatically. A pipeline of AI agents combines hard stats from sports APIs with research from the web. On top of those profiles sits a social layer, similar to Letterboxd for film or Beli for restaurants: you log the athletes you've watched, rate and review them, and see where they land in community-ranked GOAT debates for each sport.
