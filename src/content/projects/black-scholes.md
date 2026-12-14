---
title: Black-Scholes Option Pricer
summary: Prices European calls and puts with the Black-Scholes model, computes the Greeks, and charts payoff and profit as you move the inputs.
tags: [Python, Quantitative Finance, JavaScript, SQLAlchemy]
order: 1
featured: true
repo: https://github.com/thompgt/black-scholes
cover: /images/projects/black-scholes-cover.jpg
highlights:
  - Prices European calls and puts in closed form and computes all five Greeks (delta, gamma, vega, theta, rho) with **NumPy** and **SciPy**, behind a typed **FastAPI** + **Pydantic v2** API.
  - Pulls the live 10-year Treasury yield (^TNX) from **yfinance** as the risk-free rate, falling back to a fixed rate when the feed is unavailable.
  - Caches every calculation in **SQLite** through **SQLAlchemy 2**, keyed on a hash of the normalised inputs, with access counts, background writes, and cleanup of stale entries on startup; the browser keeps its own local cache so repeat inputs return instantly.
  - 'Built the front end in **React**, with sliders and debounced inputs that re-price as you type, plotting option value, payoff at expiry, and profit/loss against spot price in **Plotly.js**, plus a CAPM model that draws the security market line.'
screenshots:
  - src: https://raw.githubusercontent.com/thompgt/black-scholes/main/images/call_option_chart.png
    alt: Line chart of call option value, payoff at expiry, and profit/loss against spot price, with the strike marked at 100
    caption: An at-the-money one-year call (S = 100, K = 100, σ = 20%), priced above its payoff by its time value.
  - src: https://raw.githubusercontent.com/thompgt/black-scholes/main/images/app_in_use.png
    alt: The app with parameter sliders on the left and call and put prices, option charts, and all ten Greeks on the right
    caption: The full app, with parameter sliders, call and put prices, both option charts, and the Greeks.
stack:
  - { name: Python 3.13, color: '#3776AB', logo: python }
  - { name: FastAPI, color: '#009688', logo: fastapi }
  - { name: Pydantic, color: '#E92063', logo: pydantic }
  - { name: NumPy, color: '#013243', logo: numpy }
  - { name: SciPy, color: '#8CAAE6', logo: scipy, dark: true }
  - { name: SQLAlchemy, color: '#D71F00', logo: sqlalchemy }
  - { name: SQLite, color: '#003B57', logo: sqlite }
  - { name: JavaScript, color: '#F7DF1E', logo: javascript, dark: true }
  - { name: React, color: '#61DAFB', logo: react, dark: true }
  - { name: Plotly, color: '#3F4F75', logo: plotly }
  - { name: Axios, color: '#5A29E4', logo: axios }
  - { name: Poetry, color: '#60A5FA', logo: poetry, dark: true }
  - { name: pnpm, color: '#F69220', logo: pnpm, dark: true }
stackLayers:
  - { layer: Market data, tools: 'yfinance for the live 10-year Treasury yield (^TNX) used as the risk-free rate' }
  - { layer: Pricing, tools: 'Closed-form Black-Scholes and Greeks with SciPy normal distributions, CAPM expected return' }
  - { layer: Caching, tools: 'SQLAlchemy 2 over SQLite with hashed parameters and access tracking, browser localStorage cache' }
  - { layer: Serving, tools: 'FastAPI + Pydantic v2 on uvicorn, CORS for the local front end' }
  - { layer: Front end, tools: 'React with sliders and debounced inputs, Axios, Plotly.js charts' }
  - { layer: Tooling, tools: 'Poetry for Python dependencies, pnpm for the front end' }
---

The Black-Scholes model, published in 1973, the same year the first listed options exchange opened, gives a closed-form price for a European option from five inputs: the stock price, strike, time to expiry, risk-free rate, and volatility. This project turns that formula into an interactive tool. You set the inputs with sliders or by typing, and it immediately prices both the call and the put, reports the Greeks that describe how those prices move, and charts the option's value, its payoff at expiry, and the profit or loss after the premium across a range of spot prices. The risk-free rate comes from the live 10-year Treasury yield, and a FastAPI service with a SQLAlchemy-backed cache keeps repeat calculations fast.
