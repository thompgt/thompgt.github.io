// Tech stack shown on the home page. Each tool lists logo sources in order of
// preference; the component falls back to the next one if a logo fails to load,
// and finally to `glyph` (an inline icon from TechStack.astro) or a monogram.

const dev = (name: string, variant = 'original') =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${name}/${name}-${variant}.svg`;
const si = (slug: string) => `https://cdn.simpleicons.org/${slug}`;

export type Glyph = 'database' | 'rag' | 'microservices' | 'webhook' | 'api' | 'arrow';

export interface Tool {
  name: string;
  blurb: string;
  logos: string[];
  glyph?: Glyph;
}

export interface Stack {
  id: string;
  label: string;
  /** Tiles per row on wide screens; 4 when left out. */
  perRow?: 3;
  tools: Tool[];
}

export const techStack: Stack[] = [
  {
    id: 'languages',
    label: 'Languages',
    perRow: 3,
    tools: [
      { name: 'Python', blurb: 'My everyday language for data & ML', logos: [dev('python'), si('python')] },
      { name: 'Java', blurb: 'Enterprise services & backends', logos: [dev('java'), si('openjdk')] },
      { name: 'C++', blurb: 'Performance-critical code', logos: [dev('cplusplus'), si('cplusplus')] },
      { name: 'Bash', blurb: 'Scripting & automation', logos: [dev('bash'), si('gnubash')] },
      { name: 'SQL', blurb: 'Querying & modelling data', logos: [dev('azuresqldatabase')], glyph: 'database' },
    ],
  },
  {
    id: 'ml',
    label: 'ML / AI Engineering',
    tools: [
      { name: 'PyTorch', blurb: 'Deep learning models', logos: [dev('pytorch'), si('pytorch')] },
      { name: 'Scikit-learn', blurb: 'Classical ML pipelines', logos: [dev('scikitlearn'), si('scikitlearn')] },
      { name: 'LangChain', blurb: 'LLM application chains', logos: [si('langchain'), dev('langchain')] },
      { name: 'Claude Code', blurb: 'Agentic coding workflows', logos: [si('claude'), si('anthropic')] },
      { name: 'MLflow', blurb: 'Experiment tracking & model registry', logos: [si('mlflow')] },
      { name: 'RAG', blurb: 'Retrieval-augmented generation', logos: [], glyph: 'rag' },
      { name: 'Hugging Face Transformers', blurb: 'Pretrained transformer models', logos: [si('huggingface'), 'https://github.com/huggingface.png?size=96'] },
      { name: 'MCP', blurb: 'Model Context Protocol servers', logos: [si('modelcontextprotocol')] },
    ],
  },
  {
    id: 'data-eng',
    label: 'Data Engineering',
    tools: [
      { name: 'Apache Spark', blurb: 'Distributed data processing', logos: [dev('apachespark'), si('apachespark')] },
      { name: 'Apache Kafka', blurb: 'Event streaming', logos: [dev('apachekafka'), si('apachekafka')] },
      { name: 'Apache Parquet', blurb: 'Columnar file storage', logos: [si('apacheparquet')] },
      { name: 'Apache Iceberg', blurb: 'Open table format', logos: ['https://iceberg.apache.org/assets/images/favicon-96x96.png'] },
      { name: 'Delta Lake', blurb: 'Versioned tables on Parquet', logos: ['https://github.com/delta-io.png?size=96', 'https://delta.io/favicon-32x32.png'], glyph: 'database' },
      { name: 'Pandas', blurb: 'Dataframe wrangling', logos: [dev('pandas'), si('pandas')] },
      { name: 'dbt', blurb: 'SQL transformations & data tests', logos: ['https://github.com/dbt-labs.png?size=96'] },
      { name: 'Dagster', blurb: 'Data pipeline orchestration', logos: ['https://github.com/dagster-io.png?size=96'] },
    ],
  },
  {
    id: 'storage',
    label: 'Data Storage',
    tools: [
      { name: 'SQL Server', blurb: 'Relational warehouse', logos: [dev('microsoftsqlserver'), si('microsoftsqlserver')], glyph: 'database' },
      { name: 'DuckDB', blurb: 'In-process analytics', logos: [si('duckdb'), dev('duckdb')] },
      { name: 'Dremio', blurb: 'Lakehouse query engine', logos: ['https://www.dremio.com/apple-touch-icon.png', 'https://github.com/dremio.png?size=96'], glyph: 'database' },
      { name: 'PostgreSQL', blurb: 'Relational workhorse', logos: [dev('postgresql'), si('postgresql')] },
      { name: 'ClickHouse', blurb: 'Columnar OLAP database', logos: [dev('clickhouse'), si('clickhouse')] },
      { name: 'MongoDB', blurb: 'Document database', logos: [dev('mongodb'), si('mongodb')] },
      { name: 'Amazon S3', blurb: 'Cloud object storage', logos: [si('amazons3'), dev('amazonwebservices')] },
      { name: 'ChromaDB', blurb: 'Vector search for RAG', logos: ['https://github.com/chroma-core.png?size=96'], glyph: 'database' },
    ],
  },
  {
    id: 'swe',
    label: 'SWE',
    tools: [
      { name: 'FastAPI', blurb: 'Typed Python APIs', logos: [dev('fastapi'), si('fastapi')] },
      { name: 'Docker', blurb: 'Containerised workloads', logos: [dev('docker'), si('docker')] },
      { name: 'AWS Fargate EKS', blurb: 'Serverless Kubernetes on AWS', logos: [dev('amazonwebservices', 'original-wordmark'), 'https://github.com/aws.png?size=96'] },
      { name: 'GitLab CI/CD', blurb: 'Pipelines & releases', logos: [dev('gitlab'), si('gitlab')] },
      { name: 'Prometheus', blurb: 'Metrics & monitoring', logos: [dev('prometheus'), si('prometheus')] },
      { name: 'Git', blurb: 'Version control', logos: [dev('git'), si('git')] },
      { name: 'SQLAlchemy', blurb: 'Python ORM & SQL toolkit', logos: [dev('sqlalchemy'), si('sqlalchemy')] },
    ],
  },
];
