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
      'An AI assistant reaches the MCP server over JSON-RPC, and the Next.js web app reaches the FastAPI REST API over HTTP. Both share one service layer, which reads and writes SQLite and calls the resume parser, job search, match engine and letter writer. Job search calls the Jobicy API; in version 1 it also saved jobs to MongoDB with SHA-256 deduplication. The match engine can use an optional embeddings model. If Ollama is available, the letter writer drafts a cover letter with it; if not, it returns a grounded brief for the assistant to write from.',
    groups: [{ title: 'CareerCraft (runs locally)', area: [0, 1, 3, 3] }],
    nodes: {
      assistant: n(1, 0, 'external', 'AI assistant', 'Claude, Cursor'),
      web: n(2, 0, 'service', 'Web app', 'Next.js'),
      mcp: n(1, 1, 'service', 'MCP server', 'FastMCP, 7 tools'),
      api: n(2, 1, 'service', 'REST API', 'FastAPI'),
      core: n(1.5, 2, 'service', 'Service layer', 'Shared by both'),
      sqlite: n(3, 2, 'store', 'SQLite', 'Jobs, resumes, letters'),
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
      'Offline, Wookieepedia articles become linked Obsidian notes in a lore vault. The notes and screenplay lines are chunked, embedded and stored in a FAISS and BM25 search index. When someone asks a question, the React chat UI calls the FastAPI chat API, which checks rate limits. Over the limit, it returns a 429 reply. Within the limit, a hybrid retriever searches for facts, the character’s voice and linked notes, the prompt builder keeps facts apart from voice, and the Groq LLM streams the answer back to the chat UI over server-sent events.',
    groups: [
      { title: 'Index build (offline)', area: [0, 0, 3, 1] },
      { title: 'Answering a question', area: [0, 2, 3, 4], titleX: 385 },
    ],
    nodes: {
      wookieepedia: n(0, 0, 'external', 'Wookieepedia', 'MediaWiki API'),
      vault: n(1, 0, 'store', 'Lore vault', 'Obsidian notes'),
      embed: n(2, 0, 'service', 'Chunk and embed', 'MiniLM model'),
      index: n(3, 0, 'store', 'Search index', 'FAISS, BM25'),
      scripts: n(2, 1, 'external', 'Screenplays', 'Lines by speaker'),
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
      e('vault', 'retriever', { label: 'note links', dashed: true, path: 'M285 77V206H475V346', labelAt: [285, 162] }),
      e('retriever', 'prompt'),
      e('prompt', 'groq'),
      e('groq', 'ui', { label: 'streamed answer (SSE)', path: 'M665 509V535H-3V266H19', labelAt: [380, 539] }),
    ],
  },
};
