---
title: Trading Risk Dashboard
summary: Works out daily profit and value-at-risk for 100,000 simulated trades in shares, futures, options and interest rate swaps, and shows them on a live dashboard with limits, breach alerts, stress tests and a backtest.
tags: [Spring Boot, Spark, Financial Risk, Trading Systems, ClickHouse, Derivatives, Fixed Income, Stress Tests]
order: 3
featured: true
cover: /images/projects/trading-risk-cover.png
highlights:
  - '**Risk from replayed history:** an **Apache Spark** job in **Java** turns 100,000 trades into 7,591 positions, then works out what each would gain or lose if any of 500 past days happened again. That makes 3.8 million results per run.'
  - '**VaR for any slice:** **value-at-risk** cannot be added up across desks, so **ClickHouse** stores profit per scenario and calculates VaR and **expected shortfall** when asked. With the sample data the five desks add up to $4.15M, while the whole firm is at $1.66M.'
  - '**Where the risk comes from:** VaR is also split into parts that do add up, so the dashboard can show how much each desk, currency, product and instrument adds to it or takes away.'
  - '**Derivatives priced again, not estimated:** **Black-Scholes** values every option again in each past day, backtest day and stress test, because an option does not move in step with its share. Index futures use their contract sizes and expiry dates.'
  - '**Interest rate swaps:** every swap is valued on a **yield curve** for its currency, which gives an interest rate for each length of time. **DV01** shows what a rise of 0.01 points would cost in each currency.'
  - '**Limits and live alerts:** a **Spring Boot** API checks VaR limits whenever new results are loaded, records breaches in **PostgreSQL** and tells the **React** dashboard straight away, where someone can acknowledge them.'
  - '**Stress tests:** eight standard shocks, such as shares falling 20% or interest rates rising by one point, plus a form for any other move.'
  - '**Checking the model:** a backtest compares VaR with what happened on 250 simulated days. Three days lost more than VaR, where two or three would be normal.'
  - '**Checked twice:** tests use small cases worked out by hand and real temporary databases, and VaR, the backtest and the stress tests matched a separate **Python** calculation on the full data.'
  - '**Known gap:** volatility stays the same in every scenario, but in a real crash it jumps, so the risk of sold options is understated.'
screenshots:
  - src: /images/projects/trading-risk-dashboard.png
    alt: The dashboard with filters for desk, currency and product, tiles for value-at-risk of 1.66 million dollars, expected shortfall, profit today and gross value, and charts of the 500 scenarios and of profit so far
    caption: The whole firm on one page. Every figure and chart follows the filters.
  - src: /images/projects/trading-risk-by-desk.png
    alt: The value-at-risk of five desks stacked end to end reaches 4.15 million dollars, while the bar for the whole firm reaches 1.66 million dollars
    caption: The desks do not have their worst days together, so the firm's risk is far below the sum of its parts.
  - src: /images/projects/trading-risk-stress.png
    alt: A table of stress tests with the move in shares, currencies and interest rates and the profit or loss, and a form to run a custom test
    caption: What today's positions would make if shares, currencies or interest rates moved this much at once.
  - src: /images/projects/trading-risk-rates.png
    alt: A table of DV01 by currency, from plus 40,200 dollars in euros to minus 106,000 dollars in US dollars, and minus 85,200 dollars all together
    caption: What a small rise in interest rates would do to the swaps in each currency.
  - src: /images/projects/trading-risk-backtest.png
    alt: Daily profit over 250 days as bars, with the value-at-risk line below them and red dots on three days that lost more
    caption: Daily profit against the VaR worked out the day before. The red dots are the three days that lost more.
stack:
  - { name: Java 21, color: '#E76F00', logo: openjdk }
  - { name: Spring Boot, color: '#6DB33F', logo: springboot }
  - { name: Apache Spark, color: '#E25A1C', logo: apachespark }
  - { name: ClickHouse, color: '#FFCC01', logo: clickhouse, dark: true }
  - { name: PostgreSQL, color: '#4169E1', logo: postgresql }
  - { name: React, color: '#61DAFB', logo: react, dark: true }
  - { name: TypeScript, color: '#3178C6', logo: typescript }
  - { name: Parquet, color: '#50ABF1', logo: apacheparquet }
  - { name: Docker, color: '#2496ED', logo: docker }
  - { name: Gradle, color: '#02303A', logo: gradle }
  - { name: JUnit, color: '#25A162', logo: junit5 }
  - { name: GitHub Actions, color: '#2088FF', logo: githubactions }
stackLayers:
  - { layer: Simulation, tools: 'Java simulator for 240 shares, 4 share indices, futures, options, swaps, 4 yield curves, 3 exchange rates and 100,000 trades, repeatable from a seed' }
  - { layer: Pricing, tools: 'Plain Java module with Black-Scholes prices and Greeks, yield curves and swap values, shared by the simulator, Spark and the API' }
  - { layer: Processing, tools: 'Apache Spark in Java: joins and window functions for positions, daily profit, profit per scenario and the backtest, written as Parquet' }
  - { layer: Analytics, tools: 'ClickHouse views for 99% VaR, expected shortfall, contribution to VaR and daily profit, filtered by desk, currency and product' }
  - { layer: API, tools: 'Spring Boot: risk figures, stress tests, limits, breach alerts and live updates to the browser' }
  - { layer: Storage, tools: 'PostgreSQL for limits and breaches, which change row by row' }
  - { layer: Front end, tools: 'React and TypeScript dashboard, built with Vite, with charts drawn by Recharts' }
  - { layer: Quality, tools: 'JUnit, Vitest and SQL tests, Testcontainers for tests on real databases, plus unit tests on every pull request in GitHub Actions' }
  - { layer: Delivery, tools: 'Docker Compose on one machine, using only free software' }
  - { layer: Planned, tools: 'Risk during the day with Kafka and Spark Structured Streaming' }
---

A trading desk needs to know two things every day: how much it made, and how much it could lose tomorrow. The second question is harder, because positions offset each other and the answer changes with every way of grouping them. This project answers it with the kind of pipeline a bank would use, at a size that fits on one computer. Spark does the heavy calculation once, ClickHouse works out the risk of whichever desk, currency or product you pick, and Spring Boot serves it to a live dashboard. All trades and prices are simulated.
