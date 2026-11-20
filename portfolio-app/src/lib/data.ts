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
    company: "Nirjai Technologies & SourceEase",
    role: "Data Engineer",
    period: "04/2024 – 03/2025",
    location: "New Delhi",
    type: "past",
    projects: [
      {
        name: "Functional Modifications and Backend Optimization",
        client: "Mankind Pharma's Pathkind Labs",
        highlights: [
          "Managed the Pathkind Labs database ensuring high availability and stable operations",
          "Delivered 38 Change Requests in a quarter, consistently meeting timelines and quality standards",
          "Reduced key procedure execution times from 25-30 seconds to under 2 seconds through targeted tuning",
          "Conducted performance testing with JMeter and used Python for SQL parsing and insight generation",
          "Resolved critical production issues through RCA and eliminated major deadlocks",
        ],
      },
      {
        name: "Healthtech Platform",
        client: "HDU Healthcare",
        highlights: [
          "Collaborated with clients to translate business requirements into a comprehensive data model",
          "Designed and implemented scalable database architecture for efficient data management",
          "Developed and optimized PostgreSQL stored procedures and functions for business needs",
          "Wrote Python scripts to integrate databases with existing data sources",
        ],
      },
      {
        name: "Tax Consultancy Platform",
        client: "Tax Helpline",
        highlights: [
          "Defined database schema for income tax return filing, tax consultancy and inquiries",
          "Implemented business logic to align with all compliance criteria for Indian tax filing stages",
          "Ensured proper API integration with database tables and queries for accurate data retrieval",
        ],
      },
      {
        name: "Babysitter Mobile Application",
        client: "MaPa aur Hum",
        highlights: [
          "Developed and optimized backend logic within the database to support mobile application functionality",
          "Designed and implemented database functions and views to efficiently fetch and access various KPIs",
          "Contributed to the creation of in app dashboards by providing structured data and performance insights",
        ],
      },
      {
        name: "Sourcing within Tech Domain",
        client: "SourceEase | UrJobMart",
        highlights: [
          "Oversaw end-to-end database administration, including query design, optimization, and maintenance",
          "Designed and delivered real-time dashboards that provided actionable business insights",
          "Conducted technical assessment calls, evaluating candidates' skills and matching talent",
          "Built dynamic dashboards in Apache Superset to deliver insights and track organizational metrics",
        ],
      },
    ],
    technologies: ["PostgreSQL", "Python", "Apache Superset", "JMeter", "SQL"],
  },
  {
    id: 3,
    company: "KEETUP & Co.",
    role: "Data Science Intern & Business Analyst",
    period: "10/2023 – 03/2024",
    location: "Gurugram",
    type: "past",
    highlights: [
      "Managed database operations, optimized SQL queries to extract insights from production data",
      "Led data preprocessing and EDA, contributing to a machine learning model that optimized production costs, achieving a 5.81% reduction",
      "Worked with spreadsheets, leveraging Macros, Pivot Tables, and MIS techniques for data visualization",
      "Assisted in stakeholder reporting, client negotiations, and marketing strategies, driving an 18.74% revenue increase by Q1 2024",
    ],
    technologies: ["SQL", "Python", "Excel", "Power BI", "Machine Learning"],
  },
];

export const education = {
  degree: "Masters of Computer Application",
  institution: "Kalinga Institute of Industrial Technology",
  period: "07/2023 – 07/2025",
  cgpa: "9.2",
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
  { name: "IBM Data Science Professional Certification", issuer: "IBM", color: "#0066ff" },
  { name: "IBM Applied Data Science Specialization", issuer: "IBM", color: "#0066ff" },
  { name: "Microsoft Power BI Analyst Certifications", issuer: "Microsoft", color: "#00a4ef" },
  { name: "Macquarie University Excel Skills for Business: Essentials", issuer: "Macquarie", color: "#6b21a8" },
  { name: "Meta Front End Developer Professional Certification", issuer: "Meta", color: "#0668e1" },
  { name: "Amazon AWS Fundamentals Specialization", issuer: "Amazon", color: "#ff9900" },
  { name: "Microsoft Career Essentials in Generative AI", issuer: "Microsoft", color: "#00a4ef" },
  { name: "Tata Group: Data Visualization Job Sim Certification", issuer: "Tata", color: "#486aaf" },
  { name: "Google Cybersecurity Professional Certification", issuer: "Google", color: "#4285f4" },
  {name: "Accenture Skills to Succeed: Training Completion Certificate", issuer: "Accenture", color: "#00a4ef" },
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
