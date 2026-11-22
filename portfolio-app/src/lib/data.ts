export type Project = {
  name: string;
  client: string;
  /** One-line description of what the platform is, shown above the highlights. */
  summary?: string;
  highlights: string[];
  /** Tags for this project; falls back to the parent experience's technologies. */
  technologies?: string[];
};

export type Experience = {
  id: number;
  company: string;
  role: string;
  period: string;
  location: string;
  type: "current" | "past";
  highlights?: string[];
  projects?: Project[];
  technologies: string[];
};

export const personalInfo = {
  name: "Ujjwal Sharma",
  title: "Business & Project Lead | Health-Tech & Pharmaceutical Trade",
  tagline:
    "Helping pharma companies, diagnostics networks and healthcare providers across India, Africa and Europe bring their operations onto digital platforms",
  email: "epitome_courtly.0i@icloud.com",
  linkedin: "https://www.linkedin.com/in/ujjwal-sharma-77bb43306",
  github: "https://github.com/Uj1797",
  location: "Gurugram, India",
};

export const experiences: Experience[] = [
  {
    id: 1,
    company: "BytePanda Technologies",
    role: "Project Lead, MRX Neo (Democratic Republic of Congo) · Software Development Engineer, Full Stack",
    period: "03/2025 – Present",
    location: "Gurugram",
    type: "current",
    projects: [
      {
        name: "MRX Neo: Pharmaceutical Trade Platform",
        client: "Democratic Republic of Congo engagement",
        summary:
          "Medical rep & pharmaceutical trade management platform (web & mobile), live across African and European markets",
        highlights: [
          "Lead the Democratic Republic of Congo engagement as the primary point of contact for client CEOs and senior leadership",
          "Run requirement discovery with high-stakes clients, turning field-force, distribution and trade objectives into clear, prioritised specifications for the delivery team",
          "Translate between business and engineering: align scope, timelines and trade-offs with leadership, and hold delivery accountable to commercial outcomes",
          "Adapt the platform to local pharmaceutical trade practices and medical-representative workflows in the Congolese market",
          "Manage client expectations, status reporting and escalations across the project lifecycle",
        ],
        technologies: ["Stakeholder Management", "Requirement Discovery", "Pharma Trade", "International Rollout"],
      },
      {
        name: "Pharmaceutical Research Platform",
        client: "Bliss GVS Pharma Limited",
        highlights: [
          "Led end-to-end delivery of a production research platform, from requirement gathering with client stakeholders to rollout",
          "Mapped pharmaceutical R&D operations (experiment tracking, sample management, approvals) into user journeys and data models",
          "Delivered analytics dashboards and reports giving leadership visibility into experiments, samples and research progress",
          "Implemented role-based permissions and validations for secure handling of sensitive research data",
          "Ran continuous improvement cycles with the client to refine features, performance and deployment",
        ],
        technologies: ["React", "Frappe", "Python", "PostgreSQL", "REST API"],
      },
    ],
    technologies: ["Stakeholder Management", "Requirement Discovery", "React", "Frappe", "Python", "PostgreSQL"],
  },
  {
    id: 2,
    company: "Nirjai Technologies",
    role: "Data Engineer",
    period: "04/2024 – 03/2025",
    location: "New Delhi",
    type: "past",
    projects: [
      {
        name: "Diagnostics Platform Operations",
        client: "Pathkind Labs (Mankind Pharma)",
        highlights: [
          "Owned database operations for Mankind Pharma's Pathkind Labs diagnostics network, ensuring high availability and stable operations",
          "Delivered 38 change requests in a single quarter on schedule, with regular client reporting and walkthroughs",
          "Cut key procedure execution times from 25–30 seconds to under 2 seconds through targeted performance tuning",
          "Led root-cause analysis on critical production incidents and eliminated major deadlocks, strengthening system stability",
          "Validated performance with JMeter load testing and Python-based SQL analysis",
        ],
      },
      {
        name: "Health-Tech Platform",
        client: "HDU Healthcare",
        highlights: [
          "Translated client business requirements into a scalable data architecture for a healthcare platform",
          "Built PostgreSQL procedures and Python integrations connecting the platform to existing data sources",
        ],
      },
      {
        name: "Tax Consultancy Platform",
        client: "Tax Helpline",
        highlights: [
          "Designed the data model for income-tax filing, consultancy and inquiries, embedding compliance rules for each stage of Indian tax filing",
          "Built KPI reporting procedures and API-to-database integration to support business decisions",
        ],
      },
    ],
    technologies: ["PostgreSQL", "PL/pgSQL", "Python", "JMeter", "SQL"],
  },
  {
    id: 3,
    company: "KEETUP & Co.",
    role: "Business Analyst & Data Science Intern",
    period: "10/2023 – 03/2024",
    location: "Gurugram",
    type: "past",
    highlights: [
      "Supported stakeholder reporting, client negotiations and marketing strategy, contributing to an 18.74% revenue increase by Q1 2024",
      "Led data preprocessing and analysis for a machine learning model that reduced production costs by 5.81%",
      "Built MIS reporting with Excel macros and pivot tables; optimised SQL queries to extract insights from production data",
    ],
    technologies: ["SQL", "Python", "Excel", "Power BI", "Machine Learning"],
  },
];

export const education = {
  degree: "Master of Computer Applications (MCA)",
  institution: "Kalinga Institute of Industrial Technology (KIIT)",
  period: "07/2023 – 07/2025",
  cgpa: "8.92",
  location: "Bhubaneswar, India",
};

export const skills = {
  coreCompetencies: [
    "Stakeholder & C-Suite Management",
    "Client Requirement Discovery",
    "International Market Rollouts",
    "Pharmaceutical Trade & Medical Rep Operations",
    "Health-Tech Product Strategy",
    "Project & Delivery Leadership",
    "Cross-Functional Team Leadership",
    "Business Analysis & KPI Reporting",
    "Research Operations & Analytics",
    "Scope & Change Management",
    "Client Negotiation",
    "Compliance-Driven Workflow Design",
  ],
  productEngineering: ["React", "Frappe Framework", "TailwindCSS", "JavaScript", "Python", "Dart"],
  dataDatabases: ["PostgreSQL", "MariaDB", "PL/pgSQL", "Triggers", "Views", "EXPLAIN ANALYZE", "Indexing Strategy", "Deadlock Analysis", "Schema Design", "ETL Pipelines", "JMeter"],
  analyticsBI: ["Power BI", "Apache Superset", "Pandas", "scikit-learn", "Jupyter", "Exploratory Data Analysis"],
  genAI: ["LangChain", "OpenAI API", "Groq API", "Llama 3", "RAG", "Embeddings", "Vector Search", "Text-to-SQL", "Prompt Engineering", "Structured Outputs", "Streamlit"],
};

export const certificates = [
  { name: "IBM Data Science Professional Certificate", issuer: "IBM", color: "#0066ff" },
  { name: "IBM Applied Data Science Specialization", issuer: "IBM", color: "#0066ff" },
  { name: "Microsoft Power BI Data Analyst", issuer: "Microsoft", color: "#00a4ef" },
  { name: "Meta Front-End Developer Professional Certificate", issuer: "Meta", color: "#0668e1" },
  { name: "Amazon AWS Fundamentals Specialization", issuer: "Amazon", color: "#ff9900" },
  { name: "Google Cybersecurity Professional Certificate", issuer: "Google", color: "#4285f4" },
  { name: "Microsoft Career Essentials in Generative AI", issuer: "Microsoft", color: "#00a4ef" },
  { name: "Macquarie University Excel Skills for Business: Essentials", issuer: "Macquarie", color: "#6b21a8" },
  { name: "Tata Group Data Visualisation Job Simulation", issuer: "Tata", color: "#486aaf" },
];

/** Bento card footprint in the Skills grid (columns x rows). */
export type SkillCardSize = "2x2" | "1x2" | "2x1" | "1x1";

// Skill categories for the Skills bento grid.
// Order matters: with `grid-auto-flow: dense` these sizes tile a 3-column
// grid (and the 2-column fallback) with no gaps.
export const skillCategories: {
  id: string;
  name: string;
  color: string;
  shape: string;
  size: SkillCardSize;
  skills: { name: string; icon: string }[];
}[] = [
  {
    id: "leadership",
    name: "Leadership & Delivery",
    color: "#00d4ff",
    shape: "I",
    size: "2x2",
    skills: [
      { name: "Stakeholder & C-Suite Management", icon: "FaUserTie" },
      { name: "Client Requirement Discovery", icon: "FaSearch" },
      { name: "Project & Delivery Leadership", icon: "FaTasks" },
      { name: "Cross-Functional Team Leadership", icon: "FaUsers" },
      { name: "Scope & Change Management", icon: "FaExchangeAlt" },
      { name: "Client Negotiation", icon: "FaHandshake" },
    ],
  },
  {
    id: "domain",
    name: "Health-Tech & Pharma",
    color: "#a855f7",
    shape: "O",
    size: "1x2",
    skills: [
      { name: "Pharma Trade & Medical Rep Operations", icon: "FaPills" },
      { name: "Health-Tech Product Strategy", icon: "FaHeartbeat" },
      { name: "International Market Rollouts", icon: "FaGlobeAfrica" },
      { name: "Research Operations & Analytics", icon: "FaFlask" },
      { name: "Business Analysis & KPI Reporting", icon: "FaChartLine" },
      { name: "Compliance-Driven Workflow Design", icon: "FaClipboardCheck" },
    ],
  },
  {
    id: "databases",
    name: "Data & Databases",
    color: "#00ff88",
    shape: "T",
    size: "1x2",
    skills: [
      { name: "PostgreSQL", icon: "SiPostgresql" },
      { name: "MariaDB", icon: "SiMariadb" },
      { name: "PL/pgSQL", icon: "FaDatabase" },
      { name: "Triggers & Views", icon: "FaLayerGroup" },
      { name: "EXPLAIN ANALYZE", icon: "FaTachometerAlt" },
      { name: "Indexing Strategy", icon: "FaSitemap" },
      { name: "Deadlock Analysis", icon: "FaBug" },
      { name: "Schema Design", icon: "FaProjectDiagram" },
      { name: "ETL Pipelines", icon: "FaStream" },
      { name: "JMeter", icon: "SiApachejmeter" },
    ],
  },
  {
    id: "engineering",
    name: "Product & Engineering",
    color: "#3b82f6",
    shape: "S",
    size: "1x1",
    skills: [
      { name: "React", icon: "SiReact" },
      { name: "Frappe", icon: "SiFrappe" },
      { name: "TailwindCSS", icon: "SiTailwindcss" },
      { name: "JavaScript", icon: "SiJavascript" },
      { name: "Python", icon: "SiPython" },
      { name: "Dart", icon: "SiDart" },
    ],
  },
  {
    id: "analytics",
    name: "Analytics & BI",
    color: "#ffd600",
    shape: "L",
    size: "1x1",
    skills: [
      { name: "Power BI", icon: "FaChartBar" },
      { name: "Apache Superset", icon: "SiApache" },
      { name: "Pandas", icon: "SiPandas" },
      { name: "scikit-learn", icon: "SiScikitlearn" },
      { name: "Jupyter", icon: "SiJupyter" },
      { name: "EDA", icon: "FaMicroscope" },
    ],
  },
  {
    id: "genai",
    name: "Generative AI",
    color: "#ff006e",
    shape: "Z",
    size: "2x1",
    skills: [
      { name: "LangChain", icon: "SiLangchain" },
      { name: "OpenAI API", icon: "SiOpenai" },
      { name: "Groq API", icon: "FaBolt" },
      { name: "Llama 3", icon: "SiMeta" },
      { name: "RAG", icon: "FaLayerGroup" },
      { name: "Embeddings & Vector Search", icon: "FaVectorSquare" },
      { name: "Text-to-SQL", icon: "FaCode" },
      { name: "Prompt Engineering", icon: "FaRobot" },
      { name: "Streamlit", icon: "SiStreamlit" },
    ],
  },
];
