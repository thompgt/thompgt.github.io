---
title: Quantum Personnel Allocation
summary: Assigns tasks to people under skill, capacity and priority limits, and compares a greedy method, OR-Tools CP-SAT and a simulated quantum algorithm on exactly the same problem.
tags: [Claude Code, Spec-Driven Development, Quantum Computing, Spring Boot, MySQL, OpenAPI, TypeScript, ClickHouse]
order: 11
cover: /images/projects/quantum-allocation-runs-cover.png
highlights:
  - '**Three solvers, one problem:** a greedy method, **OR-Tools CP-SAT** and **QAOA** on a local **Qiskit** simulator work on the same frozen scenario. An independent **Java** scorer checks and scores every answer, so a solver never marks its own work.'
  - '**Benchmarked honestly:** on 24 small scenarios CP-SAT found the best answer in every run. **QAOA** did in 106 of 115 runs, against 93 of 115 for the same number of random guesses, but took about 100 times as long as CP-SAT. The project makes no claim of **quantum advantage**.'
  - '**From people to qubits:** each scenario becomes a **QUBO** with penalties that make breaking a rule never worthwhile. Tests confirm this by trying every combination, and capacity limits are simplified to save qubits, up to 16 in total.'
  - '**Scenarios that cannot drift:** a snapshot freezes the people, skills, capacity and tasks of one week with a **SHA-256** checksum. Every edit to the planning data is audited in the same **database transaction** as the change itself.'
  - '**Runs that survive failures:** every request goes through **Kafka**, with a separate queue so that slow QAOA runs never hold up the other solvers. If the worker or the API stops during a run, the run starts again by itself, and **ClickHouse** compares all finished runs by solver and scenario size.'
  - '**Spec-driven from the start:** a product requirements document came before any code, with the optimization model, user stories with acceptance criteria, and a definition of done. Its first release is now complete.'
  - '**Tested against known answers:** Java and Python tests share small cases whose best score is confirmed by trying everything. API tests run on a throwaway **MySQL** started by **Testcontainers**, and one command starts the whole app with **Docker Compose**.'
screenshots:
  - src: /images/projects/quantum-allocation-runs.png
    alt: Runs page in dark mode, with a form to run a solver above a table where QAOA and CP-SAT reach the best score of 0 and greedy scores 200.319 with one task unassigned
    caption: Three solvers on the same frozen scenario. Lower is better, and greedy leaves a task out.
  - src: /images/projects/quantum-allocation-result.png
    alt: Details of the QAOA run in dark mode, with every task assigned, all three people at 88% of their capacity, and the number of qubits, circuits and valid measurements
    caption: The QAOA result, with the workload of each person and how the simulation ran.
stack:
  - { name: Java 21, color: '#E76F00', logo: openjdk }
  - { name: Spring Boot, color: '#6DB33F', logo: springboot }
  - { name: MySQL, color: '#4479A1', logo: mysql }
  - { name: ClickHouse, color: '#FFCC01', logo: clickhouse, dark: true }
  - { name: Flyway, color: '#CC0200', logo: flyway }
  - { name: OpenAPI, color: '#6BA539', logo: openapiinitiative }
  - { name: Python, color: '#3776AB', logo: python }
  - { name: FastAPI, color: '#009688', logo: fastapi }
  - { name: Qiskit, color: '#6929C4', logo: qiskit }
  - { name: OR-Tools, color: '#4285F4' }
  - { name: React 19, color: '#61DAFB', logo: react, dark: true }
  - { name: TypeScript, color: '#3178C6', logo: typescript }
  - { name: Vite, color: '#646CFF', logo: vite }
  - { name: Testcontainers, color: '#291A3F' }
  - { name: Vitest, color: '#6E9F18', logo: vitest }
  - { name: pytest, color: '#0A9EDC', logo: pytest }
  - { name: Docker, color: '#2496ED', logo: docker }
stackLayers:
  - { layer: API, tools: 'Spring Boot on Java 21: validated create, edit and delete, frozen scenarios, scoring, Kafka queues for solver runs, stable error codes and OpenAPI docs' }
  - { layer: Worker, tools: 'Python and FastAPI service with the greedy, OR-Tools CP-SAT and Qiskit QAOA solvers' }
  - { layer: Storage, tools: 'MySQL 8.4 in Docker, with Flyway migrations, constraints, scenario snapshots, run results and an audit table, plus ClickHouse for comparing finished runs' }
  - { layer: Frontend, tools: 'React and TypeScript, built with Vite and served by nginx' }
  - { layer: Quality, tools: 'JUnit with Testcontainers, Vitest with Testing Library, pytest and Ruff, plus a repeatable benchmark with random guessing as the control' }
  - { layer: Delivery, tools: 'Docker Compose, with health checks and ports open to the local machine only' }
  - { layer: Planned, tools: 'Monitoring' }
---

Deciding who does what sounds simple until skills, limited hours and competing priorities all apply at once. This project treats it as an optimization problem and asks how a small quantum algorithm, simulated on a laptop, compares with the classical methods people would really use. Classical solvers are the baseline and the quantum side is a research benchmark, so the aim is an honest comparison rather than a promised speedup. The answer so far: QAOA learns enough to beat random guessing on tiny teams, while CP-SAT solves the same weeks in about 10 milliseconds and proves that nothing scores better.
