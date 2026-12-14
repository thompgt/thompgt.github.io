---
title: Career Craft
summary: An MCP agent that parses resumes, recommends jobs, and generates tailored cover letters using generative AI.
tags: [NLP, Generative AI, MCP, Semantic Search]
order: -1
featured: true
repo: https://github.com/thompgt/job-mcp-agent
cover: /images/projects/career-craft-job-fair-1965.jpg
coverCredit:
  text: 'Card photo: City of Seattle job booth at a career fair, circa 1965, by Seattle Municipal Archives, CC BY 4.0'
  url: https://commons.wikimedia.org/wiki/File:City_of_Seattle_job_booth_at_career_fair,_circa_1965.jpg
stack:
  - { name: Python 3.10–3.13, color: '#3776AB', logo: python }
  - { name: FastMCP, color: '#0F172A' }
  - { name: Pydantic, color: '#E92063', logo: pydantic }
  - { name: FastAPI, color: '#009688', logo: fastapi }
  - { name: SQLite, color: '#003B57', logo: sqlite }
  - { name: Sentence Transformers, color: '#FFD21E', logo: huggingface, dark: true }
  - { name: spaCy, color: '#09A3D5', logo: spacy }
  - { name: Ollama, color: '#000000', logo: ollama }
  - { name: Next.js, color: '#000000', logo: nextdotjs }
  - { name: React, color: '#61DAFB', logo: react, dark: true }
  - { name: TypeScript, color: '#3178C6', logo: typescript }
  - { name: Tailwind CSS, color: '#06B6D4', logo: tailwindcss }
  - { name: pytest, color: '#0A9EDC', logo: pytest }
  - { name: Docker, color: '#2496ED', logo: docker }
  - { name: uv, color: '#DE5FE9', logo: uv }
  - { name: GitHub Actions, color: '#2088FF', logo: githubactions }
stackLayers:
  - { layer: Protocol, tools: 'FastMCP 2.x MCP server (7 tools, 7 resources, 3 prompts) over stdio and streamable HTTP, MCP registry manifest' }
  - { layer: Resume parsing, tools: 'PyMuPDF layout and font-size section detection, pypdf, python-docx, optional spaCy name detection and Tesseract OCR for scanned PDFs' }
  - { layer: Job data, tools: 'Jobicy remote-jobs API through httpx, with retries and a query cache' }
  - { layer: Matching, tools: 'Hand-written TF-IDF cosine scorer, optional sentence-transformers (all-MiniLM-L6-v2) embeddings, seniority and degree filters' }
  - { layer: Cover letters, tools: 'Local Ollama model, or a grounded brief for the host AI to write from' }
  - { layer: Storage, tools: 'SQLite on anyio worker threads, Pydantic v2 models, pydantic-settings configuration' }
  - { layer: Serving, tools: 'FastAPI REST API on uvicorn, Next.js 16 / React 19 / Tailwind 4 web app with types generated from the OpenAPI spec' }
  - { layer: Quality, tools: 'pytest (268 tests, 82% coverage), ruff, mypy --strict, structlog, CI on Linux, macOS and Windows' }
  - { layer: Delivery, tools: 'uv and uv.lock, Docker and docker compose, GitHub Actions' }
---

Career Craft is an MCP agent that allows a user to upload or paste a resume, parses metadata (skills, roles, experience), and recommends suitable job openings. It started as a team final project for an AI course, where I did most of the development, and I have since carried it forward.

## Key features

- Resume parsing and entity recognition (roles, skills, dates)
- Job recommendation engine that matches opportunities to parsed resume metadata
- Generative AI assistant to draft tailored cover letters and suggest resume edits
- Exportable, ATS-friendly resume formatting and cover letter templates

## Tech highlights

Natural Language Processing, semantic search, prompt engineering, lightweight agent orchestration.
