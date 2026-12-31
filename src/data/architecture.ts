/**
 * Architecture diagrams for the project pages, keyed by project id (the Markdown file name).
 * Nodes sit on a grid: `col` 0-3 (fractions allowed) and `row` from 0. ArchitectureDiagram.astro draws them.
 */
export type NodeKind = 'service' | 'store' | 'model' | 'external' | 'decision';

export interface DiagramNode {
  col: number;
  row: number;
  kind: NodeKind;
  title: string;
  sub: string;
  dashed?: boolean;
}

export interface DiagramEdge {
  from: string;
  to: string;
  label?: string;
  dashed?: boolean;
  /** Arrowheads at both ends. */
  both?: boolean;
  /** Hand-routed SVG path, for links the automatic routing would draw through a box. */
  path?: string;
  /** Label position; needed with `path`, otherwise worked out from the route. */
  labelAt?: [number, number];
}

export interface DiagramGroup {
  title: string;
  /** First column, first row, last column, last row. */
  area: [number, number, number, number];
  strong?: boolean;
  /** Right edge of the title, when the default top-right corner is crossed by a line. */
  titleX?: number;
}

export interface Diagram {
  /** Plain-language version of the diagram for screen readers. */
  summary: string;
  groups: DiagramGroup[];
  nodes: Record<string, DiagramNode>;
  edges: DiagramEdge[];
}

const n = (col: number, row: number, kind: NodeKind, title: string, sub: string, dashed = false): DiagramNode => ({
  col, row, kind, title, sub, dashed,
});
const e = (from: string, to: string, rest: Omit<DiagramEdge, 'from' | 'to'> = {}): DiagramEdge => ({ from, to, ...rest });

export const architecture: Record<string, Diagram> = {
  'career-craft': {
    summary:
      'An AI assistant reaches the MCP server over JSON-RPC, and the Next.js web app reaches the FastAPI REST API over HTTP. Both share one service layer, which reads and writes SQLite and calls the resume parser, job search, match engine, resume tailor and letter writer. The resume tailor fits a resume to one job and checks every rewrite before the user reviews it. Job search calls the Jobicy API; in version 1 it also saved jobs to MongoDB with SHA-256 deduplication. The match engine can use an optional embeddings model. If Ollama is available, the letter writer drafts a cover letter with it; if not, it returns a grounded brief for the assistant to write from.',
    groups: [{ title: 'CareerCraft (runs locally)', area: [0, 1, 3, 3] }],
    nodes: {
      assistant: n(1, 0, 'external', 'AI assistant', 'Claude, Cursor'),
      web: n(2, 0, 'service', 'Web app', 'Next.js'),
      mcp: n(1, 1, 'service', 'MCP server', 'FastMCP, 11 tools'),
      api: n(2, 1, 'service', 'REST API', 'FastAPI'),
      core: n(1.5, 2, 'service', 'Service layer', 'Shared by both'),
      sqlite: n(3, 2, 'store', 'SQLite', 'Jobs, resumes, letters'),
      tailor: n(0, 2, 'service', 'Resume tailor', 'Checked edits'),
      resume: n(0, 3, 'service', 'Resume parser', 'PyMuPDF, python-docx'),
      jobs: n(1, 3, 'service', 'Job search', 'httpx, cached'),
      match: n(2, 3, 'service', 'Match engine', 'TF-IDF, skill gaps'),
      letters: n(3, 3, 'service', 'Letter writer', 'Matched evidence'),
      mongo: n(0, 4, 'store', 'MongoDB', 'Job persistence (v1)', true),
      jobicy: n(1, 4, 'external', 'Jobicy API', 'Remote jobs'),
      embeddings: n(2, 4, 'model', 'Embeddings', 'Optional model', true),
      hasOllama: n(3, 4, 'decision', 'Ollama', 'available?'),
      brief: n(2, 5, 'service', 'Grounded brief', 'Assistant writes it'),
      letter: n(3, 5, 'model', 'Cover letter', 'Local Ollama model'),
    },
    edges: [
      e('assistant', 'mcp', { label: 'JSON-RPC', labelAt: [285, 99] }),
      e('web', 'api', { label: 'HTTP', labelAt: [475, 99] }),
      e('mcp', 'core'),
      e('api', 'core'),
      e('core', 'sqlite', { both: true }),
      e('core', 'tailor'),
      e('core', 'resume'),
      e('core', 'jobs'),
      e('core', 'match'),
      e('core', 'letters'),
      e('jobs', 'mongo', { label: 'SHA-256 dedupe', dashed: true, path: 'M240 401V436H95V454', labelAt: [168, 440] }),
      e('jobs', 'jobicy'),
      e('match', 'embeddings', { label: 'optional', dashed: true }),
      e('letters', 'hasOllama'),
      e('hasOllama', 'letter', { label: 'yes' }),
      e('hasOllama', 'brief', { label: 'no' }),
    ],
  },

  'f1-points-calculator': {
    summary:
      'Ergast data for 1950 to 2024 and the Jolpica API for 2025 onward load into a versioned DuckDB and Parquet data lake with raw, staging and marts layers, and an optional copy in BigQuery. A FastAPI container on Google Cloud Run reads it: staging feeds the points engine and marts feed head-to-head comparisons. The API routes serve the web pages, PDF reports, race assistant and MCP server. The race assistant calls the MCP tools, and outside AI clients can call them too. PDF reports use season context from Wikipedia stored in ChromaDB. Reports and the assistant share an LLM gateway that calls Vertex AI or a local Ollama model.',
    groups: [
      { title: 'Versioned data lake (DuckDB and Parquet)', area: [0, 1, 2, 1] },
      { title: 'Google Cloud Run: FastAPI container', area: [0, 2, 3, 5], strong: true },
    ],
    nodes: {
      ergast: n(0, 0, 'external', 'Ergast data', '1950–2024'),
      jolpica: n(1, 0, 'external', 'Jolpica API', '2025 onward'),
      raw: n(0, 1, 'store', 'Raw', 'Bronze'),
      staging: n(1, 1, 'store', 'Staging', 'Silver'),
      marts: n(2, 1, 'store', 'Marts', 'Gold'),
      bigquery: n(3, 1, 'store', 'BigQuery', 'Optional copy', true),
      points: n(1, 2, 'service', 'Points engine', 'pandas, countback'),
      h2h: n(2, 2, 'service', 'Head-to-head', 'Driver sessions'),
      api: n(1.5, 3, 'service', 'API routes', 'FastAPI, Pydantic'),
      pages: n(0, 4, 'service', 'Web pages', 'Jinja2, Plotly.js'),
      reports: n(1, 4, 'service', 'PDF reports', 'ReportLab'),
      chat: n(2, 4, 'service', 'Race assistant', 'Tool-calling chat'),
      mcp: n(3, 4, 'service', 'MCP server', 'FastMCP over SSE'),
      chroma: n(0, 5, 'store', 'ChromaDB', 'Season context'),
      gateway: n(2, 5, 'service', 'LLM gateway', 'Retries, fallback'),
      wikipedia: n(0, 6, 'external', 'Wikipedia', 'Season articles'),
      ollama: n(1, 6, 'model', 'Ollama', 'Local Llama 3.1'),
      vertex: n(2, 6, 'model', 'Vertex AI', 'Gemini 2.0 Flash'),
      clients: n(3, 6, 'external', 'AI clients', 'Claude, Cursor'),
    },
    edges: [
      e('ergast', 'raw'),
      e('jolpica', 'raw'),
      e('raw', 'staging'),
      e('staging', 'marts'),
      e('marts', 'bigquery', { dashed: true }),
      e('staging', 'points'),
      e('marts', 'h2h'),
      e('points', 'api'),
      e('h2h', 'api'),
      e('api', 'pages'),
      e('api', 'reports'),
      e('api', 'chat'),
      e('api', 'mcp'),
      e('chat', 'mcp'),
      e('wikipedia', 'chroma'),
      e('chroma', 'reports', { path: 'M170 590H260V510' }),
      e('reports', 'gateway', { path: 'M330 509V544H445V562' }),
      e('chat', 'gateway'),
      e('gateway', 'vertex'),
      e('gateway', 'ollama'),
      e('clients', 'mcp', { label: 'tool calls' }),
    ],
  },

  'nba-scout-pro': {
    summary:
      'A local pipeline pulls data from the NBA stats API into bronze Parquet files, cleans and validates it with Pandera, and writes silver Iceberg tables. dbt models on DuckDB and the player models (K-Means, a PyTorch autoencoder and adjusted plus-minus) build the gold tables, and MLflow records the model runs. Gold is published to Neon Postgres. The Next.js dashboard reads it with SQL and sends two player profiles to Google Gemini for a scouting report.',
    groups: [{ title: 'Local pipeline', area: [1, 0, 3, 2] }],
    nodes: {
      source: n(0, 0, 'external', 'NBA stats API', 'nba_api'),
      bronze: n(1, 0, 'store', 'Bronze', 'Raw Parquet'),
      clean: n(2, 0, 'service', 'Clean, validate', 'Pandera'),
      silver: n(3, 0, 'store', 'Silver', 'Iceberg tables'),
      mlflow: n(1, 1, 'store', 'MLflow', 'Runs and models', true),
      models: n(2, 1, 'model', 'Player models', 'K-Means, PyTorch, APM'),
      dbt: n(3, 1, 'service', 'dbt models', 'DuckDB, tested'),
      gold: n(2.5, 2, 'store', 'Gold', 'Iceberg tables'),
      neon: n(2.5, 3, 'store', 'Neon Postgres', 'Gold schema'),
      user: n(0, 3, 'external', 'User', 'Browser'),
      dashboard: n(1, 3, 'service', 'Dashboard', 'Next.js, cached'),
      gemini: n(1, 4, 'model', 'Scouting report', 'Google Gemini'),
    },
    edges: [
      e('source', 'bronze'),
      e('bronze', 'clean'),
      e('clean', 'silver'),
      e('silver', 'dbt'),
      e('silver', 'models'),
      e('dbt', 'models'),
      e('models', 'mlflow', { dashed: true }),
      e('models', 'gold'),
      e('dbt', 'gold'),
      e('gold', 'neon', { label: 'publish' }),
      e('neon', 'dashboard', { label: 'SQL' }),
      e('user', 'dashboard'),
      e('dashboard', 'gemini', { label: 'two profiles' }),
    ],
  },

  'sith-holocron': {
    summary:
      'Offline, Wookieepedia articles become linked Markdown notes in a lore vault, and their links can be loaded into Neo4j. The notes and screenplay lines are chunked, embedded and stored in a FAISS and BM25 search index. When someone asks a question, the React chat UI calls the FastAPI chat API, which checks rate limits. Over the limit, it returns a 429 reply. Within the limit, a hybrid retriever searches for facts, the character’s voice and linked notes, using Neo4j for questions about how characters relate. The prompt builder keeps facts apart from voice, and the Groq LLM streams the answer back to the chat UI over server-sent events.',
    groups: [
      { title: 'Index build (offline)', area: [0, 0, 3, 1] },
      { title: 'Answering a question', area: [0, 2, 3, 4], titleX: 385 },
    ],
    nodes: {
      wookieepedia: n(0, 0, 'external', 'Wookieepedia', 'MediaWiki API'),
      vault: n(1, 0, 'store', 'Lore vault', 'Linked notes'),
      embed: n(2, 0, 'service', 'Chunk and embed', 'MiniLM model'),
      index: n(3, 0, 'store', 'Search index', 'FAISS, BM25'),
      scripts: n(2, 1, 'external', 'Screenplays', 'Lines by speaker'),
      graph: n(2, 2, 'store', 'Neo4j graph', 'Who trained whom', true),
      ui: n(0, 2, 'service', 'Chat UI', 'React'),
      api: n(1, 2, 'service', 'Chat API', 'FastAPI'),
      limited: n(0, 3, 'service', '429 reply', 'Retry-After'),
      limits: n(1, 3, 'decision', 'Within', 'limits?'),
      retriever: n(2, 3, 'service', 'Hybrid retriever', 'Facts, voice, links'),
      prompt: n(2, 4, 'service', 'Prompt builder', 'Facts apart from voice'),
      groq: n(3, 4, 'model', 'Groq LLM', 'gpt-oss-120b'),
    },
    edges: [
      e('wookieepedia', 'vault'),
      e('vault', 'embed'),
      e('embed', 'index'),
      e('scripts', 'embed'),
      e('ui', 'api'),
      e('api', 'limits'),
      e('limits', 'limited', { label: 'no' }),
      e('limits', 'retriever', { label: 'yes' }),
      e('limited', 'ui'),
      e('index', 'retriever', { path: 'M665 77V374H551' }),
      e('vault', 'graph', { label: 'note links', dashed: true, path: 'M285 77V206H475V238', labelAt: [285, 162] }),
      e('graph', 'retriever', { dashed: true }),
      e('retriever', 'prompt'),
      e('prompt', 'groq'),
      e('groq', 'ui', { label: 'streamed answer (SSE)', path: 'M665 509V535H-3V266H19', labelAt: [380, 539] }),
    ],
  },

  'movie-lakehouse': {
    summary:
      'IMDb datasets, MovieLens and the Stanford review corpus are ingested with Polars, trimmed to one shared set of 10,000 films and landed as text in raw Parquet, with each landing recorded in an ingest manifest. dbt on DuckDB builds typed silver tables and gold marts, which load into five in-memory Atoti cubes explored in the Atoti web app. Separately, the same review corpus becomes a CSV that trains a TF-IDF model. The saved model is served by a FastAPI API to a React review analyser.',
    groups: [
      { title: 'Movie lakehouse (movies CLI)', area: [0, 1, 2, 4] },
      { title: 'Review analyser', area: [3, 1, 3, 5] },
    ],
    nodes: {
      imdb: n(0, 0, 'external', 'IMDb datasets', 'Dumps, dated ratings'),
      movielens: n(1, 0, 'external', 'MovieLens', 'Ratings, film links'),
      reviews: n(2, 0, 'external', 'Review corpus', 'Stanford aclImdb'),
      manifest: n(0, 1, 'store', 'Ingest manifest', 'Hash, rows, duration', true),
      ingest: n(1, 1, 'service', 'Ingest and trim', 'Polars, 10,000 films'),
      raw: n(0, 2, 'store', 'Raw', 'Parquet, all text'),
      silver: n(1, 2, 'store', 'Silver', 'DuckDB, typed'),
      gold: n(2, 2, 'store', 'Gold', 'DuckDB star schema'),
      cubes: n(1.5, 3, 'service', 'Atoti cubes', 'Five, in memory'),
      atoti: n(1.5, 4, 'service', 'Atoti web app', 'Slices, what-ifs'),
      csv: n(3, 1, 'store', 'Reviews CSV', 'Labelled reviews'),
      train: n(3, 2, 'model', 'Train and select', 'TF-IDF, grid search'),
      saved: n(3, 3, 'store', 'Saved model', 'joblib'),
      api: n(3, 4, 'service', 'Sentiment API', 'FastAPI'),
      web: n(3, 5, 'service', 'Web app', 'React, word weights'),
    },
    edges: [
      e('imdb', 'ingest'),
      e('movielens', 'ingest'),
      e('reviews', 'ingest'),
      e('reviews', 'csv', { path: 'M551 50H622V134' }),
      e('ingest', 'manifest', { dashed: true }),
      e('ingest', 'raw'),
      e('raw', 'silver', { label: 'dbt' }),
      e('silver', 'gold', { label: 'dbt' }),
      e('silver', 'cubes'),
      e('gold', 'cubes'),
      e('cubes', 'atoti'),
      e('csv', 'train'),
      e('train', 'saved'),
      e('saved', 'api'),
      e('api', 'web', { both: true }),
    ],
  },

  'tokyo-rail-congestion': {
    summary:
      'A poller fetches ODPT live status and train positions every minute. Dagster batch jobs fetch ODPT stations and timetables, MLIT rail geometry and congestion-survey PDFs, and Open-Meteo weather. Both write to an append-only bronze layer in PostgreSQL with PostGIS, and dbt builds silver and gold. Finished days of train history are archived from silver to Delta Lake, which trains a LightGBM delay model. If it beats the baseline, the ten-minute forecast uses it; if not, it assumes the delay stays the same. Forecasts are written to gold. Grafana dashboards and a read-only FastAPI service read gold, and an MCP server lets AI assistants query the API.',
    groups: [{ title: 'PostgreSQL and PostGIS', area: [0, 2, 2, 2] }],
    nodes: {
      live: n(0, 0, 'external', 'ODPT live feeds', 'Status, positions'),
      reference: n(1, 0, 'external', 'ODPT reference', 'Stations, timetables'),
      mlit: n(2, 0, 'external', 'MLIT files', 'Rail map, survey PDFs'),
      weather: n(3, 0, 'external', 'Open-Meteo', 'Hourly weather'),
      poller: n(0, 1, 'service', 'Live poller', 'Every minute'),
      batch: n(2, 1, 'service', 'Batch jobs', 'Dagster, k3s optional'),
      bronze: n(0, 2, 'store', 'Bronze', 'Append-only, hashed'),
      silver: n(1, 2, 'store', 'Silver', 'Dimensions, facts'),
      gold: n(2, 2, 'store', 'Gold', 'Dashboard tables'),
      grafana: n(3, 2, 'service', 'Dashboards', 'Grafana'),
      delta: n(1, 3, 'store', 'Delta Lake', 'Finished days'),
      forecast: n(2, 3, 'service', 'Delay forecast', 'Ten minutes ahead'),
      api: n(3, 3, 'service', 'Read-only API', 'FastAPI'),
      train: n(1, 4, 'model', 'Train model', 'LightGBM'),
      beats: n(2, 4, 'decision', 'Beats the', 'baseline?'),
      mcp: n(3, 4, 'service', 'MCP server', 'Read-only tools'),
      baseline: n(2, 5, 'service', 'Baseline', 'Delay stays the same'),
      assistants: n(3, 5, 'external', 'AI assistants', 'MCP clients'),
    },
    edges: [
      e('live', 'poller'),
      e('reference', 'batch'),
      e('mlit', 'batch'),
      e('weather', 'batch'),
      e('poller', 'bronze'),
      e('batch', 'bronze'),
      e('bronze', 'silver', { label: 'dbt' }),
      e('silver', 'gold', { label: 'dbt' }),
      e('silver', 'delta', { label: 'daily' }),
      e('silver', 'forecast', { label: 'live trains', path: 'M325 293V320H440V346', labelAt: [383, 324] }),
      e('delta', 'train'),
      e('train', 'beats'),
      e('beats', 'forecast', { label: 'yes' }),
      e('beats', 'baseline', { label: 'no' }),
      e('baseline', 'forecast', { path: 'M551 590H564V374H552' }),
      e('forecast', 'gold'),
      e('gold', 'grafana'),
      e('gold', 'api', { path: 'M551 276H577V374H589' }),
      e('api', 'mcp'),
      e('assistants', 'mcp', { label: 'questions' }),
    ],
  },

  'football-transfer-audit': {
    summary:
      'Top-250 transfer fees and FIFA player ratings are joined by a tiered name match, and the join itself is audited for regional bias. Features use only data from before each move. Transfers from 2015 to 2017 train a Random Forest, which predicts the held-out 2018 season. Its errors go to the fairness audit: explanations, regional gaps with bootstrap intervals and a verdict, and fairness techniques scored with and without. Everything is written to results files, which CI checks against a fresh run and a Dash explorer displays. The explorer also uses the model for per-transfer predictions with intervals.',
    groups: [
      { title: 'Fee model', area: [0, 3, 1, 4] },
      { title: 'Fairness audit', area: [2, 3, 2, 5] },
    ],
    nodes: {
      fees: n(0, 0, 'external', 'Transfer fees', 'Top 250 a season'),
      fifa: n(1, 0, 'external', 'FIFA ratings', 'Edition before the move'),
      join: n(0.5, 1, 'service', 'Tiered name join', 'Name, club, season'),
      bias: n(2, 1, 'service', 'Join bias', 'Lost, ambiguous rows'),
      features: n(0.5, 2, 'service', 'Features', 'Pre-move data only'),
      training: n(0, 3, 'store', 'Training set', '2015–17'),
      holdout: n(1, 3, 'store', 'Holdout set', '2018'),
      forest: n(0, 4, 'model', 'Random Forest', 'scikit-learn'),
      predict: n(1, 4, 'service', 'Predict 2018', 'Error per transfer'),
      explain: n(2, 3, 'service', 'Explanations', 'SHAP, ALE curves'),
      gaps: n(2, 4, 'service', 'Regional gaps', 'Bootstrap, verdict'),
      techniques: n(2, 5, 'service', 'Fairness techniques', 'With and without'),
      ci: n(3, 3, 'service', 'CI check', 'Fails if figures drift'),
      results: n(3, 4, 'store', 'Results', 'JSON and CSV'),
      explorer: n(3, 5, 'service', 'Explorer', 'Dash, Mantine'),
    },
    edges: [
      e('fees', 'join'),
      e('fifa', 'join'),
      e('join', 'bias'),
      e('join', 'features'),
      e('features', 'training'),
      e('features', 'holdout'),
      e('training', 'forest'),
      e('holdout', 'predict'),
      e('forest', 'predict'),
      e('predict', 'gaps'),
      e('predict', 'explain', { path: 'M361 482H380V374H399' }),
      e('predict', 'techniques', { path: 'M361 482H380V590H399' }),
      e('gaps', 'results'),
      e('explain', 'results', { path: 'M551 374H570V482H589' }),
      e('techniques', 'results', { path: 'M551 590H570V482H589' }),
      e('bias', 'results', { path: 'M551 158H570V482H589' }),
      e('results', 'ci'),
      e('results', 'explorer'),
      e('forest', 'explorer', { label: 'predictions with intervals', path: 'M95 509V637H665V618', labelAt: [285, 641] }),
    ],
  },

  'apex-list': {
    summary:
      'For NFL season totals, nflverse files are kept as raw Parquet and checked. A bad file is refused and the table is left unchanged; a good one replaces that season in an Iceberg table, DuckDB totals the seasons and the totals are published to PostgreSQL for linked athletes. For athlete profiles, a FastMCP builder collects stats from sports APIs and web search snippets, and Google Gemini writes only the bio. A bio whose numbers and honours are all in the stats is saved to PostgreSQL; otherwise a plain template is used. Stats and awards always come from code. The React app calls a FastAPI service that reads and writes PostgreSQL and caches rankings in Redis.',
    groups: [
      { title: 'NFL pipeline (run by hand)', area: [1, 0, 3, 1], titleX: 742 },
      { title: 'Athlete profiles', area: [1, 2, 2, 3] },
      { title: 'Web app', area: [1, 5, 3, 5] },
    ],
    nodes: {
      nflverse: n(0, 0, 'external', 'nflverse', 'Game-by-game stats'),
      raw: n(1, 0, 'store', 'Raw files', 'Parquet, kept as is'),
      checks: n(2, 0, 'decision', 'Passes', 'checks?'),
      iceberg: n(3, 0, 'store', 'Iceberg table', 'One row per game'),
      refused: n(2, 1, 'service', 'Load refused', 'Table unchanged'),
      totals: n(3, 1, 'service', 'Season totals', 'DuckDB'),
      stats: n(0, 2, 'external', 'Stats APIs', 'NBA, F1, NFL, MLB'),
      web: n(0, 3, 'external', 'Web search', 'Snippets, untrusted'),
      builder: n(1, 2, 'service', 'Profile builder', 'FastMCP tools'),
      gemini: n(2, 2, 'model', 'Write the bio', 'Google Gemini'),
      template: n(1, 3, 'service', 'Template bio', 'Plain fallback'),
      grounded: n(2, 3, 'decision', 'Claims', 'in stats?'),
      postgres: n(2, 4, 'store', 'PostgreSQL', 'Athletes, reviews'),
      fan: n(0, 5, 'external', 'Fan', 'Browser'),
      app: n(1, 5, 'service', 'Web app', 'React'),
      api: n(2, 5, 'service', 'API', 'FastAPI'),
      redis: n(3, 5, 'store', 'Redis', 'Rankings cache'),
    },
    edges: [
      e('nflverse', 'raw'),
      e('raw', 'checks'),
      e('checks', 'iceberg', { label: 'yes' }),
      e('checks', 'refused', { label: 'no' }),
      e('iceberg', 'totals'),
      e('totals', 'postgres', { label: 'publish', path: 'M665 185V482H551', labelAt: [665, 334] }),
      e('stats', 'builder'),
      e('web', 'builder', { path: 'M171 374H190V276H209' }),
      e('builder', 'gemini'),
      e('gemini', 'grounded'),
      e('grounded', 'template', { label: 'no' }),
      e('grounded', 'postgres', { label: 'yes' }),
      e('template', 'postgres', { path: 'M285 401V482H399' }),
      e('postgres', 'api', { both: true }),
      e('fan', 'app'),
      e('app', 'api'),
      e('api', 'redis', { both: true }),
    ],
  },
  'stp-trading-platform': {
    summary:
      'A React web app calls an Express API, which also serves Dagster data jobs and AI agents that only draft for a person to approve. Yahoo Finance bars are stored in DuckDB. Each order goes through pre-trade risk checks, using derivatives prices and margin. A failed order is rejected with a reason; a passed one is saved to PostgreSQL together with its event. An outbox relays events to Apache Kafka or an in-process bus, which wakes simulated venues that fill at the bid or ask and a settlement step that posts to the ledger; both write back to PostgreSQL. Outside the order path, a tick writer stores fills with their quotes in a tick store: DuckDB by default, with KDB-X and q planned as an option. A cost report compares each fill with the arrival price, midpoint and VWAP. OpenTelemetry and Grafana monitor the platform.',
    groups: [
      { title: 'Straight-through processing', area: [1, 2, 3, 4] },
      { title: 'Execution cost, outside the order path', area: [1, 5, 3, 7] },
    ],
    nodes: {
      yahoo: n(0, 0, 'external', 'Yahoo Finance', 'Daily, intraday bars'),
      web: n(2, 0, 'service', 'Web app', 'React, live blotter'),
      monitoring: n(3, 0, 'service', 'Monitoring', 'OpenTelemetry, Grafana', true),
      bars: n(0, 1, 'store', 'Market bars', 'DuckDB'),
      dagster: n(1, 1, 'service', 'Daily data jobs', 'Dagster, Parquet'),
      api: n(2, 1, 'service', 'API', 'Express, zod'),
      agents: n(3, 1, 'model', 'AI agents', 'Groq, drafts only'),
      pricing: n(1, 2, 'service', 'Derivatives', 'Black-Scholes, margin'),
      risk: n(2, 2, 'decision', 'Passes', 'risk checks?'),
      rejected: n(3, 2, 'service', 'Rejected', 'Reason recorded'),
      postgres: n(2, 3, 'store', 'PostgreSQL', 'Orders, ledger, outbox'),
      venues: n(1, 4, 'service', 'Simulated venues', 'Fill at bid or ask'),
      bus: n(2, 4, 'service', 'Event bus', 'Apache Kafka'),
      settlement: n(3, 4, 'service', 'Settlement', 'T+0 or T+1, ledger'),
      writer: n(2, 5, 'service', 'Tick writer', 'Fills with quotes'),
      duck: n(1, 6, 'store', 'DuckDB ticks', 'Default'),
      choice: n(2, 6, 'decision', 'Which', 'tick store?'),
      kdb: n(3, 6, 'store', 'KDB-X', 'q as-of joins, planned', true),
      cost: n(2, 7, 'service', 'Cost report', 'Arrival, mid, VWAP'),
    },
    edges: [
      e('yahoo', 'bars'),
      e('web', 'api', { both: true }),
      e('dagster', 'api'),
      e('api', 'agents', { both: true }),
      e('api', 'monitoring', { dashed: true, path: 'M520 130V104H665V78' }),
      e('api', 'risk'),
      e('pricing', 'risk'),
      e('risk', 'rejected', { label: 'no' }),
      e('risk', 'postgres', { label: 'yes' }),
      e('postgres', 'bus', { label: 'outbox' }),
      e('bus', 'venues'),
      e('bus', 'settlement'),
      e('bars', 'venues', { label: 'synthetic quotes', path: 'M95 185V482H209', labelAt: [95, 334] }),
      e('venues', 'postgres', { label: 'fills', path: 'M285 455V374H399', labelAt: [330, 378] }),
      e('settlement', 'postgres', { label: 'postings', path: 'M665 455V374H552', labelAt: [620, 378] }),
      e('bus', 'writer', { label: 'fills' }),
      e('writer', 'choice'),
      e('choice', 'duck'),
      e('choice', 'kdb', { dashed: true }),
      e('duck', 'cost'),
      e('kdb', 'cost', { dashed: true }),
    ],
  },
  'running-app': {
    summary:
      'An Angular web app calls a Spring Boot REST API. The API starts resumable sync jobs, which check a rolling request quota before every Garmin call: with no quota left the job waits and carries on later. Garmin responses are kept as landing files, then imported into PostgreSQL with TimescaleDB, which holds activities and per-second samples. Uploaded GPX, TCX and FIT files are parsed, checked for duplicates and stored in the same tables. A Python trainer reads the activities, fits clustering, forecast, fitness and trend models and writes the results back to PostgreSQL. It logs each run and its SHAP plots to MLflow, and scores the previous models on newer data to detect decay.',
    groups: [
      { title: 'Rate-limited sync', area: [0, 1, 1, 2], titleX: 262 },
      { title: 'Machine learning', area: [1, 6, 3, 6] },
    ],
    nodes: {
      runner: n(0, 0, 'external', 'Runner', 'Browser'),
      web: n(1, 0, 'service', 'Web app', 'Angular, On Pace'),
      api: n(2, 0, 'service', 'REST API', 'Spring Boot'),
      sync: n(1, 1, 'service', 'Sync jobs', 'Resumable'),
      upload: n(3, 1, 'service', 'File uploads', 'GPX, TCX, FIT'),
      wait: n(0, 2, 'service', 'Wait', 'Until quota frees up'),
      quota: n(1, 2, 'decision', 'Request', 'quota left?'),
      garmin: n(1, 3, 'external', 'Garmin API', 'Activities, FIT files'),
      landing: n(1, 4, 'store', 'Landing files', 'Never fetched twice'),
      importer: n(1, 5, 'service', 'Import', 'JSONB, FIT decoding'),
      postgres: n(2, 5, 'store', 'PostgreSQL', 'TimescaleDB samples'),
      decay: n(1, 6, 'service', 'Decay check', 'Old models, new data'),
      trainer: n(2, 6, 'model', 'Model training', 'scikit-learn, PyTorch'),
      mlflow: n(3, 6, 'store', 'MLflow', 'Runs, SHAP plots'),
    },
    edges: [
      e('runner', 'web'),
      e('web', 'api'),
      e('api', 'sync'),
      e('api', 'upload'),
      e('api', 'postgres', { both: true, label: 'activities, stats, charts', labelAt: [475, 334] }),
      e('sync', 'quota'),
      e('quota', 'wait', { label: 'no' }),
      e('wait', 'sync', { path: 'M95 239V158H209' }),
      e('quota', 'garmin', { label: 'yes' }),
      e('garmin', 'landing'),
      e('landing', 'importer'),
      e('importer', 'postgres'),
      e('upload', 'postgres', { label: 'parsed, no duplicates', path: 'M665 185V590H552', labelAt: [665, 388] }),
      e('postgres', 'trainer', { both: true }),
      e('trainer', 'decay'),
      e('trainer', 'mlflow'),
    ],
  },
  'quantum-personnel-allocation': {
    summary:
      'A planner uses a React web app, which calls a Spring Boot REST API that keeps its data in MySQL. The API freezes one week as a scenario with a checksum, and a queue runs solvers on it, two at a time. Each run goes to a Python worker with three solvers: a greedy method, OR-Tools CP-SAT, and QAOA. For QAOA the scenario is first written as a QUBO. If it needs more than 16 qubits, the run ends as too large; if not, QAOA runs on the Qiskit Aer simulator. One independent Java scorer checks and scores the answer of every solver, and the results are saved in MySQL.',
    groups: [{ title: 'Python worker (FastAPI)', area: [0, 2, 3, 4], titleX: 152 }],
    nodes: {
      planner: n(0, 0, 'external', 'Planner', 'Browser'),
      web: n(1, 0, 'service', 'Web app', 'React, TypeScript'),
      api: n(2, 0, 'service', 'REST API', 'Spring Boot'),
      mysql: n(3, 0, 'store', 'MySQL', 'Plans, scenarios, runs'),
      snapshot: n(1, 1, 'service', 'Frozen scenario', 'SHA-256 checksum'),
      queue: n(2, 1, 'service', 'Run queue', 'Two at a time'),
      qubo: n(1, 2, 'service', 'QUBO encoder', 'Rules as penalties'),
      greedy: n(2, 2, 'service', 'Greedy', 'Simple baseline'),
      cpsat: n(3, 2, 'service', 'CP-SAT', 'OR-Tools'),
      tooLarge: n(0, 3, 'service', 'Too large', 'Says qubits needed'),
      fits: n(1, 3, 'decision', '16 qubits', 'or fewer?'),
      qaoa: n(1, 4, 'service', 'QAOA', 'Qiskit Aer simulator'),
      scorer: n(2, 5, 'service', 'Independent scorer', 'Java, same for all'),
    },
    edges: [
      e('planner', 'web'),
      e('web', 'api'),
      e('api', 'mysql', { both: true }),
      e('api', 'snapshot'),
      e('api', 'queue'),
      e('snapshot', 'queue'),
      e('queue', 'qubo'),
      e('queue', 'greedy'),
      e('queue', 'cpsat'),
      e('qubo', 'fits'),
      e('fits', 'tooLarge', { label: 'no' }),
      e('fits', 'qaoa', { label: 'yes' }),
      e('qaoa', 'scorer'),
      e('greedy', 'scorer'),
      e('cpsat', 'scorer', { path: 'M665 293V532H475V562' }),
      e('scorer', 'mysql', { label: 'scored results', path: 'M550 590H761V50H741', labelAt: [655, 594] }),
    ],
  },

  'trading-risk-dashboard': {
    summary:
      'A Java simulator writes trades and prices as CSV files; real daily prices are planned as a second source. A Spark job first checks that the input is complete. If anything is missing, the job stops and names the bad row. Otherwise it calculates daily profit, passes the positions on to work out their profit under 500 past days, and writes both as Parquet. ClickHouse loads the Parquet files and calculates value-at-risk for any slice. Still in progress: a Spring Boot risk API that reads ClickHouse, keeps limits and alerts in PostgreSQL and feeds a React dashboard.',
    groups: [
      { title: 'Spark job', area: [0, 1, 2, 2] },
      { title: 'In progress', area: [1, 5, 2, 6] },
    ],
    nodes: {
      simulator: n(0, 0, 'service', 'Simulator', 'Java, seeded'),
      files: n(1, 0, 'store', 'CSV files', 'Trades, prices'),
      prices: n(2, 0, 'external', 'Real prices', 'Free daily data', true),
      stop: n(0, 1, 'service', 'Job stops', 'Names the bad row'),
      complete: n(1, 1, 'decision', 'Input', 'complete?'),
      daily: n(1, 2, 'service', 'Daily profit', 'Price and FX moves'),
      scenarios: n(2, 2, 'service', 'Scenario profit', '500 past days'),
      parquet: n(1, 3, 'store', 'Parquet', '4.8M rows'),
      clickhouse: n(1, 4, 'store', 'ClickHouse', 'VaR for any slice'),
      api: n(1, 5, 'service', 'Risk API', 'Spring Boot', true),
      postgres: n(2, 5, 'store', 'PostgreSQL', 'Limits, alerts', true),
      dashboard: n(1, 6, 'service', 'Dashboard', 'React', true),
    },
    edges: [
      e('simulator', 'files'),
      e('prices', 'files', { dashed: true }),
      e('files', 'complete'),
      e('complete', 'stop', { label: 'no' }),
      e('complete', 'daily', { label: 'yes' }),
      e('daily', 'scenarios'),
      e('daily', 'parquet'),
      e('scenarios', 'parquet', { path: 'M475 293V374H361' }),
      e('parquet', 'clickhouse', { label: 'load' }),
      e('clickhouse', 'api', { dashed: true }),
      e('api', 'postgres', { dashed: true, both: true }),
      e('api', 'dashboard', { dashed: true }),
    ],
  },
};
