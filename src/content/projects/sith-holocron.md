---
title: Sith Holocron
summary: A retrieval-augmented chat app that answers Star Wars questions in the voice of Darth Vader, Emperor Palpatine or a Sith Lord, grounded in a linked lore knowledge base and measured with a retrieval eval suite.
tags: [LangChain, Neo4j, RAG (FAISS), AI Agents, FastAPI, LLM Evals, TypeScript, Prometheus, Prompt Design]
order: 6
repo: https://github.com/thompgt/Sith_Holocron
cover: /images/projects/sith-holocron-emperor-vader.jpg
coverCredit:
  text: 'Card photo: the Emperor, Royal Guards and Darth Vader in the 501st Legion room at Star Wars Celebration V, by The Conmunity – Pop Culture Geek, CC BY 2.0'
  url: https://commons.wikimedia.org/wiki/File:Star_Wars_Celebration_V_-_501st_room_-_the_Emperor,_Royal_Guards,_and_Darth_Vader_(4940990136).jpg
highlights:
  - 'Designed **grounded-and-in-voice RAG**: facts and voice are retrieved separately from one index. Wookieepedia lore grounds each claim, and real screenplay lines spoken by the selected character serve as style examples, labelled apart in the prompt. A hybrid **FAISS** + **BM25** retriever fuses dense and keyword rankings with **reciprocal rank fusion** and runs a separate search scoped to the persona''s own lines.'
  - 'Built an **LLM evaluation** harness that scores retrieval with no model in the loop: **recall@k**, **hit rate**, **MRR** and the rank of the first correct document, over frozen cases broken out by corpus. On the first 10 cases, hit rate went from 0.70 (dense only) to 0.80 (with BM25 fusion) to 0.90 (with persona-scoped search). The suite now has 18 cases, including harder ones whose answer sits a link or two away from the question, and scores 0.67 at the app''s default settings. A small **PersonaAuditor** helper runs the full cycle and flags obvious problems, such as a reply that never names its character.'
  - 'Added **conversation memory** that costs no extra model call: after "Who is Darth Maul?", the question "and who trained him?" works. Fixed rules put the name back before the lore search and the graph lookup, the app shows how it understood the question, and when two names fit it does not pick one. The server stores nothing, because the browser sends the recent turns with each question.'
  - 'Turned the lore into a **knowledge graph**: 47 Wookieepedia articles, pulled through the **MediaWiki API** into linked Markdown notes, can be loaded into an optional **Neo4j** database with 134 typed relations (training, events, species, affiliation). With it switched on, questions such as "which of Yoda''s apprentices fought in the Clone Wars?" fill in fixed, read-only **Cypher** queries, so the model never writes its own, and the links behind each answer appear under the reply. On a 62-question development set, complete answers rose from 18% with search alone to 98%; on 30 new questions written by someone else, it answered 17 well and left most of the rest to ordinary search. An interactive lore map draws the same graph in the browser.'
  - 'Served a production-shaped **LLM** endpoint with **Groq** (gpt-oss-120b) streamed over **Server-Sent Events** from **FastAPI**, with layered guardrails for a public demo: per-IP minute and daily limits, global minute and daily budgets, and expiring concurrency leases, each returning **429** with a Retry-After header, plus capped input length and output tokens and in-character error messages.'
  - 'Instrumented what HTTP metrics cannot see on a streaming endpoint: **Prometheus** counters recorded inside the SSE generator, time-to-first-token at the endpoint and at the model, and the lore-to-dialogue ratio of every context, all on a provisioned **Grafana** dashboard. **pytest** and **ruff** run in **GitHub Actions**.'
screenshots:
  - src: /images/projects/sith-holocron-personas.png
    alt: The Holocron chat interface with Darth Vader, Emperor Palpatine and Sith Lord personas in a red-on-black sidebar and a glowing holocron awaiting a question
    caption: Choose who to commune with. Each persona has its own prompt, aliases and screenplay lines to draw its voice from.
  - src: /images/projects/sith-holocron-vader-chat.png
    alt: Darth Vader answering what happened to him on Mustafar, followed by an in-character rate-limit warning for the next question
    caption: Vader answers from the lore. The next question hits the per-minute limit and gets an in-character 429 instead of a model call.
stack:
  - { name: Python, color: '#3776AB', logo: python }
  - { name: FastAPI, color: '#009688', logo: fastapi }
  - { name: LangChain, color: '#1C3C3C', logo: langchain }
  - { name: Groq, color: '#F55036' }
  - { name: FAISS, color: '#0467DF' }
  - { name: Sentence-Transformers, color: '#FFD21E', logo: huggingface, dark: true }
  - { name: Pydantic, color: '#E92063', logo: pydantic }
  - { name: Neo4j, color: '#4581C3', logo: neo4j }
  - { name: React 19, color: '#20232A', logo: react }
  - { name: TypeScript, color: '#3178C6', logo: typescript }
  - { name: Vite, color: '#646CFF', logo: vite }
  - { name: Tailwind CSS, color: '#06B6D4', logo: tailwindcss }
  - { name: Prometheus, color: '#E6522C', logo: prometheus }
  - { name: Grafana, color: '#F46800', logo: grafana }
  - { name: Docker, color: '#2496ED', logo: docker }
  - { name: pytest, color: '#0A9EDC', logo: pytest }
stackLayers:
  - { layer: Knowledge base, tools: 'Markdown vault with YAML frontmatter and wikilinks, scraped from the Wookieepedia MediaWiki API with BeautifulSoup, validated in pytest, and loaded into an optional Neo4j graph queried in Cypher' }
  - { layer: Ingestion, tools: 'LangChain text splitters over vault notes and screenplay dialogue, one Document schema with type, title and speaker metadata' }
  - { layer: Retrieval, tools: 'Sentence-Transformers all-MiniLM-L6-v2 embeddings in FAISS, in-memory BM25, reciprocal rank fusion, persona-scoped search, lore and dialogue rebalancing' }
  - { layer: Conversation, tools: 'Rule-based follow-up resolution over the names in the vault, recent turns sent by the client, no stored sessions' }
  - { layer: Generation, tools: 'Groq gpt-oss-120b through langchain-groq, persona system prompts with separate lore and voice context' }
  - { layer: Evaluation, tools: 'Retrieval eval suite (recall@k, hit rate, MRR, first-correct rank) with per-corpus breakdowns and optional score floors, a PersonaAuditor helper with simple text checks' }
  - { layer: Serving, tools: 'FastAPI with SSE streaming, layered rate limits and concurrency leases, 429 with Retry-After, SHA-256 verified index loading' }
  - { layer: Frontend, tools: 'React 19, TypeScript, Vite, Tailwind CSS v4, Framer Motion, streamed SSE reader' }
  - { layer: Observability, tools: 'Prometheus metrics inside the stream, Grafana dashboard provisioned with Docker Compose' }
  - { layer: Quality, tools: 'pytest and ruff in GitHub Actions; TypeScript and ESLint checks run locally' }
---

Persona chatbots usually fail one of two ways: a prompt alone ("you are Darth Vader") sounds right but invents facts, and plain RAG gets the facts right but flattens the voice into a neutral assistant. Sith Holocron treats facts and voice as two separate retrieval problems over one index. Lore from a linked knowledge base grounds what each Sith Lord says, and their own screenplay lines shape how they say it. The answer streams back in character. Follow-up questions work too, without a second model call. A retrieval eval suite measures changes to the search, and layered rate limits and streaming-aware metrics keep a public LLM demo cheap and observable.
