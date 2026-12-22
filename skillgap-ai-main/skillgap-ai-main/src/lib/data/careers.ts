import { Career } from '@/types';

export const INITIAL_CAREERS: Career[] = [
  {
    id: 'car-1',
    slug: 'data-analyst',
    title: 'Data Analyst',
    category: 'Data & Analytics',
    description: 'Transform complex data into actionable business insights using SQL, statistical modeling, Python, and interactive BI dashboards.',
    difficulty: 'Intermediate',
    avgLearningTimeMonths: 4,
    avgSalary: '$85,000 - $115,000',
    jobGrowthRate: '+23% (Much faster than average)',
    roadmapOverview: [
      'Master SQL queries, joins, and window functions',
      'Learn exploratory data analysis in Python / Pandas',
      'Build dynamic executive dashboards in Power BI or Tableau',
      'Develop business acumen, KPI metrics, and presentation skills'
    ],
    skills: [
      { skillName: 'SQL', category: 'Technical Skills', requiredLevel: 'Advanced', priority: 'Critical', importanceWeight: 5, description: 'Complex queries, CTEs, window functions, and schema optimization.' },
      { skillName: 'Python', category: 'Technical Skills', requiredLevel: 'Intermediate', priority: 'High', importanceWeight: 4, description: 'Pandas, NumPy, and data manipulation scripts.' },
      { skillName: 'Power BI', category: 'Tools & Technologies', requiredLevel: 'Advanced', priority: 'High', importanceWeight: 4, description: 'DAX expressions, data modeling, and KPI visual reports.' },
      { skillName: 'Excel', category: 'Tools & Technologies', requiredLevel: 'Advanced', priority: 'Medium', importanceWeight: 3, description: 'Pivot tables, XLOOKUP, power query, and financial modeling.' },
      { skillName: 'Statistics & Probability', category: 'Domain Knowledge', requiredLevel: 'Intermediate', priority: 'High', importanceWeight: 4, description: 'Hypothesis testing, distributions, A/B testing fundamentals.' },
      { skillName: 'Data Storytelling', category: 'Soft Skills', requiredLevel: 'Advanced', priority: 'High', importanceWeight: 4, description: 'Translating raw numbers into executive business narratives.' },
      { skillName: 'Business Acumen', category: 'Domain Knowledge', requiredLevel: 'Intermediate', priority: 'Medium', importanceWeight: 3, description: 'Understanding unit economics, churn, CLV, and operational metrics.' },
      { skillName: 'Tableau', category: 'Tools & Technologies', requiredLevel: 'Intermediate', priority: 'Medium', importanceWeight: 3, description: 'Visual analytics, calculated fields, and dashboard sharing.' }
    ]
  },
  {
    id: 'car-2',
    slug: 'software-developer',
    title: 'Software Developer',
    category: 'Engineering',
    description: 'Build robust, scalable software applications and services using modern programming languages, system architecture, and version control.',
    difficulty: 'Intermediate',
    avgLearningTimeMonths: 6,
    avgSalary: '$95,000 - $140,000',
    jobGrowthRate: '+25% (Rapid Growth)',
    roadmapOverview: [
      'Master core programming concepts and Data Structures & Algorithms',
      'Develop full-stack web applications with modern frameworks',
      'Implement RESTful APIs, database design, and ORMs',
      'Deploy applications with Docker, CI/CD, and automated tests'
    ],
    skills: [
      { skillName: 'TypeScript / JavaScript', category: 'Technical Skills', requiredLevel: 'Advanced', priority: 'Critical', importanceWeight: 5, description: 'Modern ES6+, async/await, typing patterns, and ecosystem.' },
      { skillName: 'Data Structures & Algorithms', category: 'Technical Skills', requiredLevel: 'Advanced', priority: 'Critical', importanceWeight: 5, description: 'Time/space complexity, arrays, trees, graphs, and dynamic programming.' },
      { skillName: 'React', category: 'Tools & Technologies', requiredLevel: 'Advanced', priority: 'High', importanceWeight: 4, description: 'State management, hooks, component lifecycle, and SSR patterns.' },
      { skillName: 'Node.js', category: 'Tools & Technologies', requiredLevel: 'Intermediate', priority: 'High', importanceWeight: 4, description: 'Express/Fastify, REST APIs, authentication, and event loop.' },
      { skillName: 'SQL / Databases', category: 'Technical Skills', requiredLevel: 'Intermediate', priority: 'High', importanceWeight: 4, description: 'Relational data modeling, indexing, and PostgreSQL/MySQL queries.' },
      { skillName: 'Git & Version Control', category: 'Tools & Technologies', requiredLevel: 'Advanced', priority: 'Critical', importanceWeight: 4, description: 'Branching, rebasing, merge conflict resolution, and PR reviews.' },
      { skillName: 'System Architecture', category: 'Domain Knowledge', requiredLevel: 'Intermediate', priority: 'Medium', importanceWeight: 3, description: 'Microservices vs monoliths, caching, load balancing basics.' },
      { skillName: 'Code Review & Collaboration', category: 'Soft Skills', requiredLevel: 'Advanced', priority: 'High', importanceWeight: 3, description: 'Effective PR feedback, agile sprint planning, and pair programming.' }
    ]
  },
  {
    id: 'car-3',
    slug: 'ai-engineer',
    title: 'AI Engineer',
    category: 'Artificial Intelligence',
    description: 'Design and deploy production-grade Large Language Model (LLM) agents, RAG pipelines, fine-tuned models, and intelligent automated workflows.',
    difficulty: 'Advanced',
    avgLearningTimeMonths: 8,
    avgSalary: '$135,000 - $190,000',
    jobGrowthRate: '+38% (Explosive Growth)',
    roadmapOverview: [
      'Deep dive into Python, vector embeddings, and LLM APIs',
      'Construct Retrieval-Augmented Generation (RAG) architectures with Vector DBs',
      'Implement multi-agent autonomous frameworks and function calling',
      'Optimize latency, token economics, evals, and enterprise deployment'
    ],
    skills: [
      { skillName: 'Python', category: 'Technical Skills', requiredLevel: 'Advanced', priority: 'Critical', importanceWeight: 5, description: 'Object-oriented Python, async programming, PyTorch basics.' },
      { skillName: 'Prompt Engineering & LLMs', category: 'Technical Skills', requiredLevel: 'Advanced', priority: 'Critical', importanceWeight: 5, description: 'Context window management, structured outputs, few-shot prompting.' },
      { skillName: 'Vector Databases & RAG', category: 'Tools & Technologies', requiredLevel: 'Advanced', priority: 'Critical', importanceWeight: 5, description: 'Pinecone, pgvector, hybrid search, chunking strategies, embeddings.' },
      { skillName: 'LangChain / LlamaIndex', category: 'Tools & Technologies', requiredLevel: 'Advanced', priority: 'High', importanceWeight: 4, description: 'Agentic orchestration, document loaders, tools routing.' },
      { skillName: 'AI Model Evaluation & Benchmarks', category: 'Domain Knowledge', requiredLevel: 'Intermediate', priority: 'High', importanceWeight: 4, description: 'RAG triad evals, hallucination detection, latency and cost profiling.' },
      { skillName: 'API Design & FastAPIs', category: 'Technical Skills', requiredLevel: 'Intermediate', priority: 'High', importanceWeight: 4, description: 'Streaming SSE endpoints, WebSockets, rate limiting, and auth.' },
      { skillName: 'Critical Problem Solving', category: 'Soft Skills', requiredLevel: 'Advanced', priority: 'High', importanceWeight: 3, description: 'Debugging probabilistic non-deterministic outputs and edge cases.' }
    ]
  },
  {
    id: 'car-4',
    slug: 'data-scientist',
    title: 'Data Scientist',
    category: 'Data & Analytics',
    description: 'Extract statistical patterns, engineer predictive machine learning algorithms, and validate scientific hypotheses from raw unstructured datasets.',
    difficulty: 'Advanced',
    avgLearningTimeMonths: 7,
    avgSalary: '$120,000 - $165,000',
    jobGrowthRate: '+28% (High Growth)',
    roadmapOverview: [
      'Applied mathematics, multivariable calculus, and linear algebra',
      'Scikit-learn, supervised and unsupervised machine learning models',
      'Feature engineering, model validation, cross-validation, and ROC-AUC',
      'Production ML pipelines and model monitoring'
    ],
    skills: [
      { skillName: 'Python / Scikit-Learn', category: 'Technical Skills', requiredLevel: 'Advanced', priority: 'Critical', importanceWeight: 5, description: 'Supervised classification, regression, random forests, XGBoost.' },
      { skillName: 'Statistics & Hypothesis Testing', category: 'Domain Knowledge', requiredLevel: 'Advanced', priority: 'Critical', importanceWeight: 5, description: 'Bayesian vs Frequentist, p-values, ANOVA, regression diagnostics.' },
      { skillName: 'SQL', category: 'Technical Skills', requiredLevel: 'Advanced', priority: 'High', importanceWeight: 4, description: 'Window aggregation, cohorts, complex feature extraction.' },
      { skillName: 'Data Cleaning & Preprocessing', category: 'Technical Skills', requiredLevel: 'Advanced', priority: 'High', importanceWeight: 4, description: 'Missing imputation, outlier detection, scaling, encoding.' },
      { skillName: 'Deep Learning (PyTorch/TF)', category: 'Technical Skills', requiredLevel: 'Intermediate', priority: 'Medium', importanceWeight: 3, description: 'Neural networks, CNNs, transformers basics.' },
      { skillName: 'Business Stakeholder Alignment', category: 'Soft Skills', requiredLevel: 'Advanced', priority: 'High', importanceWeight: 4, description: 'Aligning technical metrics (F1, MSE) with revenue impact.' }
    ]
  },
  {
    id: 'car-5',
    slug: 'ui-ux-designer',
    title: 'UI/UX Designer',
    category: 'Design & Product',
    description: 'Design intuitive, accessible, and delightful digital interfaces through user research, wireframing, interactive prototyping, and design systems.',
    difficulty: 'Beginner',
    avgLearningTimeMonths: 4,
    avgSalary: '$85,000 - $125,000',
    jobGrowthRate: '+16% (Above average)',
    roadmapOverview: [
      'Master Figma components, auto-layout, tokens, and design systems',
      'Learn user research, user journey mapping, and empathy interviews',
      'Accessibility (WCAG 2.2), typography, color contrast, and micro-interactions',
      'Usability testing, handoff documentation, and developer pairing'
    ],
    skills: [
      { skillName: 'Figma', category: 'Tools & Technologies', requiredLevel: 'Expert', priority: 'Critical', importanceWeight: 5, description: 'Auto layout, variables, component variants, interactive prototypes.' },
      { skillName: 'User Research & Testing', category: 'Domain Knowledge', requiredLevel: 'Advanced', priority: 'Critical', importanceWeight: 5, description: 'Moderated interviews, tree testing, heuristic evaluations.' },
      { skillName: 'Information Architecture', category: 'Domain Knowledge', requiredLevel: 'Advanced', priority: 'High', importanceWeight: 4, description: 'Sitemaps, user flows, mental models, navigation taxonomy.' },
      { skillName: 'Design Systems', category: 'Tools & Technologies', requiredLevel: 'Advanced', priority: 'High', importanceWeight: 4, description: 'Scalable typography scales, atomic design tokens, documentation.' },
      { skillName: 'Web Accessibility (WCAG)', category: 'Technical Skills', requiredLevel: 'Intermediate', priority: 'High', importanceWeight: 4, description: 'Screen reader flow, contrast ratios, focus rings, keyboard traps.' },
      { skillName: 'Empathy & Communication', category: 'Soft Skills', requiredLevel: 'Expert', priority: 'High', importanceWeight: 4, description: 'Advocating for user needs against commercial or technical constraints.' }
    ]
  },
  {
    id: 'car-6',
    slug: 'product-manager',
    title: 'Product Manager',
    category: 'Design & Product',
    description: 'Lead cross-functional teams to discover user problems, define feature roadmaps, prioritize backlogs, and launch high-impact tech products.',
    difficulty: 'Intermediate',
    avgLearningTimeMonths: 5,
    avgSalary: '$110,000 - $160,000',
    jobGrowthRate: '+19% (Fast Growth)',
    roadmapOverview: [
      'Product discovery methodologies and continuous user interview loops',
      'Writing crisp PRDs (Product Requirement Docs) and user stories',
      'Sprint prioritization frameworks (RICE, MoSCoW, Kano Model)',
      'Metrics tracking (North Star, retention cohorts, funnels)'
    ],
    skills: [
      { skillName: 'Product Strategy & Roadmapping', category: 'Domain Knowledge', requiredLevel: 'Advanced', priority: 'Critical', importanceWeight: 5, description: 'Aligning business OKRs with iterative release schedules.' },
      { skillName: 'User Story & PRD Writing', category: 'Domain Knowledge', requiredLevel: 'Advanced', priority: 'Critical', importanceWeight: 5, description: 'Clear acceptance criteria, edge case enumeration, scope containment.' },
      { skillName: 'Data Analytics & Product Metrics', category: 'Technical Skills', requiredLevel: 'Intermediate', priority: 'High', importanceWeight: 4, description: 'Mixpanel, Amplitude, PostHog, funnel drop-off analysis.' },
      { skillName: 'Agile & Scrum Methodologies', category: 'Tools & Technologies', requiredLevel: 'Advanced', priority: 'High', importanceWeight: 4, description: 'Backlog grooming, sprint planning, retrospectives.' },
      { skillName: 'Cross-functional Leadership', category: 'Soft Skills', requiredLevel: 'Expert', priority: 'Critical', importanceWeight: 5, description: 'Influence without authority across engineering, sales, and design.' },
      { skillName: 'Competitive Market Analysis', category: 'Domain Knowledge', requiredLevel: 'Intermediate', priority: 'Medium', importanceWeight: 3, description: 'TAM calculation, competitor teardowns, positioning.' }
    ]
  },
  {
    id: 'car-7',
    slug: 'cloud-engineer',
    title: 'Cloud Engineer',
    category: 'Infrastructure & Cloud',
    description: 'Architect, automate, and maintain resilient cloud infrastructure on AWS, Azure, or GCP using Infrastructure-as-Code and containerization.',
    difficulty: 'Advanced',
    avgLearningTimeMonths: 6,
    avgSalary: '$115,000 - $155,000',
    jobGrowthRate: '+27% (Very High Growth)',
    roadmapOverview: [
      'Master Linux system administration, networking, and security',
      'AWS core services (VPC, EC2, S3, IAM, ECS, RDS, CloudWatch)',
      'Infrastructure as Code (Terraform, CloudFormation)',
      'Container orchestration with Docker and Kubernetes'
    ],
    skills: [
      { skillName: 'AWS / Cloud Architecture', category: 'Tools & Technologies', requiredLevel: 'Advanced', priority: 'Critical', importanceWeight: 5, description: 'Multi-AZ architecture, IAM least-privilege, VPC peering, Route53.' },
      { skillName: 'Terraform / IaC', category: 'Technical Skills', requiredLevel: 'Advanced', priority: 'Critical', importanceWeight: 5, description: 'State management, reusable modules, workspaces, plan drift.' },
      { skillName: 'Linux & Bash Scripting', category: 'Technical Skills', requiredLevel: 'Advanced', priority: 'High', importanceWeight: 4, description: 'Systemd, permissions, sed/awk, network diagnostics, SSH hardening.' },
      { skillName: 'Docker & Containers', category: 'Tools & Technologies', requiredLevel: 'Advanced', priority: 'High', importanceWeight: 4, description: 'Multi-stage builds, rootless containers, microservice networking.' },
      { skillName: 'CI/CD Pipelines (GitHub Actions)', category: 'Tools & Technologies', requiredLevel: 'Intermediate', priority: 'High', importanceWeight: 4, description: 'Automated testing, linting, deployment workflows.' },
      { skillName: 'Cloud Security & Compliance', category: 'Domain Knowledge', requiredLevel: 'Intermediate', priority: 'High', importanceWeight: 4, description: 'KMS encryption at rest/transit, vulnerability scanning.' }
    ]
  },
  {
    id: 'car-8',
    slug: 'cybersecurity-analyst',
    title: 'Cybersecurity Analyst',
    category: 'Security & Operations',
    description: 'Monitor enterprise systems, detect security threats, conduct vulnerability assessments, and protect data against cyber incidents.',
    difficulty: 'Advanced',
    avgLearningTimeMonths: 6,
    avgSalary: '$95,000 - $135,000',
    jobGrowthRate: '+32% (Skyrocketing Demand)',
    roadmapOverview: [
      'TCP/IP networking fundamentals, OSI model, and packet analysis',
      'SIEM tools (Splunk, Sentinel) and threat triage',
      'Vulnerability scanning, CVE assessment, and patch management',
      'Incident response lifecycle, digital forensics, and reporting'
    ],
    skills: [
      { skillName: 'Network Security & Protocols', category: 'Technical Skills', requiredLevel: 'Advanced', priority: 'Critical', importanceWeight: 5, description: 'Wireshark packet analysis, firewalls, IDS/IPS, DNS security.' },
      { skillName: 'SIEM & Threat Monitoring', category: 'Tools & Technologies', requiredLevel: 'Advanced', priority: 'Critical', importanceWeight: 5, description: 'Splunk queries, alert correlation, false-positive filtering.' },
      { skillName: 'Incident Response & Forensics', category: 'Domain Knowledge', requiredLevel: 'Intermediate', priority: 'High', importanceWeight: 4, description: 'NIST incident response framework, memory dump analysis.' },
      { skillName: 'Linux Administration', category: 'Technical Skills', requiredLevel: 'Intermediate', priority: 'High', importanceWeight: 4, description: 'Auditd, syslog inspection, user privileges, file integrity.' },
      { skillName: 'Security Certifications (CompTIA Security+)', category: 'Certifications', requiredLevel: 'Intermediate', priority: 'High', importanceWeight: 4, description: 'Industry-standard baseline security knowledge validation.' },
      { skillName: 'Clear Written Documentation', category: 'Soft Skills', requiredLevel: 'Advanced', priority: 'Medium', importanceWeight: 3, description: 'Post-mortem incident reports and compliance evidence.' }
    ]
  },
  {
    id: 'car-9',
    slug: 'business-analyst',
    title: 'Business Analyst',
    category: 'Business & Management',
    description: 'Bridge business objectives with technological capabilities by modeling operational processes, gathering requirements, and analyzing ROI.',
    difficulty: 'Intermediate',
    avgLearningTimeMonths: 4,
    avgSalary: '$80,000 - $110,000',
    jobGrowthRate: '+14% (Steady Growth)',
    roadmapOverview: [
      'Business process mapping (BPMN) and gap identification',
      'Requirements elicitation, stakeholder interviewing, and scope management',
      'Data analysis with Excel and basic SQL',
      'User acceptance testing (UAT) and change management'
    ],
    skills: [
      { skillName: 'Requirements Elicitation & BPMN', category: 'Domain Knowledge', requiredLevel: 'Advanced', priority: 'Critical', importanceWeight: 5, description: 'Documenting functional & non-functional requirements, process flowcharts.' },
      { skillName: 'Advanced Excel', category: 'Tools & Technologies', requiredLevel: 'Advanced', priority: 'High', importanceWeight: 4, description: 'Complex formulas, scenario manager, data tables, forecasting.' },
      { skillName: 'SQL Basics', category: 'Technical Skills', requiredLevel: 'Intermediate', priority: 'High', importanceWeight: 4, description: 'Extracting data for validation, joins, aggregations.' },
      { skillName: 'Stakeholder Management', category: 'Soft Skills', requiredLevel: 'Expert', priority: 'Critical', importanceWeight: 5, description: 'Navigating conflicting stakeholder priorities and executive signoffs.' },
      { skillName: 'Agile User Stories & JIRA', category: 'Tools & Technologies', requiredLevel: 'Intermediate', priority: 'Medium', importanceWeight: 3, description: 'Sprint backlog mapping and acceptance criteria verification.' }
    ]
  },
  {
    id: 'car-10',
    slug: 'digital-marketer',
    title: 'Digital Marketer',
    category: 'Marketing & Growth',
    description: 'Plan and execute omni-channel acquisition campaigns using SEO, PPC advertising, content strategy, email marketing, and conversion optimization.',
    difficulty: 'Beginner',
    avgLearningTimeMonths: 3,
    avgSalary: '$65,000 - $95,000',
    jobGrowthRate: '+10% (Stable)',
    roadmapOverview: [
      'Search Engine Optimization (SEO) & keyword strategy',
      'Paid advertising channels (Google Ads, Meta Ads, LinkedIn Ads)',
      'Web analytics (Google Analytics 4) and conversion rate optimization (CRO)',
      'Content marketing, email automation flows, and copy testing'
    ],
    skills: [
      { skillName: 'SEO & Keyword Strategy', category: 'Domain Knowledge', requiredLevel: 'Advanced', priority: 'Critical', importanceWeight: 5, description: 'On-page technical SEO, backlink strategy, search intent mapping.' },
      { skillName: 'Paid Media (PPC & Meta Ads)', category: 'Tools & Technologies', requiredLevel: 'Advanced', priority: 'Critical', importanceWeight: 5, description: 'Bid strategy, ROAS optimization, retargeting funnels.' },
      { skillName: 'Google Analytics 4 (GA4)', category: 'Tools & Technologies', requiredLevel: 'Advanced', priority: 'High', importanceWeight: 4, description: 'Custom events, attribution modeling, path exploration.' },
      { skillName: 'Copywriting & Content Strategy', category: 'Soft Skills', requiredLevel: 'Advanced', priority: 'High', importanceWeight: 4, description: 'High-converting ad copy, landing page headlines, email sequences.' },
      { skillName: 'A/B Testing & CRO', category: 'Domain Knowledge', requiredLevel: 'Intermediate', priority: 'Medium', importanceWeight: 3, description: 'Statistical confidence, multivariate testing, heatmaps.' }
    ]
  }
];
