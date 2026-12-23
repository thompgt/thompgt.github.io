---
title: Running App
summary: A Java and Spring Boot application for personal use that pulls my own Garmin training data into Postgres and TimescaleDB, staying within a strict request quota, and builds toward statistical summaries, training-load metrics and visualizations of how my running develops.
tags: [Java, Postgres, Spring Boot, TimescaleDB, REST API, Docker, SHAP, MLflow, Angular, Chart.js]
order: 9
cover: /images/projects/running-app-shoes-1860s.jpg
coverCredit:
  text: 'Card photo: Dutton and Thorowgood running shoes, 1860–1865, thought to be the oldest surviving running shoes, Bata Shoe Museum, by Daderot, CC0'
  url: https://commons.wikimedia.org/wiki/File:Dutton_and_Thorowgood_running_shoes,_1860-1865,_leather,_thought_to_be_the_oldest_running_shoes_now_in_existence_-_Bata_Shoe_Museum_-_DSC00760.JPG
highlights:
  - '**Quota-driven sync:** Garmin publishes no rate limits, so every call goes through an HTTP interceptor that enforces my own rolling **hourly and daily quota**, logged in Postgres so it survives restarts, on top of a fixed gap between calls. A 429 backs off instead of retrying in a loop.'
  - '**Resumable background jobs:** sync new activities, a date range or my entire history. Listing costs one call per 100 activities and detail and FIT files are fetched newest first and never twice, so the activity table fills in minutes while files trickle in. A job waits when the quota is used up, pauses on a 429 and resumes where it stopped.'
  - '**Ingestion pipeline:** each response lands as a raw file, then verbatim in a **JSONB** table, then as a typed, upserted activity row, all idempotent by activity id. The database can be rebuilt from the landing files without a single Garmin request.'
  - '**Postgres + TimescaleDB:** relational tables for activities, laps and daily wellness, and a **hypertable** with compression for per-second heart-rate, pace and GPS samples, all managed by **Flyway** migrations and run locally in **Docker**.'
  - '**REST API and web UI:** **Spring Boot** endpoints for filtered activities, headline training numbers, sync jobs and the live quota, behind a lightweight tabbed web front end with a landing page and a filterable activity list.'
  - '**Tested like a service:** **JUnit 5** with **Testcontainers** runs every job path (new, range, full history, quota exhaustion, 429 pause and resume, cancel) against a fake Garmin and a real Timescale database, counting exactly how many calls each job spends.'
  - '**Where it is heading:** statistical summaries written in plain Java, training-load metrics (TRIMP, CTL/ATL/TSB, acute:chronic ratio, aerobic decoupling, VDOT), charts of weekly volume, pace and heart-rate trends, and later ML for race-time prediction and fatigue risk.'
stack:
  - { name: Java 21, color: '#ED8B00', logo: openjdk }
  - { name: Spring Boot, color: '#6DB33F', logo: springboot }
  - { name: Gradle, color: '#02303A', logo: gradle }
  - { name: PostgreSQL, color: '#4169E1', logo: postgresql }
  - { name: TimescaleDB, color: '#FDB515', logo: timescale, dark: true }
  - { name: Flyway, color: '#CC0200', logo: flyway }
  - { name: Docker, color: '#2496ED', logo: docker }
  - { name: JUnit 5, color: '#25A162', logo: junit5 }
  - { name: Testcontainers, color: '#291A3F' }
  - { name: JavaScript, color: '#F7DF1E', logo: javascript, dark: true }
stackLayers:
  - { layer: Source, tools: 'Garmin Connect Personal API: activity list, activity detail, original FIT files and daily wellness' }
  - { layer: Rate limiting, tools: 'Rolling hourly and daily quota interceptor with a Postgres call log, fixed request spacing, Retry-After back-off' }
  - { layer: Sync, tools: 'Background job worker (new, date range, full history, single activity) with resumable cursors, cancel and resume' }
  - { layer: Ingestion, tools: 'Landing files, then verbatim JSONB in garmin_raw, then idempotent upserts into typed activity rows' }
  - { layer: Storage, tools: 'PostgreSQL 16 with TimescaleDB in Docker, Flyway migrations, a compressed hypertable for per-second samples' }
  - { layer: API, tools: 'Spring Boot REST endpoints for activities, filters, overview numbers, sync jobs and quota usage' }
  - { layer: Front end, tools: 'Static HTML, CSS and JavaScript with hash-routed tabs: home, activities, statistics, visualizations, ML' }
  - { layer: Testing, tools: 'JUnit 5, AssertJ, Spring MockMvc, Testcontainers with a fake Garmin client' }
---

Running App is a Java application I am building for my own training: it pulls my runs from Garmin and turns them into an honest picture of how my fitness is changing. Garmin publishes no rate limits, so the app treats every request as a cost. It enforces its own quota, syncs in resumable background jobs and keeps every response so nothing is fetched twice. Everything lands in Postgres with TimescaleDB, from activity summaries to per-second samples. From that foundation it is heading toward statistical summaries written in Java, training-load metrics such as fitness, fatigue and form, visualizations of weekly volume and pace, and eventually models for race-time prediction and fatigue risk.
