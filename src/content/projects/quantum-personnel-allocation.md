---
title: Quantum Personnel Allocation
summary: A local-first platform, in early development, for assigning tasks to people under skill, capacity and priority limits. It is designed to compare classical solvers with a simulated quantum algorithm on exactly the same problem.
tags: [Spec-Driven Development, Quantum Computing, Java, Spring Boot, MySQL]
order: 11
cover: /images/projects/quantum-allocation-tasks-cover.png
highlights:
  - '**Spec-driven from the start:** a product requirements document came before any code. It sets the optimization model, nine user stories with acceptance criteria, four releases and a definition of done, and says plainly that the project makes no claim of **quantum advantage**.'
  - '**Planning data you can edit:** a **Spring Boot** API and a **React + TypeScript** app manage employees with skills and weekly capacity, projects with a priority and a planning week, and tasks with effort, due dates and required skills. The rules are checked in the API and enforced again by **MySQL** constraints.'
  - '**A history that cannot drift:** every create, edit and delete is recorded in the same **database transaction** as the change itself, so neither can be saved without the other.'
  - '**Errors a program can rely on:** each refusal carries a stable code and names the field at fault, and the endpoints are documented with **OpenAPI**. Deleting a project that still has tasks is refused with an explanation.'
  - '**One command, all local:** the API, a **Python** worker built with **FastAPI**, the web app and **MySQL** start together with **Docker Compose**, with no paid services. If the worker is missing the app keeps running and says so.'
  - '**Tested against a real database:** the API tests run on a throwaway **MySQL** started by **Testcontainers**, with **Flyway** building the tables exactly as in the running app.'
  - '**Next, a fair comparison:** the design has a greedy method, **OR-Tools CP-SAT** and **QAOA** on a local **Qiskit** simulator each solve the same frozen scenario. One independent Java validator will score every answer, so a solver never marks its own work.'
screenshots:
  - src: /images/projects/quantum-allocation-tasks.png
    alt: Tasks page in dark mode, with a form to add a task above a table of four tasks showing project, effort, priority, required skills and due date
    caption: The tasks page, running locally with synthetic data.
  - src: /images/projects/quantum-allocation-employees.png
    alt: Employees page in dark mode, with a form to add an employee above a table of three employees showing weekly capacity and skills
    caption: Employees, with the weekly capacity and skills that will limit who can take which task.
stack:
  - { name: Java 21, color: '#E76F00', logo: openjdk }
  - { name: Spring Boot, color: '#6DB33F', logo: springboot }
  - { name: MySQL, color: '#4479A1', logo: mysql }
  - { name: Flyway, color: '#CC0200', logo: flyway }
  - { name: OpenAPI, color: '#6BA539', logo: openapiinitiative }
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
  - { layer: API, tools: 'Spring Boot on Java 21: validated create, edit and delete, paging, stable error codes, OpenAPI docs and service health' }
  - { layer: Worker, tools: 'Python and FastAPI service that will host the solvers' }
  - { layer: Storage, tools: 'MySQL 8.4 in Docker, with Flyway migrations, constraints and an audit table' }
  - { layer: Frontend, tools: 'React and TypeScript, built with Vite and served by nginx' }
  - { layer: Quality, tools: 'JUnit with Testcontainers, Vitest with Testing Library, pytest and Ruff' }
  - { layer: Delivery, tools: 'Docker Compose, with health checks and ports open to the local machine only' }
  - { layer: Planned, tools: 'OR-Tools CP-SAT and Qiskit QAOA solvers first, then Kafka for job events and ClickHouse for comparing runs' }
---

Deciding who does what sounds simple until skills, limited hours and competing priorities all apply at once. This project treats it as an optimization problem and asks how a small quantum algorithm, simulated on a laptop, compares with the classical methods people would really use. Classical solvers are the baseline and the quantum side is a research benchmark, so the aim is an honest comparison rather than a promised speedup. It is at an early stage: people, projects and tasks can be planned in the app today, and scenario snapshots and the solvers come next.
