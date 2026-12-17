export type Role = {
  company: string;
  title: string;
  dates: string;
  /** One line shown on the collapsed home-page card. Defaults to the first point. */
  summary?: string;
  /** Bullets; wrap text in **double asterisks** to bold it. */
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
    summary: 'Working on AI development and governance for Nomura’s Market Risk Technology team.',
    points: [],
  },
  {
    company: 'Nomura Securities',
    title: 'Software Engineering Intern',
    dates: 'Jun 2024 – Aug 2025',
    summary:
      'Two-time summer intern automating how reflections are built on Nomura’s Dremio lakehouse platform.',
    points: [
      'Designed a clustering-based reflection strategy within **Dremio**’s lakehouse architecture, improving query execution times by **200%**.',
      'Used clustering algorithms to group **SQL** query metadata and generate **7** optimized **Apache Iceberg** reflections, deploying the pipeline via **Helm** charts on a Kubernetes cluster to keep reflections aligned with evolving query patterns.',
      'Built an automated pipeline with a dedicated stage for difference-in-differences (DID) testing using **Dremio**’s workload tool.',
      'Streamlined model development with **MLflow** to track experiments, log feature importance, and tune hyperparameters.',
      'Architected a continuous learning loop that monitored cluster decay against incoming lakehouse workloads, flagging when reflections needed regenerating.',
    ],
  },
  {
    company: 'Biokind Analytics',
    title: 'NYU Chapter Director (President)',
    dates: 'Feb 2024 – Present',
    summary: 'Led student teams at NYU building data products for healthcare nonprofits.',
    points: [
      'Managed **10** tech leads and PMs across **2** semesters, organizing monthly client meetings to deliver custom data solutions.',
      'Oversaw projects ranging from cleaning up a cloud CRM database to building heatmaps of donor data and clustering survey data.',
      'Served as tech lead on a cleanup of an **EveryAction** cloud CRM, building workflows to automate data deduplication and visual dashboards of the client’s demographics.',
      'Provided architectural guidance on a clustering workflow for Riverkeeper, consolidating the raw data layer and normalized analytics warehouse into a single **Neon** serverless database to eliminate ETL overhead, orchestrated with **Modal** volumes for persistence.',
      'Led a team of **5** data scientists for Alliance NYC, developing scalable ETL workflows to automate master client spreadsheets, delivered as a full-stack desktop application built with **Electron.js** for cross-platform deployment.',
      'Built demographic visualizations for the Damon Runyon Cancer Research Foundation and supported an ROI project using the **SCOPUS API** to measure applicants’ research success, helping the foundation gauge how well its funding is used.',
    ],
  },
  {
    company: 'NYU Motorsports',
    title: 'Director of Operations',
    dates: 'Sep 2023 – May 2025',
    summary:
      'Led the NYU Motorsports operations team, building a culture of unity and collaboration across every corner of the club.',
    points: [
      'Led the operations division spanning marketing, business, and media, managing **3** subteam leads and **20+** members to win sponsors, streamline day-to-day operations, and deliver a compelling business pitch.',
      'Achieved a historic **$50,000+** fundraising result by leading the finance, business, and media teams with an effective marketing strategy.',
      'Personally secured over **50** partnerships with firms including **Perplexity**, **Monster Energy**, and Sigmatex, totaling over **$30,000**.',
      'Joined frequent calls alongside teammates with representatives from real corporations, negotiating deals that brought in cash and in-kind assets of lasting value to the team.',
      'Designed over **10** **Power BI** dashboards giving insight into team demographics and budget allocation, driving a **20%** increase in data-driven decision-making and a **10%** improvement in budget utilization.',
      'Executed **A/B testing** across marketing strategies to refine outreach messaging and cold-calling approaches.',
    ],
  },
  {
    company: 'GBCS Group',
    title: 'Research Intern',
    dates: 'May 2023 – Aug 2023',
    summary: 'Conducted market research and built reports for GBCS’s GSE and GHG emissions projects.',
    points: [
      'Evaluated industry trends, best practices, and cutting-edge technologies to inform data-driven fleet management strategies.',
      'Researched sources of GHG emissions in aviation and land sectors across entire life cycles, covering over **200** diverse assets.',
      'Conducted thorough market research and analysis on over **50** prospective GSE assets and wrote detailed reports for each asset.',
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
    items: ['Dremio', 'Apache Iceberg', 'SQLite', 'DuckDB', 'MongoDB', 'PostgreSQL', 'PostGIS', 'dbt', 'Redis'],
  },
  {
    category: 'DevOps',
    items: ['Git', 'Docker', 'Kubernetes', 'Helm Charts', 'Grafana', 'Jira', 'Confluence', 'MLflow'],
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
