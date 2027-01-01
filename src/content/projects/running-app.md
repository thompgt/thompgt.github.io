---
title: Running App
summary: A Java and Spring Boot application for personal use that pulls my own Garmin training data into Postgres and TimescaleDB within a strict request quota, shows it in an Angular web app, and trains machine learning models on it to estimate and forecast my fitness.
tags: [PostgreSQL, Spring Boot, TimescaleDB, REST API, Docker, SHAP, MLflow, Angular, PyTorch]
order: 10
cover: /images/projects/running-app-shoes-1860s.jpg
coverCredit:
  text: 'Card photo: Dutton and Thorowgood running shoes, 1860–1865, thought to be the oldest surviving running shoes, Bata Shoe Museum, by Daderot, CC0'
  url: https://commons.wikimedia.org/wiki/File:Dutton_and_Thorowgood_running_shoes,_1860-1865,_leather,_thought_to_be_the_oldest_running_shoes_now_in_existence_-_Bata_Shoe_Museum_-_DSC00760.JPG
highlights:
  - '**Quota-driven sync:** Garmin publishes no rate limits, so every call goes through an HTTP interceptor that enforces my own rolling **hourly and daily quota**, logged in Postgres so it survives restarts, on top of a fixed gap between calls. A 429 backs off instead of retrying in a loop.'
  - '**Resumable background jobs:** sync new activities, a date range or my entire history. Listing costs one call per 100 activities and detail and FIT files are fetched newest first and never twice, so the activity table fills in minutes while files trickle in. A job waits when the quota is used up, pauses on a 429 and resumes where it stopped.'
  - '**Ingestion pipeline:** each response lands as a raw file, then verbatim in a **JSONB** table, then as a typed, upserted activity row, all idempotent by activity id. At startup the saved files are replayed, so most of a wiped database comes back without asking Garmin again.'
  - '**Postgres + TimescaleDB:** a typed activity table for filters and statistics, and a **hypertable** with compression for per-second heart-rate, pace and GPS samples, all managed by **Flyway** migrations and run locally in **Docker**.'
  - '**REST API and web app:** **Spring Boot** endpoints serve an **Angular** app called On Pace, with a filterable activity list, a page for each activity, statistics, weekly charts and a machine learning tab. **GPX, TCX and FIT** files from other apps can be uploaded, and a file is skipped if an activity already stored starts within two minutes of it.'
  - '**Machine learning on my own runs:** a **Python** trainer groups runs by type with k-means, forecasts fitness 28 days ahead with an 80% band, estimates current running efficiency with **scikit-learn**, and reads the trend with a small **PyTorch** network. **SHAP** shows which inputs drive each efficiency estimate.'
  - '**Models that are checked:** the forecast, efficiency and trend models are each compared with a simple baseline. The forecast and the efficiency model beat theirs; the PyTorch trend model does not yet, and the app says so. Every run is logged to **MLflow**, and the next run scores the older models on newer data to catch **decay**.'
  - '**Tested like a service:** **JUnit 5** with **Testcontainers** runs every job path (new, range, full history, quota exhaustion, 429 pause and resume, cancel) against a fake Garmin and a real Timescale database, counting exactly how many calls each job spends. The Python models are tested with **pytest** on a made-up athlete.'
  - '**Where it is heading:** more training-science metrics, and recommendations based on them.'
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
  - { name: Angular, color: '#DD0031', logo: angular }
  - { name: TypeScript, color: '#3178C6', logo: typescript }
  - { name: Python, color: '#3776AB', logo: python }
  - { name: scikit-learn, color: '#F7931E', logo: scikitlearn }
  - { name: PyTorch, color: '#EE4C2C', logo: pytorch }
  - { name: MLflow, color: '#0194E2', logo: mlflow }
stackLayers:
  - { layer: Source, tools: 'Garmin Connect Personal API: activity list, activity detail, original FIT files and daily wellness; uploaded GPX, TCX and FIT files' }
  - { layer: Rate limiting, tools: 'Rolling hourly and daily quota interceptor with a Postgres call log, fixed request spacing, Retry-After back-off' }
  - { layer: Sync, tools: 'Background job worker (new, date range, full history, single activity) with resumable cursors, cancel and resume' }
  - { layer: Ingestion, tools: 'Landing files, then verbatim JSONB in garmin_raw, then idempotent upserts into typed activity rows' }
  - { layer: Storage, tools: 'PostgreSQL 16 with TimescaleDB in Docker, Flyway migrations, a compressed hypertable for per-second samples' }
  - { layer: API, tools: 'Spring Boot REST endpoints for activities, filters, statistics, charts, uploads, model results, sync jobs and quota usage' }
  - { layer: Machine learning, tools: 'Python trainer started by Spring Boot: k-means, simulated forecasts, ridge and gradient boosting, a PyTorch GRU, SHAP, MLflow, decay checks' }
  - { layer: Front end, tools: 'Angular 21 single-page app in TypeScript, served by Spring Boot: home, upload, activities, statistics, visualizations, ML' }
  - { layer: Testing, tools: 'JUnit 5, AssertJ, Spring MockMvc, Testcontainers with a fake Garmin client, pytest for the models' }
---

Running App is a Java application I am building for my own training: it pulls my runs from Garmin and turns them into an honest picture of how my fitness is changing. Garmin publishes no rate limits, so the app treats every request as a cost. It enforces its own quota, syncs in resumable background jobs and keeps the files it downloads, so an activity's details are not fetched twice. Everything lands in Postgres with TimescaleDB, from activity summaries to per-second samples. On top of that sit statistics written in Java, charts of weekly volume and pace, and machine learning models that track fitness, fatigue and form, forecast the next four weeks and explain what drives each estimate. The models that predict something are shown next to a simple baseline, so it is clear which ones have earned their place.
