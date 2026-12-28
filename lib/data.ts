export const profile = {
  name: "Naveen Kumar N",
  title: "AI Driven Full Stack Developer",
  subtitle: "Next.js · NestJS · LLMs",
  roles: [
    "AI Driven Full Stack Developer",
    "Next.js · NestJS · PostgreSQL",
    "LLM Integration · OCR Automation",
    "AI-Enabled Backend Engineer",
    "Team Lead & Mentor",
  ],
  email: "naveen2426kumar@gmail.com",
  phone: "+91 90429 05620",
  phoneRaw: "+919042905620",
  whatsapp: "https://wa.me/919042905620",
  linkedin: "https://www.linkedin.com/in/naveenkumar-neelakandan-07a209189/",
  location: "Tamil Nadu, India",
  education: "B.E. Computer Science & Engineering — Erode Sengunthar Engineering College",
  resume: "/Naveen_Kumar_N_Resume.pdf",
  summary:
    "AI Driven Full Stack Developer with 5.5+ years building enterprise applications across Healthcare, Banking, Government, ERP & E-Commerce — turning business needs into secure, scalable tools and automating manual processes with AI, OCR and well-designed data.",
};

export const competencies = [
  "Full Stack Development",
  "AI & LLM Integration",
  "System Design & Microservices",
  "REST API Development",
  "Business Process Automation",
  "SQL & Data Modelling",
  "DevOps & CI/CD",
  "Performance Optimization",
  "Team Leadership",
];

export type SkillGroup = { icon: string; title: string; tags: string[] };

export const skills: SkillGroup[] = [
  {
    icon: "◈",
    title: "Frontend",
    tags: ["Angular", "React.js", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3", "SCSS", "Bootstrap"],
  },
  { icon: "⬡", title: "Backend", tags: ["Node.js", "Express.js", "NestJS", "TypeORM", "Sequelize"] },
  { icon: "⬢", title: "Database", tags: ["SQL", "PostgreSQL", "MySQL", "MongoDB", "Schema Design", "Query Optimisation"] },
  {
    icon: "✦",
    title: "AI & Automation",
    tags: ["OpenAI", "Codex", "Claude", "Gemini", "Prompt Engineering", "OCR", "Tesseract", "Process Automation"],
  },
  {
    icon: "⟳",
    title: "DevOps & CI/CD",
    tags: [
      "GitHub Actions",
      "Dev / Staging / Production Releases",
      "Reusable Workflows",
      "Infrastructure as Code",
      "Docker",
      "Nginx",
      "PM2",
      "GitHub Administration",
      "Branch Protection & Rulesets",
      "Dependabot & Code Scanning",
    ],
  },
  {
    icon: "⑂",
    title: "Git & Version Control",
    tags: [
      "Git",
      "Branching & Merge / Rebase",
      "GitFlow & Trunk-Based",
      "Pull-Request Reviews",
      "Semantic Versioning",
      "Tags & GitHub Releases",
      "CODEOWNERS",
      "Git Hooks",
    ],
  },
  { icon: "☁", title: "Cloud & Scripting", tags: ["AWS EC2", "Linux", "Git", "JavaScript / TypeScript", "Node.js automation"] },
  {
    icon: "◇",
    title: "Architecture",
    tags: ["Microservices", "REST APIs", "Multi-Tenant SaaS", "System Design", "Performance"],
  },
];

export type Job = {
  date: string;
  role: string;
  company: string;
  points: string[];
  tags: string[];
};

export const experience: Job[] = [
  {
    date: "May 2025 — Present",
    role: "Senior Full Stack Developer",
    company: "Raffle Tech LLC",
    points: [
      "Designed & built a scalable Raffle Management platform using Next.js and NestJS.",
      "Engineered secure, high-performance REST APIs — cutting API response times by ~30%.",
      "Built a custom random winner-selection algorithm ensuring fairness, uniqueness & speed at database scale.",
      "Delivered AI-powered invoice validation using OCR + LLM prompt engineering, plus intelligent forms for automated data extraction, replacing manual review.",
      "Shipped secure government digital projects for Middle East clients; supported live enterprise onboarding with minimal downtime.",
      "Administered the team's GitHub organisation — repositories, teams, permissions, branch protection and security features — to keep code changes reviewed and traceable.",
      "Built GitHub Actions CI/CD pipelines and managed infrastructure as code for consistent, repeatable releases across dev, staging and production.",
      "Led architecture discussions, production deployments, code reviews & mentored junior developers.",
    ],
    tags: ["GitHub Actions", "IaC", "Next.js", "NestJS", "PostgreSQL", "AI / OCR"],
  },
  {
    date: "Dec 2024 — Feb 2025",
    role: "Senior Software Engineer",
    company: "G2 Technology and Solutions",
    points: [
      "Developed enterprise healthcare dashboards using Angular.",
      "Integrated Next.js applications with scalable backend services.",
      "Built reusable UI components using the Lit Framework.",
      "Improved application performance & overall user experience.",
    ],
    tags: ["Angular", "Next.js", "Lit"],
  },
  {
    date: "Jul 2023 — Dec 2024",
    role: "Associate Full Stack Developer",
    company: "Vishnu Prasad Research Center",
    points: [
      "Built ERP & E-Commerce platforms using React.js and Node.js.",
      "Designed REST APIs and optimized MySQL database performance.",
      "Integrated third-party APIs and payment solutions.",
      "Delivered responsive applications with modern UI/UX.",
    ],
    tags: ["React.js", "Node.js", "MySQL"],
  },
  {
    date: "Sep 2022 — Apr 2023",
    role: "Senior System Engineer",
    company: "Infosys Limited",
    points: [
      "Developed Angular libraries for enterprise banking applications.",
      "Worked on secure US banking projects in a controlled, compliance-driven process with mandatory reviews, change tracking and audit trails.",
      "Improved UI performance and application maintainability.",
    ],
    tags: ["Angular", "Banking", "Compliance"],
  },
  {
    date: "Feb 2022 — Aug 2022",
    role: "Associate Full Stack Developer",
    company: "Sparkout Tech Solutions",
    points: [
      "Collaborated with engineers, researchers and data specialists to design advanced, elegant and efficient blockchain-driven systems.",
      "Deployed and managed Node.js applications in the cloud, owning the full deployment lifecycle from build to production.",
      "Integrated blockchain and crypto APIs into production applications for secure, real-time on-chain data access.",
      "Built responsive React dashboards for crypto and Web3 products, delivering clean, data-rich user interfaces.",
      "Crypto Exchange Platform — engineered a real-time cryptocurrency price tracker with live market feeds and interactive charts.",
      "Blockchain-Based Voting System — secured election data end to end using blockchain to guarantee tamper-proof, verifiable results.",
      "Optimized API calls and front-end rendering for smooth, low-latency real-time updates across dashboards.",
    ],
    tags: ["React", "Node.js", "Blockchain", "Crypto API", "Web3", "Cloud"],
  },
  {
    date: "May 2020 — Oct 2021",
    role: "Full Stack Developer",
    company: "IONSTAR India Pvt Ltd",
    points: [
      "Built and shipped MEAN Stack applications end to end, from database design through to production UI.",
      "Developed cross-framework applications using Node.js, Angular and React.js to meet diverse product needs.",
      "Designed interactive consumer-data flows, aggregating multiple systems and exposing RESTful APIs to the UI via a Node.js backend.",
      "Customer Data Platform — unified customer information from multiple sources into a single, actionable dashboard.",
      "E-Commerce Site — built a robust product catalog with search and filtering, plus secure payment gateway integration.",
      "Wrote reusable, maintainable components and modular services to speed up feature delivery across projects.",
      "Partnered with cross-functional teams to translate business requirements into scalable technical solutions.",
    ],
    tags: ["MEAN", "Angular", "React", "Node.js", "MongoDB", "REST APIs"],
  },
];

export type Project = {
  index: string;
  icon: string;
  title: string;
  description: string;
  tags: string[];
  metrics: string[];
};

export const projects: Project[] = [
  {
    index: "01",
    icon: "🧾",
    title: "AI Invoice Validation System",
    description:
      "Turns a manual checking process into an automated one: Tesseract OCR reads each invoice, then prompt-engineered LLM validation extracts and verifies the data.",
    tags: ["OCR", "Tesseract", "OpenAI / LLM", "Prompt Engineering", "Process Automation"],
    metrics: ["🤖 Automated verification", "📉 Manual effort ↓"],
  },
  {
    index: "02",
    icon: "🎯",
    title: "Raffle Management Platform",
    description:
      "Multi-tenant raffle platform with coupon validation, a custom winner-selection engine, reporting dashboards and integrated payments — built to draw winners fairly and instantly from massive databases.",
    tags: ["Next.js", "NestJS", "PostgreSQL", "Multi-Tenant SaaS"],
    metrics: ["⚡ ~30% faster APIs", "🔒 Enterprise-grade"],
  },
  {
    index: "03",
    icon: "🩺",
    title: "Healthcare Dashboard",
    description:
      "Enterprise Angular dashboard with reusable Lit components and real-time analytics — surfacing critical healthcare data with speed and clarity.",
    tags: ["Angular", "Lit", "Real-time Analytics"],
    metrics: ["📊 Real-time data", "♻ Reusable components"],
  },
];

export type Stat = { target: number; suffix: string; label: string };

export const stats: Stat[] = [
  { target: 5.5, suffix: "+", label: "Years of Experience" },
  { target: 50, suffix: "%", label: "Performance Improvement" },
  { target: 30, suffix: "%", label: "Reduced API Latency" },
  { target: 5, suffix: "", label: "Developers Mentored" },
  { target: 5, suffix: "+", label: "Industry Domains" },
];

export const achievements = [
  "Improved application performance by up to 50% through targeted optimization.",
  "Reduced API latency by ~30% in production systems.",
  "Led and mentored a team of 5 developers.",
  "Owned GitHub administration and GitHub Actions CI/CD for production delivery.",
  "Delivered solutions across Healthcare, ERP, FinTech, Government & E-Commerce.",
  "Built scalable backend systems handling large customer datasets.",
  "Standardised releases with branch protection, semantic-versioned tags and repeatable deployments for safe rollbacks.",
];
