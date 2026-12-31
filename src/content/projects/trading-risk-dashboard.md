---
title: Trading Risk Dashboard
summary: Works out daily profit and value-at-risk for 100,000 simulated trades, and slices the risk by desk, currency and product. Spark and ClickHouse are working, and the Spring Boot dashboard is in progress.
tags: [Java, Apache Spark, ClickHouse, Financial Risk, Trading Systems, Docker, Spring Boot (in progress), Derivatives (planned), Fixed Income (planned)]
order: 12
cover: /images/projects/trading-risk-cover.png
highlights:
  - '**Risk from replayed history:** an **Apache Spark** job in **Java** turns 100,000 trades into 4,800 positions, then works out what each would gain or lose if any of 500 past days happened again. That makes 2.4 million results per run.'
  - '**VaR for any slice:** **value-at-risk** cannot be added up across desks, so **ClickHouse** stores profit per scenario and calculates VaR and **expected shortfall** when asked. With the sample data the four desks add up to $3.6M, while the whole firm is at $1.9M.'
  - '**Daily profit in dollars:** each day''s result splits into yesterday''s position moving with the price and today''s trades moving to the close, across 4 desks, 40 books and 4 currencies, including gains and losses on the exchange rate.'
  - '**Markets that behave badly:** a seeded simulator makes share prices that move together, with calm and stressed periods, so losses pile up on bad days as they do in real markets. The same seed always gives the same data.'
  - '**Stops instead of guessing:** a blank value, a missing price or a missing exchange rate ends the job with an error, because a trade that quietly disappears makes risk look too low. A failed load leaves the previous results in place.'
  - '**Checked twice:** tests use small cases worked out by hand, and VaR for 43 slices of the full data matched a separate **pandas** calculation.'
  - '**Still being built:** a **Spring Boot** API with limits and breach alerts, a **React** dashboard, then futures, options and interest rate swaps.'
screenshots:
  - src: /images/projects/trading-risk-scenarios.png
    alt: Histogram of the firm's profit or loss under 500 simulated past days, with a dashed line marking the 99% value-at-risk and the worst days beyond it in red
    caption: Each bar counts past days. VaR is where the worst 1% begins, and expected shortfall is the average beyond it.
  - src: /images/projects/trading-risk-by-desk.png
    alt: The value-at-risk of four desks stacked end to end reaches 3.57 million dollars, while the bar for the whole firm reaches 1.88 million dollars
    caption: The desks do not have their worst days together, so the firm's risk is about half the sum of its parts.
stack:
  - { name: Java 21, color: '#E76F00', logo: openjdk }
  - { name: Apache Spark, color: '#E25A1C', logo: apachespark }
  - { name: ClickHouse, color: '#FFCC01', logo: clickhouse, dark: true }
  - { name: Parquet, color: '#50ABF1', logo: apacheparquet }
  - { name: Docker, color: '#2496ED', logo: docker }
  - { name: Gradle, color: '#02303A', logo: gradle }
  - { name: JUnit, color: '#25A162', logo: junit5 }
  - { name: GitHub Actions, color: '#2088FF', logo: githubactions }
stackLayers:
  - { layer: Simulation, tools: 'Java simulator for 240 shares, 3 exchange rates and 100,000 trades, repeatable from a seed' }
  - { layer: Processing, tools: 'Apache Spark in Java: joins and window functions for positions, daily profit and profit per scenario, written as Parquet' }
  - { layer: Analytics, tools: 'ClickHouse views for 99% VaR, expected shortfall and daily profit, filtered by desk, currency and product' }
  - { layer: Quality, tools: 'JUnit and SQL tests with answers worked out by hand, plus unit tests on every pull request in GitHub Actions' }
  - { layer: Delivery, tools: 'Docker Compose on one machine, using only free software' }
  - { layer: In progress, tools: 'Spring Boot API, React dashboard, and limits and breach alerts in PostgreSQL' }
  - { layer: Planned, tools: 'Futures, equity options with Black-Scholes and Greeks, interest rate swaps with a yield curve, and intraday risk with Kafka' }
---

A trading desk needs to know two things every day: how much it made, and how much it could lose tomorrow. The second question is harder, because positions offset each other and the answer changes with every way of grouping them. This project answers it with the kind of pipeline a bank would use, at a size that fits on one computer. Spark does the heavy calculation once, and ClickHouse then works out the risk of whichever desk, currency or product you pick. All trades and prices are simulated.
