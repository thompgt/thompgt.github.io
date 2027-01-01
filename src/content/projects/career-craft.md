---
title: Career Craft
summary: An MCP agent that parses resumes, recommends jobs, fits a resume to a job, and generates tailored cover letters using generative AI.
tags: [MCP, MongoDB, Ollama, Next.js, Redis, Recommender Systems, Prompt Design, Docker]
order: 1
featured: true
repo: https://github.com/thompgt/job-mcp-agent
cover: /images/projects/career-craft-job-fair-1965.jpg
coverCredit:
  text: 'Card photo: City of Seattle job booth at a career fair, circa 1965, by Seattle Municipal Archives, CC BY 4.0'
  url: https://commons.wikimedia.org/wiki/File:City_of_Seattle_job_booth_at_career_fair,_circa_1965.jpg
highlights:
  - 'Built the v1 data layer on **MongoDB** (Atlas or local): a populate_mongodb **MCP tool** writes every fetched posting under a **SHA-256** hash of its canonical JSON. A **unique index** on that hash and **$setOnInsert upserts** make repeated ingests idempotent, and each run reports how many postings were new and how many were already stored. **mongomock** keeps the tool working in tests and offline.'
  - 'Used **MongoDB** for more than job storage in v1: a **job queue** with an atomic counter (find_one_and_update with $inc) and a fallback chain from **MongoDB** to **Redis** to in-memory, plus **web session persistence** keyed by a unique session_id index. Each falls back cleanly when the database is unreachable.'
  - 'Moved storage to **SQLite** in v2 after finding that the jobs collection was only ever a {source_hash, payload} key-value store. Running a database server just to try the tool was a cost with nothing in return, so the v2 store is one local file, written from **anyio** worker threads, with **Pydantic v2** models at the boundary.'
  - 'Exposed the pipeline as a **FastMCP** server with **11 tools, 9 resources and 4 prompts** over **stdio** and **streamable HTTP**, so Claude Desktop, Claude Code or Cursor can drive the whole loop (parse, rank, tailor, draft). Failures are raised as ToolError so the host model never mistakes an error for a result, and a capabilities resource stops it from offering features the install cannot perform.'
  - 'Parsed resumes **entirely on the user''s machine**: **PyMuPDF** finds sections from layout and font sizes, with **python-docx** for Word files, optional **spaCy** name detection and **Tesseract OCR** for scanned PDFs. The only outbound request is the job search itself, which sends a query string and nothing from the resume.'
  - 'Ranked jobs with a hand-written **TF-IDF** cosine scorer, optionally replaced by **sentence-transformers** embeddings, with seniority and degree filters. Someone counts as early-career by years of dated work, not by how many jobs they list, and everyday words such as "excel" or "spark" count as skills only when the words around them fit. Every match lists both the skills the posting asks for that the resume has and the ones it never mentions, so the score comes with a reason.'
  - 'Built **resume tailoring** that cannot invent experience. It extracts weighted **key terms** from a posting, reorders bullets, projects and skills around them, and trims to fit a page. Every change is a decision to accept or reject, and skills the resume does not show are reported as gaps, never added.'
  - 'Treated the language model as untrusted when it rewords a bullet: **checks in code** refuse any rewrite that adds a figure, skill, name or bigger role, including when a posting contains planted instructions. New words are listed for the user to review. Results export to **Markdown, HTML and Word**.'
  - 'Drafted cover letters with a local **Ollama** model, or, when none is available, returned a **grounded brief** (themes, evidence, company hooks, paragraph plan) for the host model to write from. Both start from the resume and the posting, but unlike reworded bullets, finished letters are not checked in code, so they need a read before sending. Backed by **pytest** on Linux, macOS and Windows and **mypy --strict**.'
stack:
  - { name: Python 3.10–3.13, color: '#3776AB', logo: python }
  - { name: FastMCP, color: '#0F172A' }
  - { name: Pydantic, color: '#E92063', logo: pydantic }
  - { name: FastAPI, color: '#009688', logo: fastapi }
  - { name: MongoDB (v1), color: '#47A248', logo: mongodb }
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
  - { layer: Protocol, tools: 'FastMCP 2.x MCP server (11 tools, 9 resources, 4 prompts) over stdio and streamable HTTP, MCP registry manifest' }
  - { layer: Resume parsing, tools: 'PyMuPDF layout and font-size section detection, pypdf, python-docx, optional spaCy name detection and Tesseract OCR for scanned PDFs' }
  - { layer: Job data, tools: 'Jobicy remote-jobs API through httpx, with retries and a query cache' }
  - { layer: Matching, tools: 'Hand-written TF-IDF cosine scorer, optional sentence-transformers (all-MiniLM-L6-v2) embeddings, seniority filter based on years worked, degree filter' }
  - { layer: Resume tailoring, tools: 'Key-term extraction, evidence-based ranking and trimming, rewrites checked in code, export to Markdown, HTML and Word (python-docx)' }
  - { layer: Cover letters, tools: 'Local Ollama model, or a grounded brief for the host AI to write from' }
  - { layer: Storage (v1), tools: 'MongoDB (Atlas or local) through pymongo: SHA-256 deduplicated job collection with unique indexes and upserts, job queue with atomic counters, web sessions, mongomock for tests' }
  - { layer: Storage (v2), tools: 'SQLite on anyio worker threads, Pydantic v2 models, pydantic-settings configuration' }
  - { layer: Serving, tools: 'FastAPI REST API on uvicorn, Next.js 16 / React 19 / Tailwind 4 web app with types generated from the OpenAPI spec' }
  - { layer: Quality, tools: 'pytest on Linux, macOS and Windows, ruff, mypy --strict, structlog' }
  - { layer: Delivery, tools: 'uv and uv.lock, Docker and docker compose, GitHub Actions' }
---

Career Craft is an MCP agent that allows a user to upload or paste a resume, parses metadata (skills, roles, experience), and recommends suitable job openings. It started as a team final project for an AI course, where I did most of the development, and I have since carried it forward.

**How it works:** parse a resume → match jobs → extract the job's key terms → put the most relevant experience first → update the skills list → review every change → export.

## Before and after

A made-up resume, fitted to a posting that requires Postgres, Python, Docker and Terraform:

| | Before | After |
| --- | --- | --- |
| **First bullet** | Answered questions from the sales team every week. | Built ETL pipelines in Python that moved 2M rows per day into PostgreSQL. |
| **Tools** | Excel, Git, PostgreSQL | Docker, Postgres, Excel, Git |
| **Languages** | Java, Python, SQL | Python, Java, SQL |

- **Docker** was added because another bullet shows it, and only after the user agreed.
- **Terraform** was reported as a gap. Nothing in the resume shows it, so it cannot be added.
- The rewrite "Led 5 engineers building ETL pipelines in Python and Terraform" was refused for adding a figure, a skill and a leadership role.
