import { ProjectRecommendation } from '@/types';

export const INITIAL_PROJECTS: ProjectRecommendation[] = [
  {
    id: 'proj-1',
    title: 'Customer Churn Predictor & Retention Dashboard',
    careerSlug: 'data-analyst',
    difficulty: 'Intermediate',
    skillsPracticed: ['SQL', 'Python', 'Power BI', 'Data Storytelling'],
    estimatedDuration: '3 weeks',
    description: 'Analyze an enterprise dataset of 100,000 subscription customers. Clean raw logs in Python, run cohort churn queries in SQL, and build an interactive Power BI drill-down dashboard with DAX forecasting.',
    expectedOutcome: 'A deployable interactive dashboard with clear recommendations on how reducing churn in the 90-day onboarding window boosts ARR by $1.2M.',
    technologies: ['PostgreSQL', 'Python (Pandas)', 'Power BI', 'DAX'],
    portfolioValue: 'Exceptional',
    status: 'In Progress'
  },
  {
    id: 'proj-2',
    title: 'E-commerce Revenue Intelligence & Unit Economics Model',
    careerSlug: 'data-analyst',
    difficulty: 'Beginner',
    skillsPracticed: ['Excel', 'SQL', 'Tableau', 'Business Acumen'],
    estimatedDuration: '2 weeks',
    description: 'Model customer lifetime value (LTV), customer acquisition cost (CAC), and channel payback periods across Google, Meta, and organic traffic using advanced Excel formulas and interactive Tableau charts.',
    expectedOutcome: 'An executive slide deck and Tableau public link demonstrating granular unit economics understanding.',
    technologies: ['Excel (Power Query)', 'Tableau', 'SQL'],
    portfolioValue: 'High',
    status: 'Completed'
  },
  {
    id: 'proj-3',
    title: 'Enterprise RAG Agent with Pinecone & LangChain',
    careerSlug: 'ai-engineer',
    difficulty: 'Advanced',
    skillsPracticed: ['Prompt Engineering & LLMs', 'Vector Databases & RAG', 'Python', 'FastAPI'],
    estimatedDuration: '4 weeks',
    description: 'Build a production-grade question-answering assistant over SEC 10-K financial filings. Implements hybrid vector search, reciprocal rank fusion reranking, and citation generation with hallucination guards.',
    expectedOutcome: 'Dockerized FastAPI service with sub-500ms latency, 92% retrieval accuracy, and verifiable document citations.',
    technologies: ['Python 3.11', 'Pinecone', 'LangChain', 'FastAPI', 'OpenAI / Gemini API'],
    portfolioValue: 'Exceptional',
    status: 'Not Started'
  },
  {
    id: 'proj-4',
    title: 'Full-Stack Next.js Collaboration Workspace',
    careerSlug: 'software-developer',
    difficulty: 'Intermediate',
    skillsPracticed: ['TypeScript / JavaScript', 'React', 'Node.js', 'SQL / Databases'],
    estimatedDuration: '3 weeks',
    description: 'Real-time collaborative document and kanban workspace with optimistic updates, live cursors, role-based access control, and PostgreSQL schema migrations.',
    expectedOutcome: 'Live deployed application on Vercel with automated GitHub Actions CI/CD pipeline and 85%+ test coverage.',
    technologies: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Prisma'],
    portfolioValue: 'Very High',
    status: 'Not Started'
  },
  {
    id: 'proj-5',
    title: 'HealthTech Mobile App Design System & Prototype',
    careerSlug: 'ui-ux-designer',
    difficulty: 'Intermediate',
    skillsPracticed: ['Figma', 'User Research & Testing', 'Design Systems', 'Web Accessibility (WCAG)'],
    estimatedDuration: '3 weeks',
    description: 'A comprehensive design system for a telemedicine mobile application. Includes accessible color ramps (WCAG AAA), 50+ auto-layout components with variable modes, and high-fidelity prototype flows.',
    expectedOutcome: 'Published Figma Community design system and interactive prototype tested with 8 real user interviews.',
    technologies: ['Figma', 'Maze Testing', 'FigJam'],
    portfolioValue: 'Exceptional',
    status: 'Not Started'
  },
  {
    id: 'proj-6',
    title: 'Multi-Region Kubernetes & Terraform Infrastructure',
    careerSlug: 'cloud-engineer',
    difficulty: 'Advanced',
    skillsPracticed: ['AWS / Cloud Architecture', 'Terraform / IaC', 'Docker & Containers', 'Linux & Bash Scripting'],
    estimatedDuration: '4 weeks',
    description: 'Provision a fault-tolerant multi-region AWS infrastructure with Terraform, containing VPC peering, EKS cluster, ALB ingress, CloudWatch metrics, and automated secret rotation.',
    expectedOutcome: 'Modular open-source Terraform repository with automated zero-downtime rolling deploys.',
    technologies: ['AWS', 'Terraform', 'Kubernetes', 'Docker', 'GitHub Actions'],
    portfolioValue: 'Very High',
    status: 'Not Started'
  },
  {
    id: 'proj-7',
    title: 'B2B SaaS Growth Funnel & SEO Optimization Sprint',
    careerSlug: 'digital-marketer',
    difficulty: 'Beginner',
    skillsPracticed: ['SEO & Keyword Strategy', 'Google Analytics 4 (GA4)', 'A/B Testing & CRO', 'Copywriting & Content Strategy'],
    estimatedDuration: '2 weeks',
    description: 'Execute an end-to-end audit on a SaaS landing page: analyze keyword search volume, rewrite hero value proposition copy, configure GA4 custom event tracking, and run a 14-day conversion rate test.',
    expectedOutcome: 'A case study report showing a 28% increase in trial signup conversion and +15 ranking positions for targeted keywords.',
    technologies: ['Google Analytics 4', 'Ahrefs / SEMrush', 'Google Optimize / VWO'],
    portfolioValue: 'High',
    status: 'Not Started'
  },
  {
    id: 'proj-8',
    title: 'SIEM Incident Detection & Threat Hunting Lab',
    careerSlug: 'cybersecurity-analyst',
    difficulty: 'Intermediate',
    skillsPracticed: ['SIEM & Threat Monitoring', 'Network Security & Protocols', 'Incident Response & Forensics'],
    estimatedDuration: '3 weeks',
    description: 'Configure a virtual security operations lab running Splunk. Ingest real-world PCAP attack captures (brute force, SQL injection, privilege escalation), construct custom SPL detection alerts, and generate incident triage reports.',
    expectedOutcome: 'Documented threat hunting report with custom SPL queries and remediation playbooks.',
    technologies: ['Splunk', 'Wireshark', 'Suricata IDS', 'Ubuntu Linux'],
    portfolioValue: 'Very High',
    status: 'Not Started'
  }
];
