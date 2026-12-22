'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Sparkles,
  Target,
  Compass,
  CheckCircle2,
  TrendingUp,
  BrainCircuit,
  Milestone,
  FileCheck2,
  Bot,
  Zap,
  Star,
  Users,
  Award
} from 'lucide-react';
import { CircularProgress } from '@/components/CircularProgress';

export default function LandingPage() {
  return (
    <div className="space-y-24 pb-20 overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-12 sm:pt-20 lg:pt-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Glow ambient background elements */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-brand-300/30 via-accent-300/20 to-transparent blur-3xl pointer-events-none -z-10 rounded-full" />

        <div className="text-center max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 border border-brand-200/80 text-brand-700 text-xs font-bold tracking-wide uppercase shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-brand-600 animate-spin" style={{ animationDuration: '6s' }} />
            Next-Gen AI Career Intelligence
          </div>

          <h1 className="text-4xl sm:text-6xl font-black text-slate-900 tracking-tight leading-[1.1]">
            Discover Your Skill Gap.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 via-indigo-600 to-accent-600">
              Build Your Future.
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed font-normal">
            AI-powered career analysis that shows you what skills you have, what you&apos;re missing, and exactly what to learn next.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
            <Link
              href="/assessment"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-brand-600 via-indigo-600 to-accent-600 hover:opacity-95 shadow-glow hover:shadow-lg transition transform active:scale-95"
            >
              Analyze My Skill Gap
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/register"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-bold text-sm text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 shadow-sm transition"
            >
              <Users className="w-4 h-4 text-slate-500" />
              Create Free Account
            </Link>
          </div>

          {/* Social Proof Badges */}
          <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-500 font-medium">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Instant Gap Report
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" /> 10+ Tech Role Benchmarks
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" /> ATS Resume Scanner
            </span>
          </div>
        </div>

        {/* Visual Dashboard Mockup (Hero requirement 3) */}
        <div className="mt-14 max-w-5xl mx-auto relative">
          <div className="p-1 rounded-2xl bg-gradient-to-b from-slate-200 via-slate-100 to-slate-200 shadow-float">
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 space-y-6">
              {/* Header Bar of Mockup */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 border-b border-slate-100 gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-brand-600 font-bold">
                    <Target className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-slate-500 uppercase">Target Role:</span>
                      <span className="text-sm font-extrabold text-slate-900 bg-slate-100 px-2.5 py-0.5 rounded-md">
                        Data Analyst
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">Benchmarked against 14,000+ live hiring requisitions</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" /> Live AI Assessment
                  </span>
                  <Link
                    href="/dashboard"
                    className="text-xs font-bold text-brand-600 hover:text-brand-700 underline"
                  >
                    View Interactive Dashboard →
                  </Link>
                </div>
              </div>

              {/* Grid content: Circular Match Gauge & Gaps */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                {/* Current Skills & Gap Circular Progress */}
                <div className="md:col-span-4 flex flex-col items-center justify-center p-6 bg-slate-50/80 rounded-xl border border-slate-200/60 text-center">
                  <CircularProgress
                    score={68}
                    size={170}
                    strokeWidth={14}
                    label="Skill Match"
                    sublabel="Ready for entry/mid"
                    color="#4f46e5"
                  />
                  <div className="grid grid-cols-2 gap-4 w-full mt-6 pt-4 border-t border-slate-200/80">
                    <div>
                      <span className="text-xs text-slate-500 font-medium">Current Skills</span>
                      <p className="text-lg font-bold text-slate-900">68%</p>
                    </div>
                    <div>
                      <span className="text-xs text-slate-500 font-medium">Skill Gap</span>
                      <p className="text-lg font-bold text-rose-600">32%</p>
                    </div>
                  </div>
                </div>

                {/* Skills to Learn */}
                <div className="md:col-span-8 space-y-4">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 flex items-center justify-between">
                      <span>Skills to Learn & Priority Gaps</span>
                      <span className="text-xs text-slate-400 font-normal">3 critical requirements found</span>
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-3.5 rounded-xl border border-rose-200 bg-rose-50/40">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-slate-900">SQL (Window Functions)</span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-rose-100 text-rose-700 border border-rose-200">
                          Critical Gap
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-xs text-slate-500 mt-2">
                        <span>Current: <strong>Beginner</strong></span>
                        <span>Target: <strong>Advanced</strong></span>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl border border-amber-200 bg-amber-50/40">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-slate-900">Power BI & DAX</span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-800 border border-amber-200">
                          Major Gap
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-xs text-slate-500 mt-2">
                        <span>Current: <strong>Beginner</strong></span>
                        <span>Target: <strong>Intermediate</strong></span>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl border border-blue-200 bg-blue-50/40">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-slate-900">Python (Pandas & Stats)</span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-800 border border-blue-200">
                          Moderate Gap
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-xs text-slate-500 mt-2">
                        <span>Current: <strong>Intermediate</strong></span>
                        <span>Target: <strong>Advanced</strong></span>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl border border-emerald-200 bg-emerald-50/40">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-slate-900">Excel Modeling</span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-200">
                          Strong (Match)
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-xs text-slate-500 mt-2">
                        <span>Current: <strong>Advanced</strong></span>
                        <span>Target: <strong>Advanced</strong></span>
                      </div>
                    </div>
                  </div>

                  {/* Recommended Learning Path Bar */}
                  <div className="p-4 rounded-xl bg-slate-900 text-white space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold flex items-center gap-1.5 text-brand-300">
                        <Milestone className="w-4 h-4 text-brand-400" /> Recommended Learning Path
                      </span>
                      <span className="text-slate-400">Phase 1: SQL Foundations (2 weeks)</span>
                    </div>
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div className="bg-gradient-to-r from-brand-500 to-accent-500 h-full w-[42%] rounded-full" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. How It Works (Section 4 requirement) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold text-brand-600 uppercase tracking-widest bg-brand-50 px-3 py-1 rounded-full border border-brand-200">
            Simple 3-Step Process
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            How SkillGap AI Works
          </h2>
          <p className="text-base text-slate-600">
            From current capabilities to your target job offer in three structured steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Step 1 */}
          <div className="relative bg-white rounded-2xl p-8 border border-slate-200/80 shadow-subtle hover:shadow-card transition flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-brand-100 text-brand-700 flex items-center justify-center font-black text-xl group-hover:bg-brand-600 group-hover:text-white transition">
                1
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                Tell Us About You
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Enter your education, experience, current skills, and career interests. Or upload your resume to extract everything automatically with AI.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-slate-100 text-xs font-bold text-brand-600">
              Step 1 — Profile & Input →
            </div>
          </div>

          {/* Step 2 */}
          <div className="relative bg-white rounded-2xl p-8 border border-slate-200/80 shadow-subtle hover:shadow-card transition flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-black text-xl group-hover:bg-indigo-600 group-hover:text-white transition">
                2
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                AI Analyzes Your Skills
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                AI compares your skills with the requirements of your target role across technical tools, domain knowledge, soft skills, and certifications.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-slate-100 text-xs font-bold text-indigo-600">
              Step 2 — Semantic Evaluation →
            </div>
          </div>

          {/* Step 3 */}
          <div className="relative bg-white rounded-2xl p-8 border border-slate-200/80 shadow-subtle hover:shadow-card transition flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-accent-100 text-accent-700 flex items-center justify-center font-black text-xl group-hover:bg-accent-600 group-hover:text-white transition">
                3
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                Get Your Roadmap
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Receive a personalized skill-gap report, a 4-phase milestone learning plan, curated projects, and access to your 24/7 AI Career Coach.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-slate-100 text-xs font-bold text-accent-600">
              Step 3 — Execute & Land Target Role →
            </div>
          </div>
        </div>
      </section>

      {/* Feature Pillars Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold text-accent-600 uppercase tracking-widest bg-accent-50 px-3 py-1 rounded-full border border-accent-200">
            Complete Career Arsenal
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Everything You Need To Close The Gap
          </h2>
          <p className="text-base text-slate-600">
            Built like an AI copilot for your professional growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="p-6 bg-white rounded-2xl border border-slate-200/80 shadow-subtle hover:shadow-card transition space-y-3">
            <div className="w-10 h-10 rounded-xl bg-brand-50 border border-brand-100 text-brand-600 flex items-center justify-center">
              <TrendingUp className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900">AI Skill-Gap Matrix</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Granular breakdown across technical skills, frameworks, domain intuition, and soft skills with severity badges from Strong to Critical.
            </p>
          </div>

          <div className="p-6 bg-white rounded-2xl border border-slate-200/80 shadow-subtle hover:shadow-card transition space-y-3">
            <div className="w-10 h-10 rounded-xl bg-purple-50 border border-purple-100 text-purple-600 flex items-center justify-center">
              <Milestone className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Personalized Roadmaps</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Structured 4-phase timelines (Foundations, Core Skills, Projects, Job Prep) tailored to your weekly study hours and goals.
            </p>
          </div>

          <div className="p-6 bg-white rounded-2xl border border-slate-200/80 shadow-subtle hover:shadow-card transition space-y-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center">
              <FileCheck2 className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Resume ATS Analyzer</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Upload PDF or DOCX resumes. Our AI extracts capabilities, flags missing keywords, and gives a benchmark match score.
            </p>
          </div>

          <div className="p-6 bg-white rounded-2xl border border-slate-200/80 shadow-subtle hover:shadow-card transition space-y-3">
            <div className="w-10 h-10 rounded-xl bg-accent-50 border border-accent-100 text-accent-600 flex items-center justify-center">
              <Bot className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900">SkillGap AI Coach</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Your 24/7 career mentor that quizzes you on Excel/SQL, generates portfolio project ideas, and simulates job interviews.
            </p>
          </div>

          <div className="p-6 bg-white rounded-2xl border border-slate-200/80 shadow-subtle hover:shadow-card transition space-y-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center">
              <Compass className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Career Explorer</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Compare your current profile with 10+ tech roles (Data Science, Cloud Architect, AI Engineer, UI/UX) with one click.
            </p>
          </div>

          <div className="p-6 bg-white rounded-2xl border border-slate-200/80 shadow-subtle hover:shadow-card transition space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center">
              <BrainCircuit className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Portfolio Project Hub</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Curated project recommendations ranked by portfolio value to prove your practical capability to hiring managers.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Proof Strip */}
      <section className="bg-slate-900 text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-3xl sm:text-4xl font-black text-brand-400">50,000+</p>
              <p className="text-xs text-slate-400 mt-1 uppercase font-semibold">Career Transitions Mapped</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-black text-indigo-400">94%</p>
              <p className="text-xs text-slate-400 mt-1 uppercase font-semibold">Interview Callback Increase</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-black text-accent-400">10+ Roles</p>
              <p className="text-xs text-slate-400 mt-1 uppercase font-semibold">Standardized Tech Matrices</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-black text-emerald-400">3.8x</p>
              <p className="text-xs text-slate-400 mt-1 uppercase font-semibold">Faster Learning Speed</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Bottom Banner */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-brand-600 via-indigo-600 to-accent-600 p-8 sm:p-12 text-center text-white space-y-6 shadow-glow">
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Stop Guessing What To Learn Next.
          </h2>
          <p className="text-sm sm:text-base text-brand-100 max-w-xl mx-auto">
            Take our free 3-minute AI skill assessment to reveal your precise gap and get your custom learning roadmap today.
          </p>
          <div className="pt-2">
            <Link
              href="/assessment"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-brand-700 hover:bg-slate-50 font-extrabold text-sm rounded-xl shadow-lg transition transform active:scale-95"
            >
              Analyze My Skill Gap Free
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
