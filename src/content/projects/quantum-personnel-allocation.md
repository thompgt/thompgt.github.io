---
title: Quantum Personnel Allocation
summary: A local-first platform, in early development, for assigning tasks to people under skill, capacity and priority limits. It is designed to compare classical solvers with a simulated quantum algorithm on exactly the same problem.
tags: [Spec-Driven Development, Quantum Computing, Java, Spring Boot, MySQL]
order: 11
cover: /images/projects/quantum-allocation-cover.png
highlights:
  - '**Spec-driven from the start:** a product requirements document came before any code. It sets the optimization model, nine user stories with acceptance criteria, four releases and a definition of done, and says plainly that the project makes no claim of **quantum advantage**.'
  - '**Working foundation:** a **Spring Boot** API on **Java 21**, a **Python** worker built with **FastAPI**, a **React + TypeScript** app and **MySQL** start together with one **Docker Compose** command, with no paid services or cloud accounts.'
  - '**Failures you can see:** the API separates a missing optimization worker, where it keeps running in a degraded state, from a missing database, where it reports itself down. The web app says which one happened, and both were checked by stopping the real services.'
  - '**Tested against a real database:** the API''s integration test starts a throwaway **MySQL** with **Testcontainers**, next to controller, worker and interface tests.'
  - '**Next, a fair comparison:** the design has a greedy method, **OR-Tools CP-SAT** and **QAOA** on a local **Qiskit** simulator each solve the same frozen scenario. One independent Java validator will score every answer, so a solver never marks its own work.'
screenshots:
  - src: /images/projects/quantum-allocation-status.png
    alt: Quantum personnel allocation app in dark mode, with a services list showing the API, database and optimization worker all running
    caption: The first screen of the app, running locally, with a live check of each service.
stack:
  - { name: Java 21, color: '#E76F00', logo: openjdk }
  - { name: Spring Boot, color: '#6DB33F', logo: springboot }
  - { name: MySQL, color: '#4479A1', logo: mysql }
  - { name: Python, color: '#3776AB', logo: python }
  - { name: FastAPI, color: '#009688', logo: fastapi }
  - { name: React 19, color: '#61DAFB', logo: react, dark: true }
  - { name: TypeScript, color: '#3178C6', logo: typescript }
  - { name: Vite, color: '#646CFF', logo: vite }
  - { name: Testcontainers, color: '#291A3F' }
  - { name: Vitest, color: '#6E9F18', logo: vitest }
  - { name: pytest, color: '#0A9EDC', logo: pytest }
  - { name: Docker, color: '#2496ED', logo: docker }
stackLayers:
  - { layer: API, tools: 'Spring Boot on Java 21, reporting the health of the database and the worker' }
  - { layer: Worker, tools: 'Python and FastAPI service that will host the solvers' }
  - { layer: Storage, tools: 'MySQL 8.4 in Docker' }
  - { layer: Frontend, tools: 'React and TypeScript, built with Vite and served by nginx' }
  - { layer: Quality, tools: 'JUnit with Testcontainers, Vitest with Testing Library, pytest and Ruff' }
  - { layer: Delivery, tools: 'Docker Compose, with health checks and ports open to the local machine only' }
  - { layer: Planned, tools: 'OR-Tools CP-SAT and Qiskit QAOA solvers first, then Kafka for job events and ClickHouse for comparing runs' }
---

Deciding who does what sounds simple until skills, limited hours and competing priorities all apply at once. This project treats it as an optimization problem and asks how a small quantum algorithm, simulated on a laptop, compares with the classical methods people would really use. Classical solvers are the baseline and the quantum side is a research benchmark, so the aim is an honest comparison rather than a promised speedup. It is at an early stage: the services, database and web app run together today, and the task editor and solvers come next.
