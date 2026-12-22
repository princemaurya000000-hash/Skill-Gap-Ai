# SkillGap AI — AI-Powered Career Assessment & Intelligence Platform

> **"Discover Your Skill Gap. Build Your Future."**

SkillGap AI is a full-featured, modern SaaS application engineered to help tech professionals, career switchers, and students discover the precise gap between their current capabilities and their target tech role, generate a structured 4-phase learning roadmap, build portfolio projects, and chat 24/7 with a personalized AI Career Coach.

---

## 🌟 Key Features

### 1. High-Converting SaaS Landing Page
- **Hero Banner:** Compelling value proposition with live interactive dashboard mockup showing Current Skills (68%), Target Role (Data Analyst), Skill Gap (32%), and Skills to Learn.
- **3-Step "How It Works" Section:**
  1. *Tell Us About You* — Background, skills, or instant resume extraction.
  2. *AI Analyzes Your Skills* — Semantic matching across 5 core categories.
  3. *Get Your Roadmap* — 4-phase milestone timeline and project plan.
- **Feature Showcase & Social Proof:** Market benchmarks across 10+ tech roles, 50,000+ transitions mapped.

### 2. Multi-Step Skill Gap Assessment Wizard
- Progress indicator across 4 structured steps:
  1. Profile & Target Career Selection
  2. Technical Skills & Tools (interactive level selector: None, Beginner, Intermediate, Advanced, Expert)
  3. Soft Skills, Certifications & Recent Projects
  4. Review & AI Neural Analysis Trigger
- **Resume Upload Fast-Track:** Upload PDF, DOCX, or TXT files to autofill skills and experience automatically.

### 3. AI Skill Analysis Dashboard
- **Circular Progress Match Gauge:** Visual display of Overall Skill Match % and Skill Gap %.
- **Categorical Breakdown:** Progress meters for Technical Skills, Tools & Technologies, Domain Knowledge, and Soft Skills.
- **Skill-by-Skill Requirements Matrix:**
  - Skill name, Current Level, Required Level, Gap size, Priority, and Status Badges (*Strong*, *Moderate Gap*, *Major Gap*, *Critical Gap*).
- **Interactive Deep-Dive Modal:** Click any skill to inspect *Why this skill matters*, prerequisites, estimated hours, top courses/resources, practice drills, portfolio ideas, and interview questions.

### 4. Personalized 4-Phase Learning Roadmap
- **Phase 1 — Foundations:** Syntax drills and core principles.
- **Phase 2 — Core Skills:** Advanced queries, BI tools, and data modeling.
- **Phase 3 — Projects:** Real-world portfolio artifacts with quantifiable business deliverables.
- **Phase 4 — Job Preparation:** Interview simulations, STAR stories, and ATS resume polish.
- Interactive milestone checkboxes with confetti celebration and live progress tracking.

### 5. Career Explorer & Market Benchmarks
- 10+ standardized roles: *Data Analyst, Software Developer, AI Engineer, Data Scientist, UI/UX Designer, Product Manager, Cloud Engineer, Cybersecurity Analyst, Business Analyst, Digital Marketer*.
- Search and difficulty filters (*Beginner*, *Intermediate*, *Advanced*).
- One-click **"Quick Compare"** and **"Set As Target Role"** with instant dynamic gap recalculation.

### 6. AI Resume & ATS Keyword Analyzer
- Upload PDF, DOCX, or paste raw text.
- AI extracts skills, tools, education, certifications, and experience.
- Calculates **Resume Match Score** against selected target role.
- Highlights matching skills, missing critical skills, missing ATS keywords, and high-impact bullet point improvements.

### 7. SkillGap AI Coach (Personalized AI Mentor)
- Context-aware chatbot personalized with the candidate's target role, match score, and active roadmap.
- Interactive Starter Prompts:
  - *"What should I learn next?"*
  - *"How long will it take me to become job-ready?"*
  - *"Why is SQL important for my target role?"*
  - *"Give me a project to practice Python."*
  - *"Test my knowledge of Excel."* (launches interactive multiple-choice quiz with immediate feedback)
  - *"Create interview questions for my target job."*

### 8. Recommended Projects Hub
- Curated portfolio projects categorized by career track.
- Details: Difficulty, duration, technologies, skills practiced, expected deliverable, and portfolio value (*High*, *Very High*, *Exceptional*).
- Interactive status switcher: **Not Started / In Progress / Completed**.

### 9. Admin Control Panel
- Manage careers, skills, proficiency requirements, and importance weights (1–5) in real-time without modifying codebase.
- Tune AI system prompt templates and parameters.
- Platform analytics dashboard (Assessments run, average skill gap, resumes scanned, active coaching sessions).

### 10. Transparent Pricing & User Profile
- **Free Tier:** 1 assessment, basic report, and overview roadmap.
- **Pro Tier:** Unlimited assessments across 10+ roles, resume ATS analyzer, full 4-phase roadmap, and 24/7 AI Coach.
- Monthly / Annual billing toggle (20% discount).
- Profile management with weekly study hour slider and active learning streak counter (🔥).

---

## 🛠️ Architecture & Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | Next.js 14 (App Router) |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS (Blue & Purple modern SaaS palette) |
| **Icons** | Lucide React |
| **Data Visualizations** | Recharts & SVG Circular Progress Gauges |
| **Interactive UX** | Canvas Confetti, Custom Accessible Dialogs & Modals |
| **AI Layer** | Modular AI service (`lib/ai/`) with Gemini & OpenAI API integration + deterministic fallback |
| **Database** | PostgreSQL / Supabase ready (`src/lib/db/schema.sql`) + persistent client store |

---

## 🚀 Getting Started

### 1. Running the Local Application
```bash
# Navigate to the project directory
cd C:\Users\ankit\.gemini\antigravity\scratch\skillgap-ai

# Start the application
npm run start
# Or for live hot-reloading:
npm run dev
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser.

### 2. Configuring Cloud AI (Optional)
The platform includes an intelligent deterministic evaluation engine that works with zero external setup. To enable live cloud LLM queries, simply add your API keys to `.env.local`:
```env
GEMINI_API_KEY=your_gemini_api_key_here
OPENAI_API_KEY=your_openai_api_key_here
```

### 3. Database Schema
To connect to an external PostgreSQL or Supabase instance, run the included SQL migration script at:
```
src/lib/db/schema.sql
```
This sets up all 14 tables: `users`, `profiles`, `skills`, `user_skills`, `careers`, `career_skills`, `assessments`, `skill_gaps`, `roadmaps`, `roadmap_items`, `projects`, `user_projects`, `resumes`, and `learning_progress`.
