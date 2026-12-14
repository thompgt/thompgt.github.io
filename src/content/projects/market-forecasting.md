---
title: Real-Time Market Data Forecasting
summary: An object-oriented Market Predictor for time-series forecasting over 4 million+ records, with a 70% accuracy gain over baseline.
tags: [LightGBM, Time Series, Feature Engineering]
order: 4
---

Designed an object-oriented Market Predictor class that encapsulates feature engineering, model training, and prediction. The pipeline is optimized for large-scale time series data and supports model evaluation and backtesting.

## Highlights

- Feature engineering utilities for time series (lags, rolling stats, calendar features)
- LightGBM regressor with feature scaling, feature importance analysis, and hyperparameters tuned with RandomizedSearchCV — a 70% improvement in accuracy over a baseline model
- Support for multiple model types (ARIMA, LSTM, gradient-boosted trees)
- Efficient data handling for >4 million records and streaming-style inference
- Visual analysis framework: correlation matrices, feature group sizes, correlations with the target, and feature importance

## Tech highlights

Time series modeling, scalable data pipelines, automated feature stores, and model monitoring.
