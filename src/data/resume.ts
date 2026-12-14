export type Role = {
  company: string;
  title: string;
  dates: string;
  points: string[];
};

export const education = {
  school: 'New York University',
  degree: 'Bachelor of Arts in Data Science and Computer Science',
  minor: 'Mathematics',
  graduation: 'Expected May 2026',
};

export const experience: Role[] = [
  {
    company: 'Nomura Securities',
    title: 'Software Engineer',
    dates: 'Jul 2026 – Present',
    points: [],
  },
  {
    company: 'Nomura Securities',
    title: 'Software Developer Intern',
    dates: 'Jun 2024 – Aug 2025',
    points: [
      'Designed a clustering-based reflection strategy within data lakehouse architecture, improving query execution times by 200%.',
      'Implemented unsupervised learning algorithms such as DBSCAN, KMeans, and Agglomerative clustering to group SQL query metadata and generate 7 optimized Apache Iceberg reflections, improving query performance and resource efficiency.',
      'Built an automated pipeline with a dedicated stage for difference-in-differences (DID) testing using Dremio’s workload tool.',
      'Deployed containerized machine learning pipelines using Kubernetes and Helm charts, enabling scalable orchestration.',
    ],
  },
  {
    company: 'Biokind Analytics',
    title: 'NYU Chapter Director (President)',
    dates: 'Feb 2024 – Present',
    points: [
      'Led a team of 5 data scientists in a high-impact project for Alliance NYC, developing scalable ETL workflows to support multi-level automation, streamlining data ingestion and transformation across nested program layers for consistent downstream analytics.',
      'Built a data-driven report for Damon Runyon Cancer Research Foundation to assess the effectiveness of Damon Runyon’s cancer research funding, using SCOPUS API and Pandas.',
      'Developed over 10 data visualizations using Seaborn to illustrate the demographic breakdown of Damon Runyon’s applicants.',
    ],
  },
  {
    company: 'NYU Motorsports',
    title: 'Director of Operations',
    dates: 'Sep 2023 – May 2025',
    points: [
      'Executed A/B testing to evaluate the effectiveness of various marketing strategies, achieving a historic $50,000+ in fundraising.',
      'Personally secured over 30 partnerships with firms including Perplexity, Monster Energy, and Sigmatex totaling over $30,000.',
      'Designed over 10 dashboards with Power BI, providing valuable insights into team demographics and budget allocation.',
    ],
  },
  {
    company: 'GBCS Group',
    title: 'Research Intern',
    dates: 'May 2023 – Aug 2023',
    points: [
      'Evaluated industry trends, best practices, and cutting-edge technologies to inform data-driven fleet management strategies.',
      'Researched sources of GHG emissions in aviation and land sectors across entire life cycles, covering over 200 diverse assets.',
      'Conducted thorough market research and analysis on over 50 prospective GSE assets and wrote detailed reports for each asset.',
    ],
  },
];

/** Academic projects that appear on the resume but don't have their own project page. */
export const resumeProjects: Role[] = [
  {
    company: 'Professor Ratings Analysis',
    title: 'Statistical analysis & modeling',
    dates: 'Nov 2024 – Dec 2024',
    points: [
      'Performed various statistical tests including t-tests, Mann-Whitney U tests, and Levene’s tests to analyze gender bias, teaching experience, and the impact of online classes on professor ratings.',
      'Built a logistic regression model to predict the likelihood of a professor receiving a “pepper,” while addressing class imbalances through techniques such as under sampling and resampling. Evaluated model performance using metrics like AUC and ROC.',
      'Developed a Ridge regression model to predict average professor rating, achieving R² of 0.8 and a RMSE of 0.372.',
    ],
  },
  {
    company: 'FIFA Player Performance Predictions',
    title: 'Clustering & classification',
    dates: 'Apr 2023',
    points: [
      'Strategically engineered relevant features to optimize model input, significantly boosting predictive accuracy for player ranking.',
      'Applied KMeans clustering to categorize players into 5 distinct subgroups based on attacking and defending performance metrics.',
      'Developed a K-Nearest Neighbors model to predict players’ preferred foot based on their playstyle, achieving 72% accuracy.',
      'Visualized clustering and model outcomes to identify key patterns in player performance, highlighting critical distinctions.',
    ],
  },
];

export const skills: { category: string; items: string[] }[] = [
  { category: 'Languages', items: ['Python', 'Java', 'SQL', 'C', 'C++', 'Bash'] },
  {
    category: 'Frameworks',
    items: [
      'Pandas',
      'PySpark',
      'PyTorch',
      'PyCUDA',
      'Scikit-learn',
      'LangChain',
      'Hugging Face',
      'Streamlit',
      'Boto3',
      'FastAPI',
    ],
  },
  {
    category: 'Data',
    items: ['Dremio', 'Apache Iceberg', 'SQLite', 'DuckDB', 'MongoDB', 'PostgreSQL', 'Redis'],
  },
  {
    category: 'DevOps',
    items: ['Git', 'Docker', 'Kubernetes', 'Helm Charts', 'Jira', 'Confluence', 'MLflow'],
  },
];

export const coursework = [
  'Intro to LLMs and Generative AI',
  'Machine Learning',
  'Deep Learning',
  'Causal Inference',
  'Predictive Analytics',
  'Data Management and Analysis',
  'Natural Language Processing',
  'Parallel Computing',
  'Computer Systems',
  'Data Structures and Algorithms',
  'Linear Algebra',
  'Mathematics of Finance',
];

export const interests = [
  { emoji: '🏎️', label: 'Formula 1' },
  { emoji: '🏀', label: 'Basketball' },
  { emoji: '🎬', label: 'Movies' },
  { emoji: '🍜', label: 'Food' },
  { emoji: '⚽', label: 'Football' },
  { emoji: '🌍', label: 'Travelling' },
  { emoji: '🏃', label: 'Running' },
];
