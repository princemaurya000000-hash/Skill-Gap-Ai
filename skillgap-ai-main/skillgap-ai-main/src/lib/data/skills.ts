import { SkillDetailInfo, ProficiencyLevel } from '@/types';

export const SKILL_DETAILS_MAP: Record<string, Omit<SkillDetailInfo, 'currentLevel' | 'targetLevel'>> = {
  'SQL': {
    name: 'SQL',
    category: 'Technical Skills',
    whyItMatters: 'SQL is the universal query language of data. Every data analyst, engineer, and product leader relies on SQL to query relational databases, perform aggregations, analyze user retention, and build data pipelines.',
    prerequisites: ['Basic relational database concepts', 'Spreadsheet logic (filtering/tables)'],
    estimatedLearningTime: '4 - 6 weeks (10-15 hrs/week)',
    recommendedResources: [
      { title: 'The Complete SQL Bootcamp', type: 'Course', url: 'https://udemy.com', provider: 'Udemy', level: 'Beginner to Advanced' },
      { title: 'Mode Analytics Interactive SQL Tutorial', type: 'Documentation & Labs', url: 'https://mode.com/sql-tutorial', provider: 'Mode', level: 'Intermediate' },
      { title: 'Alex The Analyst SQL Playlist', type: 'Video Series', url: 'https://youtube.com', provider: 'YouTube', level: 'All Levels' }
    ],
    practiceExercises: [
      { title: 'Cohort Retention Calculation', description: 'Write a SQL query using window functions and CTEs to calculate monthly customer retention cohorts over 12 months.', timeEstimate: '2 hours' },
      { title: 'Running Totals and Moving Averages', description: 'Calculate 7-day moving averages of daily revenue using OVER(PARTITION BY ... ORDER BY ... ROWS BETWEEN).', timeEstimate: '1.5 hours' },
      { title: 'Recursive CTE Organizational Hierarchy', description: 'Query an employee table to generate an indented organizational chart with management levels.', timeEstimate: '2.5 hours' }
    ],
    projectIdeas: [
      { title: 'E-commerce Revenue & Churn SQL Pipeline', difficulty: 'Intermediate', description: 'Analyze 500,000 retail transactions to compute customer lifetime value (CLV), purchase latency, and refund trends.' },
      { title: 'Hospital Patient Readmission Query Engine', difficulty: 'Advanced', description: 'Identify clinical trends leading to 30-day readmissions with multi-table joins and data cleaning queries.' }
    ],
    interviewQuestions: [
      {
        question: 'What is the exact difference between WHERE and HAVING, and how does the query execution order affect them?',
        hint: 'Think about when row filtering occurs relative to the GROUP BY aggregation step.',
        sampleAnswer: 'WHERE filters individual records before any grouping or aggregation takes place. HAVING filters grouped rows after the GROUP BY clause and aggregate functions (like SUM, COUNT, AVG) have been calculated. In execution order: FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY.'
      },
      {
        question: 'Explain the difference between ROW_NUMBER(), RANK(), and DENSE_RANK() with an example.',
        hint: 'Consider what happens when two rows share the identical value.',
        sampleAnswer: 'ROW_NUMBER() assigns a unique sequential integer to each row regardless of ties (1, 2, 3, 4). RANK() gives identical values the same rank, skipping subsequent numbers (1, 2, 2, 4). DENSE_RANK() gives identical values the same rank without skipping (1, 2, 2, 3).'
      }
    ]
  },
  'Python': {
    name: 'Python',
    category: 'Technical Skills',
    whyItMatters: 'Python is the #1 language for data science, machine learning, AI automation, and backend API engineering. Its rich ecosystem (Pandas, PyTorch, FastAPI) makes it indispensable for modern tech roles.',
    prerequisites: ['Basic programming syntax / logical flow', 'Command line basics'],
    estimatedLearningTime: '6 - 8 weeks (12 hrs/week)',
    recommendedResources: [
      { title: 'Python for Data Analysis (Wes McKinney)', type: 'Book', url: 'https://wesmckinney.com/book/', provider: "O'Reilly", level: 'Intermediate' },
      { title: 'Corey Schafer Python Series', type: 'Video Series', url: 'https://youtube.com', provider: 'YouTube', level: 'Beginner to Advanced' },
      { title: 'Automate the Boring Stuff with Python', type: 'Course & Book', url: 'https://automatetheboringstuff.com', provider: 'Al Sweigart', level: 'Beginner' }
    ],
    practiceExercises: [
      { title: 'Automated Web Scraper with Rate Limiting', description: 'Scrape tech job postings using BeautifulSoup with polite user-agent delays and error handling.', timeEstimate: '3 hours' },
      { title: 'Data Cleaning Script in Pandas', description: 'Clean a messy dataset containing nulls, mixed date formats, and duplicate records into standardized Parquet format.', timeEstimate: '2 hours' }
    ],
    projectIdeas: [
      { title: 'Automated Stock Portfolio Rebalancer', difficulty: 'Intermediate', description: 'Pulls stock price feeds via Yahoo Finance API and calculates optimal target allocations based on volatility metrics.' },
      { title: 'FastAPI Microservice with Background Tasks', difficulty: 'Advanced', description: 'High-performance REST API with JWT auth, Redis caching, and async email dispatch.' }
    ],
    interviewQuestions: [
      {
        question: 'How does Python manage memory, and what is the role of the GIL (Global Interpreter Lock)?',
        hint: 'Mention reference counting, generational garbage collection, and single-thread execution in CPython.',
        sampleAnswer: 'CPython manages memory primarily via reference counting supplemented by a cyclic garbage collector that detects reference cycles. The GIL is a mutex that prevents multiple native threads from executing Python bytecodes at once in CPython, safeguarding thread safety for object management.'
      }
    ]
  },
  'Power BI': {
    name: 'Power BI',
    category: 'Tools & Technologies',
    whyItMatters: 'Power BI is Microsoft’s enterprise business intelligence standard. It connects to hundreds of data sources, allowing analysts to model star schemas, compute advanced DAX, and deliver executive dashboards.',
    prerequisites: ['Excel formulas', 'Data modeling fundamentals'],
    estimatedLearningTime: '3 - 5 weeks (10 hrs/week)',
    recommendedResources: [
      { title: 'Microsoft Certified: Power BI Data Analyst (PL-300)', type: 'Certification Course', url: 'https://learn.microsoft.com', provider: 'Microsoft Learn', level: 'Intermediate' },
      { title: 'Guy in a Cube Power BI Deep Dives', type: 'Video Channel', url: 'https://youtube.com', provider: 'YouTube', level: 'All Levels' }
    ],
    practiceExercises: [
      { title: 'DAX Time Intelligence Calculations', description: 'Create Year-to-Date (YTD), Prior Year (PY), and Year-over-Year Growth (YoY%) measures using CALCULATE and SAMEPERIODLASTYEAR.', timeEstimate: '2 hours' }
    ],
    projectIdeas: [
      { title: 'Executive SaaS Financial Dashboard', difficulty: 'Intermediate', description: 'A polished, interactive 3-page dashboard tracking ARR, Churn, CAC Payback, and cohort retention.' }
    ],
    interviewQuestions: [
      {
        question: 'What is Context Transition in DAX and when does it happen?',
        hint: 'Row context transforming into equivalent filter context.',
        sampleAnswer: 'Context transition occurs when a row context is converted into an equivalent filter context. This is automatically invoked whenever CALCULATE() or CALCULATETABLE() is evaluated inside a row context (like an iterator function like SUMX or in a calculated column).'
      }
    ]
  },
  'Excel': {
    name: 'Excel',
    category: 'Tools & Technologies',
    whyItMatters: 'Excel remains the universal communication medium in corporate business. Advanced modeling, Power Query transformations, and dynamic arrays allow rapid exploratory analysis.',
    prerequisites: ['Basic computer skills'],
    estimatedLearningTime: '2 - 3 weeks (8 hrs/week)',
    recommendedResources: [
      { title: 'Excel Is Fun: Modern Excel & Power Query', type: 'Video Tutorial', url: 'https://youtube.com', provider: 'YouTube', level: 'Beginner to Advanced' }
    ],
    practiceExercises: [
      { title: 'Dynamic Array Financial Model', description: 'Build a dynamic 3-statement model using XLOOKUP, FILTER, UNIQUE, and LET functions.', timeEstimate: '2.5 hours' }
    ],
    projectIdeas: [
      { title: 'Startup Operating Budget Model', difficulty: 'Intermediate', description: 'Comprehensive headcount planning, burn-rate projector, and scenario toggle (Worst/Base/Best).' }
    ],
    interviewQuestions: [
      {
        question: 'Explain why XLOOKUP is preferred over VLOOKUP and INDEX-MATCH.',
        hint: 'Left lookup, column insertion resilience, default exact match, speed.',
        sampleAnswer: 'XLOOKUP defaults to exact match, can search to the left or right, is resilient against inserted or deleted columns because it references ranges directly rather than hardcoded column indices, and supports reverse search and wildcard matching natively.'
      }
    ]
  },
  'TypeScript / JavaScript': {
    name: 'TypeScript / JavaScript',
    category: 'Technical Skills',
    whyItMatters: 'TypeScript is the industry standard for scalable web and full-stack software. It brings compile-time type safety, developer productivity, and refactoring confidence to JavaScript.',
    prerequisites: ['Basic HTML/CSS', 'Programming logic'],
    estimatedLearningTime: '6 - 8 weeks (12 hrs/week)',
    recommendedResources: [
      { title: 'Total TypeScript by Matt Pocock', type: 'Interactive Course', url: 'https://totaltypescript.com', provider: 'Total TypeScript', level: 'Intermediate to Advanced' },
      { title: 'TypeScript Official Handbook', type: 'Documentation', url: 'https://typescriptlang.org', provider: 'Microsoft', level: 'All Levels' }
    ],
    practiceExercises: [
      { title: 'Generic Type Utilities', description: 'Implement custom versions of Partial<T>, Pick<T, K>, and a deep Readonly<T> using mapped types and conditional types.', timeEstimate: '2 hours' }
    ],
    projectIdeas: [
      { title: 'End-to-End Type-Safe SaaS App', difficulty: 'Advanced', description: 'Full stack Next.js application with tRPC/Server Actions, Zod validation, and Prisma ORM.' }
    ],
    interviewQuestions: [
      {
        question: 'What is the difference between type aliases and interfaces in TypeScript?',
        hint: 'Declaration merging, primitives, unions.',
        sampleAnswer: 'Interfaces support declaration merging (multiple declarations of the same interface combine) and are ideal for defining object shapes and OOP classes. Types can declare primitives, unions, tuples, and complex conditional mapped types, but cannot be reopened once defined.'
      }
    ]
  },
  'React': {
    name: 'React',
    category: 'Tools & Technologies',
    whyItMatters: 'React powers the majority of modern web applications. Component architecture, hooks, virtual DOM reconciliation, and modern server components define frontend engineering today.',
    prerequisites: ['JavaScript ES6+', 'HTML5/CSS3'],
    estimatedLearningTime: '4 - 6 weeks (12 hrs/week)',
    recommendedResources: [
      { title: 'React.dev Official Interactive Docs', type: 'Documentation', url: 'https://react.dev', provider: 'React Team', level: 'All Levels' },
      { title: 'Epic React by Kent C. Dodds', type: 'Course', url: 'https://epicreact.dev', provider: 'EpicWeb', level: 'Advanced' }
    ],
    practiceExercises: [
      { title: 'Custom Undo/Redo Hook', description: 'Build a useHistory hook with past/present/future state stacks supporting undo, redo, and keyboard shortcuts.', timeEstimate: '2 hours' }
    ],
    projectIdeas: [
      { title: 'Real-time Kanban Collaboration Board', difficulty: 'Intermediate', description: 'Drag-and-drop task board with optimistic UI updates and local persistence.' }
    ],
    interviewQuestions: [
      {
        question: 'When should you use useMemo and useCallback, and what are their trade-offs?',
        hint: 'Referential equality, re-renders, and premature optimization overhead.',
        sampleAnswer: 'useMemo caches computed values to avoid heavy recalculations during re-renders. useCallback caches function references to preserve referential equality when passed to memoized children (React.memo). They should not be used indiscriminately because creating the closures and comparison arrays has overhead.'
      }
    ]
  },
  'Prompt Engineering & LLMs': {
    name: 'Prompt Engineering & LLMs',
    category: 'Technical Skills',
    whyItMatters: 'Harnessing generative AI models via system prompting, function calling, few-shot examples, and chain-of-thought is the core requirement for building modern AI products.',
    prerequisites: ['Basic Python or API familiarity', 'Language precision'],
    estimatedLearningTime: '3 - 4 weeks (10 hrs/week)',
    recommendedResources: [
      { title: 'Anthropic & OpenAI Prompt Engineering Guides', type: 'Guide', url: 'https://docs.anthropic.com', provider: 'Anthropic', level: 'Intermediate' },
      { title: 'DeepLearning.AI: Prompt Engineering for Developers', type: 'Course', url: 'https://deeplearning.ai', provider: 'Andrew Ng', level: 'Beginner' }
    ],
    practiceExercises: [
      { title: 'Reliable JSON Output Generator', description: 'Design a system prompt and schema constraint that produces 100% valid JSON with zero Markdown boilerplate across multiple LLM providers.', timeEstimate: '1.5 hours' }
    ],
    projectIdeas: [
      { title: 'Autonomous Code Review Bot', difficulty: 'Intermediate', description: 'An agent that ingests git diffs, analyzes security vulnerabilities, and comments inline suggestions.' }
    ],
    interviewQuestions: [
      {
        question: 'What is the Difference between Zero-Shot, Few-Shot, and Chain-of-Thought Prompting?',
        hint: 'Context examples and intermediate reasoning steps.',
        sampleAnswer: 'Zero-shot gives the model a direct instruction with no examples. Few-shot includes 2-5 input-output pairs to calibrate tone and format. Chain-of-Thought explicitly instructs the model to break the problem into intermediate reasoning steps before providing the final answer, dramatically reducing logical errors.'
      }
    ]
  },
  'Vector Databases & RAG': {
    name: 'Vector Databases & RAG',
    category: 'Tools & Technologies',
    whyItMatters: 'RAG (Retrieval-Augmented Generation) connects LLMs to proprietary private data without retraining. Vector databases store dense embeddings to enable lightning-fast semantic similarity search.',
    prerequisites: ['Python basics', 'Embeddings concept', 'SQL basics'],
    estimatedLearningTime: '4 - 6 weeks (12 hrs/week)',
    recommendedResources: [
      { title: 'Pinecone Vector Database Architecture Guide', type: 'Documentation', url: 'https://pinecone.io/learn', provider: 'Pinecone', level: 'Intermediate' }
    ],
    practiceExercises: [
      { title: 'Chunking Strategy Benchmark', description: 'Compare fixed-size chunking vs semantic sentence window chunking on technical documentation retrieval accuracy.', timeEstimate: '2.5 hours' }
    ],
    projectIdeas: [
      { title: 'Enterprise Document Q&A with pgvector', difficulty: 'Advanced', description: 'Full-stack application ingesting PDFs, storing embeddings in PostgreSQL with pgvector, and generating cited answers.' }
    ],
    interviewQuestions: [
      {
        question: 'How do you prevent hallucinations in a RAG pipeline?',
        hint: 'Reranking, strict system instructions, confidence scoring, cite-only constraints.',
        sampleAnswer: 'Techniques include: using reciprocal rank fusion / cross-encoder rerankers to ensure top context relevance; setting strict system prompt instructions that disallow answering outside provided context; enforcing source document citations; and employing secondary verification evals.'
      }
    ]
  },
  'Figma': {
    name: 'Figma',
    category: 'Tools & Technologies',
    whyItMatters: 'Figma is the collaborative interface design standard across product teams worldwide, bridging product managers, designers, and frontend engineers.',
    prerequisites: ['Visual design basics', 'Wireframing'],
    estimatedLearningTime: '3 - 5 weeks (10 hrs/week)',
    recommendedResources: [
      { title: 'Figma Academy by Ridd', type: 'Course', url: 'https://figma.academy', provider: 'Figma Academy', level: 'Advanced' }
    ],
    practiceExercises: [
      { title: 'Responsive Auto-Layout Dashboard Shell', description: 'Create a responsive desktop & mobile dashboard layout using flex wrap, nested auto-layout, and min/max constraints.', timeEstimate: '2 hours' }
    ],
    projectIdeas: [
      { title: 'Complete SaaS Design System', difficulty: 'Advanced', description: 'Tokens for typography, spacing, elevations, 40+ interactive components, and light/dark modes.' }
    ],
    interviewQuestions: [
      {
        question: 'How do Design Tokens and Figma Variables streamline developer handoff?',
        hint: 'Single source of truth for semantic colors, spacing, and multi-theme consistency.',
        sampleAnswer: 'Design tokens provide semantic abstractions (e.g., color-surface-elevated instead of #FFFFFF). In Figma, Variables allow binding these tokens directly to component properties, enabling instant switching between light/dark themes and letting developers inspect token names that directly map to Tailwind or CSS classes.'
      }
    ]
  }
};

export function getSkillDetail(skillName: string, userLevel?: ProficiencyLevel, targetLevel?: ProficiencyLevel): SkillDetailInfo {
  const generic = SKILL_DETAILS_MAP[skillName] || {
    name: skillName,
    category: 'Technical Skills',
    whyItMatters: `${skillName} is a high-demand skill essential for industry-standard workflows, efficiency, and architectural reliability in your target career.`,
    prerequisites: ['Fundamental problem-solving', 'Industry basics'],
    estimatedLearningTime: '3 - 5 weeks (10 hrs/week)',
    recommendedResources: [
      { title: `Mastering ${skillName} in Practice`, type: 'Interactive Guide', url: 'https://coursera.org', provider: 'Industry Standard', level: 'Comprehensive' },
      { title: `${skillName} Official Documentation & Specs`, type: 'Documentation', url: 'https://devdocs.io', provider: 'Official Source', level: 'All Levels' }
    ],
    practiceExercises: [
      { title: `${skillName} Core Competency Exercise`, description: `Hands-on practical implementation demonstrating intermediate proficiency in ${skillName}.`, timeEstimate: '2 hours' }
    ],
    projectIdeas: [
      { title: `End-to-End ${skillName} Showcase Project`, difficulty: 'Intermediate', description: `Design and publish a portfolio-grade project utilizing ${skillName} to solve real-world problems.` }
    ],
    interviewQuestions: [
      {
        question: `How does ${skillName} improve workflow efficiency and scalability in production environments?`,
        hint: 'Focus on maintainability, performance, and best practices.',
        sampleAnswer: `In production, ${skillName} standardizes development, minimizes errors, accelerates iteration speed, and ensures cross-functional compatibility across teams.`
      }
    ]
  };

  return {
    ...generic,
    currentLevel: userLevel || 'Beginner',
    targetLevel: targetLevel || 'Advanced'
  };
}
