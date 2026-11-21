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
  techStack: ["React", "Next.js","Vue.js","Flutter", "Frappe Framework", "TailwindCSS", "PostgreSQL"],
  dataScience: ["Jupyter", "Data Wrangling", "Data Visualization", "Power BI", "Apache Superset", "Data Preprocessing", "EDA", "Data Extraction", "ETL", "Pandas", "Sklearn"],
  databases: ["SQL", "CRUD Operations", "Subqueries", "Stored Procedure", "User Defined Function", "Indexing", "Performance Testing", "Query Optimization"],
  genAI: ["Langchain", "Llama 3", "Streamlit", "GrokAPI", "OpenAI API"],
  programmingLanguages: ["Python", "JavaScript", "Dart"],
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

// Skill categories for constellation visualization
export const skillCategories = [
  {
    id: "frontend",
    name: "Frontend",
    color: "#00d4ff",
    shape: "I",
    skills: [
      { name: "React", icon: "SiReact" },
      { name: "Next.js", icon: "SiNextdotjs" },
      { name: "TailwindCSS", icon: "SiTailwindcss" },
      { name: "JavaScript", icon: "SiJavascript" },
    ],
  },
  {
    id: "backend",
    name: "Backend",
    color: "#a855f7",
    shape: "O",
    skills: [
      { name: "Python", icon: "SiPython" },
      { name: "FastAPI", icon: "SiFastapi" },
      { name: "Frappe", icon: "SiPython" },
    ],
  },
  {
    id: "databases",
    name: "Databases",
    color: "#00ff88",
    shape: "T",
    skills: [
      { name: "PostgreSQL", icon: "SiPostgresql" },
      { name: "MariaDB", icon: "SiMariadb" },
      { name: "MongoDB", icon: "SiMongodb" },
      { name: "SQL", icon: "FaDatabase" },
    ],
  },
  {
    id: "datascience",
    name: "Data Science",
    color: "#ff7b00",
    shape: "S",
    skills: [
      { name: "Pandas", icon: "SiPandas" },
      { name: "NumPy", icon: "SiNumpy" },
      { name: "Sklearn", icon: "SiScikitlearn" },
      { name: "Jupyter", icon: "SiJupyter" },
    ],
  },
  {
    id: "genai",
    name: "GenAI",
    color: "#ff006e",
    shape: "Z",
    skills: [
      { name: "OpenAI", icon: "SiOpenai" },
      { name: "Langchain", icon: "FaLink" },
      { name: "Llama", icon: "SiMeta" },
      { name: "Streamlit", icon: "SiStreamlit" },
    ],
  },
  {
    id: "analytics",
    name: "Analytics",
    color: "#ffd600",
    shape: "L",
    skills: [
      { name: "Power BI", icon: "FaChartBar" },
      { name: "Apache Superset", icon: "SiApache" },
      { name: "Tableau", icon: "SiTableau" },
      { name: "Excel", icon: "FaFileExcel" },
    ],
  },
  {
    id: "devops",
    name: "DevOps",
    color: "#3b82f6",
    shape: "J",
    skills: [
      { name: "Git", icon: "SiGit" },
      { name: "Docker", icon: "SiDocker" },
      { name: "Linux", icon: "SiLinux" },
      { name: "AWS", icon: "FaAws" },
    ],
  },
];
