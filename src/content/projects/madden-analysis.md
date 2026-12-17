---
title: Madden vs Reality
summary: Tests whether Madden NFL ratings know something the box score doesn't, by forecasting each player's on-field impact after a rating is published and serving the results through an MLflow-tracked model, an API and a web app.
tags: [Machine Learning, MLflow, DuckDB, Pydantic, AutoML, SHAP, Apache Parquet]
order: 0.75
repo: https://github.com/thompgt/madden-analysis
cover: /images/projects/madden-lambeau-2016.jpg
coverCredit:
  text: 'Card photo: Green Bay Packers vs Seattle Seahawks at Lambeau Field, December 2016, by Mtyson84, CC0'
  url: https://commons.wikimedia.org/wiki/File:Lambeau_Field_in_December_2016_during_a_game_versus_the_Seattle_Seahawks.jpg
highlights:
  - 'Linked four Madden releases (2020–2025) to **nflverse** play-by-play, snap and contract data with tiered **rapidfuzz** identity resolution (97–99.5% match rates), guarded by **pandera** contracts that fail the build if any team''s coverage drops below 85%.'
  - 'Built a point-in-time **DuckDB** warehouse over partitioned **Parquet** (staging → core → marts) with 147 features, including a **ridge** regression over who was on the field for every play to credit individual linemen, and **empirical-Bayes** shrinkage so noisy small-sample seasons count for little.'
  - 'Evaluated a model zoo (ridge, **LightGBM**, **XGBoost**, random forest and **FLAML** AutoML) with rolling-origin, out-of-time folds. A **paired bootstrap** picks the served model: LightGBM beat ridge by +0.036 r (95% CI +0.012 to +0.061), while AutoML won its own validation release but generalised worse.'
  - 'Ran training as one audited **MLflow** step with nested runs, a **Model Registry** champion that is only replaced when a challenger wins a significance test, a **PSI** drift gate, data and feature fingerprints, **DVC** for raw data, and **split-conformal** 80% intervals that cover 84% of outcomes out of time.'
  - 'Served forecasts with **SHAP** factors, "overrated / underrated" boards and contract surplus through **FastAPI** and a server-rendered **htmx** + **Alpine.js** web app, packaged with **Docker** and a one-command `madden up` CLI, and tested with **pytest**, **ruff** and **mypy**.'
  - 'Found that Madden''s real edge is preseason: launch ratings add information beyond prior production for QBs, pass rushers and receivers, but as a model input Madden is close to redundant (LightGBM r 0.293 with it vs 0.295 without).'
stack:
  - { name: Python 3.12, color: '#3776AB', logo: python }
  - { name: uv, color: '#DE5FE9', logo: uv }
  - { name: DuckDB, color: '#FFF000', logo: duckdb, dark: true }
  - { name: Parquet, color: '#50ABF1', logo: apacheparquet }
  - { name: pandas, color: '#150458', logo: pandas }
  - { name: Polars, color: '#CD792C', logo: polars }
  - { name: Pydantic, color: '#E92063', logo: pydantic }
  - { name: scikit-learn, color: '#F7931E', logo: scikitlearn }
  - { name: LightGBM, color: '#02569B' }
  - { name: XGBoost, color: '#189FDD' }
  - { name: FLAML AutoML, color: '#0078D4' }
  - { name: SHAP, color: '#1E88E5' }
  - { name: MLflow, color: '#0194E2', logo: mlflow }
  - { name: DVC, color: '#13ADC7', logo: dvc }
  - { name: FastAPI, color: '#009688', logo: fastapi }
  - { name: htmx, color: '#3366CC', logo: htmx }
  - { name: Alpine.js, color: '#8BC0D0', logo: alpinedotjs, dark: true }
  - { name: Docker, color: '#2496ED', logo: docker }
  - { name: Jupyter, color: '#F37626', logo: jupyter }
stackLayers:
  - { layer: Ingestion, tools: 'nflreadpy (nflverse) and the Kaggle API for four Madden releases, with a sha256 provenance manifest' }
  - { layer: Storage, tools: 'Partitioned zstd Parquet into a DuckDB warehouse (staging → core → marts), raw data versioned with DVC' }
  - { layer: Data quality, tools: 'pandera contracts on ranges, uniqueness and per-team match coverage, rapidfuzz identity resolution' }
  - { layer: Features, tools: '147 point-in-time features from SQL marts, empirical-Bayes shrinkage, play-level ridge blocking credit' }
  - { layer: Modelling, tools: 'scikit-learn ridge and isotonic, LightGBM, XGBoost, random forest and extra trees, FLAML AutoML, SHAP, split-conformal intervals' }
  - { layer: Evaluation, tools: 'Rolling-origin out-of-time folds, reliability-weighted Pearson r and RMSE, paired-bootstrap model tests' }
  - { layer: MLOps, tools: 'MLflow nested runs and Model Registry with a champion alias, PSI drift gate, data and feature fingerprints' }
  - { layer: Serving, tools: 'FastAPI + Pydantic v2, Jinja2 web UI with htmx and Alpine.js, in-process cache, structured JSON logging' }
  - { layer: Quality & delivery, tools: 'pytest, ruff, mypy, pre-commit, GitHub Actions, multi-stage Docker and Docker Compose, Typer CLI' }
---

Madden NFL gives every player a rating, and fans argue every year about who is overrated. This project asks a sharper question: do those ratings know anything the public stats don't? It links four Madden releases to real NFL play data, measures what each player actually did in the weeks after his rating came out, and tests how much the rating adds to a forecast built from public data alone. The whole pipeline, from ingestion through a statistically gated model registry, runs as one reproducible command, and the answers are served as player forecasts with honest uncertainty, overrated and underrated boards, and contract value.
