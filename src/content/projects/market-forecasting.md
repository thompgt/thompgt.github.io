---
title: Market Data Forecasting
summary: A LightGBM forecasting pipeline for Jane Street's Real-Time Market Data Forecasting competition, built on per-symbol time-series features and correlation-based feature selection.
tags: [Time Series Analysis, pandas, Seaborn, Feature Engineering]
order: 4
repo: https://github.com/thompgt/Market_Data_Forecasting
cover: /images/projects/market-forecasting-terminals.jpg
coverCredit:
  text: 'Card photo: six-screen trading terminal, by jm3, CC BY-SA 3.0'
  url: https://commons.wikimedia.org/wiki/File:2012_Bloomberg_Terminal_by_jm3_-_Creative_Commons_licensed.jpg
highlights:
  - '**Feature engineering:** expanded Jane Street''s 79 anonymised market features into 700+ candidates, adding rolling means and standard deviations, short lags, and the previous step''s values of the other responder targets.'
  - '**Time series analysis:** built every rolling window (5, 10 and 20 steps) and lag (1–3 steps) separately for each instrument (symbol_id), so one instrument''s history never bleeds into another''s.'
  - '**LightGBM regression:** trained a gradient-boosted **LightGBM** regressor on standardised features, tuned with **RandomizedSearchCV** and 3-fold cross-validation over tree count, depth, leaves, learning rate, subsampling and L1/L2 regularisation, and scored it with the competition''s weighted R².'
  - '**Data science techniques:** cut redundant features with hierarchical clustering on a 1 − |correlation| distance, keeping the feature in each cluster most correlated with the target, then checked results with feature importance, predicted-vs-actual plots and the spread of prediction errors.'
  - '**Heatmaps:** drew **Seaborn** correlation heatmaps of the feature set on a diverging scale centred at zero to show which features move together before clustering, plus an interactive **Plotly** heatmap in the dashboard.'
  - '**Data wrangling:** loaded the competition''s partitioned Parquet data with **pandas**, dropped all-empty columns, forward-filled gaps within each series, discarded rows without a target, and replaced non-finite correlations so the clustering stays stable.'
stack:
  - { name: Python, color: '#3776AB', logo: python }
  - { name: pandas, color: '#150458', logo: pandas }
  - { name: NumPy, color: '#013243', logo: numpy }
  - { name: SciPy, color: '#8CAAE6', logo: scipy, dark: true }
  - { name: scikit-learn, color: '#F7931E', logo: scikitlearn }
  - { name: LightGBM, color: '#9ACD32', dark: true }
  - { name: Seaborn, color: '#4C72B0' }
  - { name: Matplotlib, color: '#11557C' }
  - { name: Plotly, color: '#3F4F75', logo: plotly }
  - { name: Kaggle, color: '#20BEFF', logo: kaggle }
stackLayers:
  - { layer: Data, tools: 'Jane Street Real-Time Market Data Forecasting dataset (partitioned Parquet) read with pandas' }
  - { layer: Features, tools: 'Per-symbol rolling statistics and lags, previous-step responders, forward-fill for gaps' }
  - { layer: Selection, tools: 'SciPy hierarchical clustering on feature correlations, one representative feature per cluster' }
  - { layer: Modelling, tools: 'LightGBM regressor, StandardScaler, RandomizedSearchCV with 3-fold cross-validation' }
  - { layer: Evaluation, tools: 'Weighted R², feature importance, predicted-vs-actual and error-distribution plots' }
  - { layer: Visualisation, tools: 'Seaborn and Matplotlib heatmaps and charts, Solara + Plotly dashboard' }
---

Jane Street's Real-Time Market Data Forecasting competition on Kaggle asks you to predict a market return target (responder_6) from 79 anonymised features recorded for many instruments over time. This project is my pipeline for it. A MarketPredictor class builds time-series features separately for each instrument, a correlation analyser groups features that carry the same information and keeps the strongest one from each group, and a tuned LightGBM model makes the predictions, which are scored with the competition's weighted R². I later split the original notebook into modules, with a command-line pipeline and an interactive dashboard for exploring the results.
