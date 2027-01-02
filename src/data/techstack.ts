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
  tools: Tool[];
}

export const techStack: Stack[] = [
  {
    id: 'languages',
    label: 'Languages',
    tools: [
      { name: 'Python', blurb: 'My everyday language for data & ML', logos: [dev('python'), si('python')] },
      { name: 'Java', blurb: 'Enterprise services & backends', logos: [dev('java'), si('openjdk')] },
      { name: 'C++', blurb: 'Performance-critical code', logos: [dev('cplusplus'), si('cplusplus')] },
      { name: 'Bash', blurb: 'Scripting & automation', logos: [dev('bash'), si('gnubash')] },
      { name: 'SQL', blurb: 'Querying & modelling data', logos: [dev('azuresqldatabase')], glyph: 'database' },
      { name: 'TypeScript', blurb: 'Typed web front-ends & tooling', logos: [dev('typescript'), si('typescript')] },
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
      { name: 'Apache Arrow', blurb: 'Columnar in-memory format', logos: [si('apachearrow')], glyph: 'arrow' },
      { name: 'Apache Parquet', blurb: 'Columnar file storage', logos: [si('apacheparquet')] },
      { name: 'Apache Iceberg', blurb: 'Open table format', logos: ['https://iceberg.apache.org/assets/images/favicon-96x96.png'] },
      { name: 'Delta Lake', blurb: 'Versioned tables on Parquet', logos: ['https://github.com/delta-io.png?size=96', 'https://delta.io/favicon-32x32.png'], glyph: 'database' },
      { name: 'NumPy', blurb: 'Fast numerical arrays', logos: [dev('numpy'), si('numpy')] },
      { name: 'Pandas', blurb: 'Dataframe wrangling', logos: [dev('pandas'), si('pandas')] },
      { name: 'dbt', blurb: 'SQL transformations & data tests', logos: ['https://github.com/dbt-labs.png?size=96'] },
      { name: 'Dagster', blurb: 'Data pipeline orchestration', logos: ['https://github.com/dagster-io.png?size=96'] },
      { name: 'AWS Glue', blurb: 'Serverless ETL & data catalog', logos: ['https://github.com/aws.png?size=96'], glyph: 'arrow' },
      { name: 'Polars', blurb: 'Fast, multi-threaded dataframes', logos: [si('polars'), 'https://github.com/pola-rs.png?size=96'] },
    ],
  },
  {
    id: 'storage',
    label: 'Data Storage',
    tools: [
      { name: 'Neo4j', blurb: 'Graph database', logos: [dev('neo4j'), si('neo4j')], glyph: 'database' },
      { name: 'SQL Server', blurb: 'Relational warehouse', logos: [dev('microsoftsqlserver'), si('microsoftsqlserver')], glyph: 'database' },
      { name: 'DuckDB', blurb: 'In-process analytics', logos: [si('duckdb'), dev('duckdb')] },
      { name: 'Dremio', blurb: 'Lakehouse query engine', logos: ['https://www.dremio.com/apple-touch-icon.png', 'https://github.com/dremio.png?size=96'], glyph: 'database' },
      { name: 'PostgreSQL', blurb: 'Relational workhorse', logos: [dev('postgresql'), si('postgresql')] },
      { name: 'ClickHouse', blurb: 'Columnar OLAP database', logos: [dev('clickhouse'), si('clickhouse')] },
      { name: 'MongoDB', blurb: 'Document database', logos: [dev('mongodb'), si('mongodb')] },
      { name: 'Atoti', blurb: 'In-memory OLAP cubes', logos: ['https://github.com/atoti.png?size=96'], glyph: 'database' },
      { name: 'Amazon S3', blurb: 'Cloud object storage', logos: [si('amazons3'), dev('amazonwebservices')] },
      { name: 'ChromaDB', blurb: 'Vector search for RAG', logos: ['https://github.com/chroma-core.png?size=96'], glyph: 'database' },
      { name: 'Redis', blurb: 'In-memory caching', logos: [dev('redis'), si('redis')] },
      { name: 'Google BigQuery', blurb: 'Serverless data warehouse', logos: [si('googlebigquery'), dev('googlecloud')] },
    ],
  },
  {
    id: 'backend',
    label: 'SWE',
    tools: [
      { name: 'FastAPI', blurb: 'Typed Python APIs', logos: [dev('fastapi'), si('fastapi')] },
      { name: 'Node.js', blurb: 'JavaScript on the server', logos: [dev('nodejs'), si('nodedotjs')] },
      { name: 'React', blurb: 'Component-driven UIs', logos: [dev('react'), si('react')] },
      { name: 'Next.js', blurb: 'Full-stack React apps', logos: [dev('nextjs'), si('nextdotjs')] },
      { name: 'Microservices', blurb: 'Small, independent services', logos: [], glyph: 'microservices' },
      { name: 'Pydantic', blurb: 'Typed data validation', logos: [si('pydantic'), 'https://github.com/pydantic.png?size=96'] },
      { name: 'REST APIs', blurb: 'Resource-oriented interfaces', logos: [], glyph: 'api' },
      { name: 'SQLAlchemy', blurb: 'Python ORM & SQL toolkit', logos: [dev('sqlalchemy'), si('sqlalchemy')] },
    ],
  },
  {
    id: 'devops',
    label: 'DevOps',
    tools: [
      { name: 'Git', blurb: 'Version control', logos: [dev('git'), si('git')] },
      { name: 'Docker', blurb: 'Containerised workloads', logos: [dev('docker'), si('docker')] },
      { name: 'Kubernetes', blurb: 'Container orchestration', logos: [dev('kubernetes'), si('kubernetes')] },
      { name: 'Helm', blurb: 'Kubernetes packaging', logos: [dev('helm'), si('helm')] },
      { name: 'GitLab CI/CD', blurb: 'Pipelines & releases', logos: [dev('gitlab'), si('gitlab')] },
      { name: 'Maven', blurb: 'Java builds & dependencies', logos: [dev('maven'), si('apachemaven')] },
      { name: 'Prometheus', blurb: 'Metrics & monitoring', logos: [dev('prometheus'), si('prometheus')] },
      { name: 'Grafana', blurb: 'Dashboards & observability', logos: [dev('grafana'), si('grafana')] },
    ],
  },
];
