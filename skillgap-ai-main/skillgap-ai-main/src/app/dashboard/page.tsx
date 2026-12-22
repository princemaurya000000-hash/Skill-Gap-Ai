'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  TrendingUp,
  Target,
  Flame,
  Award,
  Milestone,
  CheckCircle2,
  Clock,
  ArrowRight,
  Sparkles,
  Bot,
  FileText,
  FolderGit2,
  Compass,
  Play,
  Layers,
  ChevronRight,
  BarChart3
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  AreaChart,
  Area
} from 'recharts';
import { useApp } from '@/lib/storage/store';
import { CircularProgress } from '@/components/CircularProgress';
import { SkillDetailModal } from '@/components/SkillDetailModal';
import { getSkillDetail } from '@/lib/data/skills';
import { SkillDetailInfo } from '@/types';

const WEEKLY_ACTIVITY_DATA = [
  { day: 'Mon', hours: 2.2, completion: 40 },
  { day: 'Tue', hours: 1.8, completion: 55 },
  { day: 'Wed', hours: 3.0, completion: 65 },
  { day: 'Thu', hours: 2.5, completion: 70 },
  { day: 'Fri', hours: 2.0, completion: 80 },
  { day: 'Sat', hours: 4.5, completion: 90 },
  { day: 'Sun', hours: 3.5, completion: 95 }
];

export default function DashboardPage() {
  const { currentReport, currentRoadmap, profile, projects, toggleMilestone } = useApp();
  const [modalSkillInfo, setModalSkillInfo] = useState<SkillDetailInfo | null>(null);

  const overallScore = currentReport?.overallMatchScore || 68;
  const gapPercentage = currentReport?.skillGapPercentage || 32;
  const targetCareer = currentReport?.targetRole || profile.targetJob || 'Data Analyst';
  const nextSkill = currentReport?.recommendedNextSkill || 'SQL';
  const roadmapProgress = currentRoadmap?.progressPercentage || 25;

  const completedSkillsCount = currentReport?.skillsBreakdown.filter(
    s => s.gapSeverity === 'Strong'
  ).length || 2;

  const totalSkillsCount = currentReport?.skillsBreakdown.length || 8;

  // Chart data from category scores
  const categoryChartData = currentReport?.categoryScores.map(c => ({
    name: c.category.replace(' & Technologies', '').replace(' Skills', ''),
    score: c.matchPercentage
  })) || [
    { name: 'Technical', score: 65 },
    { name: 'Tools', score: 70 },
    { name: 'Domain', score: 55 },
    { name: 'Soft Skills', score: 85 }
  ];

  const handleOpenSkill = (skillName: string) => {
    const detail = getSkillDetail(skillName);
    setModalSkillInfo(detail);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Top Welcome Strip */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-brand-600 bg-brand-50 px-2.5 py-0.5 rounded-full border border-brand-200">
              Personalized Career Dashboard
            </span>
            <span className="text-xs text-slate-400">Welcome back, {profile.fullName}!</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
            Command Center: {targetCareer}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/coach"
            className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-accent-600 to-purple-600 hover:from-accent-700 hover:to-purple-700 text-white font-bold text-xs rounded-xl shadow-sm transition"
          >
            <Bot className="w-4 h-4" />
            SkillGap AI Coach
          </Link>
          <Link
            href="/assessment"
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-bold text-xs rounded-xl shadow-sm transition"
          >
            Retake Assessment
          </Link>
        </div>
      </div>

      {/* KPI Stats Strip (Requirement 11) */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
        {/* Overall Skill Score */}
        <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-subtle flex flex-col justify-between">
          <span className="text-[11px] font-semibold text-slate-500 uppercase">Skill Score</span>
          <div className="flex items-baseline gap-1 mt-2">
            <span className="text-2xl font-black text-slate-900">{overallScore}%</span>
            <span className="text-[10px] text-emerald-600 font-bold">Ready</span>
          </div>
          <span className="text-[10px] text-slate-400 mt-1">Overall career match</span>
        </div>

        {/* Target Career */}
        <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-subtle flex flex-col justify-between">
          <span className="text-[11px] font-semibold text-slate-500 uppercase">Target Career</span>
          <p className="text-sm font-extrabold text-brand-700 mt-2 truncate">{targetCareer}</p>
          <span className="text-[10px] text-slate-400 mt-1">Active transition</span>
        </div>

        {/* Skill Gap % */}
        <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-subtle flex flex-col justify-between">
          <span className="text-[11px] font-semibold text-slate-500 uppercase">Skill Gap</span>
          <p className="text-2xl font-black text-rose-600 mt-2">{gapPercentage}%</p>
          <span className="text-[10px] text-rose-500 mt-1">Unmet requirements</span>
        </div>

        {/* Skills Completed */}
        <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-subtle flex flex-col justify-between">
          <span className="text-[11px] font-semibold text-slate-500 uppercase">Skills Mastered</span>
          <p className="text-2xl font-black text-emerald-600 mt-2">
            {completedSkillsCount} <span className="text-xs text-slate-400 font-medium">/ {totalSkillsCount}</span>
          </p>
          <span className="text-[10px] text-slate-400 mt-1">Benchmarked skills</span>
        </div>

        {/* Learning Progress */}
        <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-subtle flex flex-col justify-between">
          <span className="text-[11px] font-semibold text-slate-500 uppercase">Roadmap Progress</span>
          <p className="text-2xl font-black text-indigo-600 mt-2">{roadmapProgress}%</p>
          <span className="text-[10px] text-slate-400 mt-1">Phase milestones</span>
        </div>

        {/* Current Learning Streak */}
        <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-subtle flex flex-col justify-between">
          <span className="text-[11px] font-semibold text-slate-500 uppercase">Active Streak</span>
          <div className="flex items-center gap-1.5 mt-2">
            <Flame className="w-5 h-5 text-amber-500 fill-amber-500 animate-pulse" />
            <span className="text-2xl font-black text-amber-700">{profile.learningStreak}d</span>
          </div>
          <span className="text-[10px] text-amber-600 font-semibold mt-1">Keep it burning!</span>
        </div>

        {/* Recommended Next Skill */}
        <div className="p-4 bg-brand-50/70 rounded-2xl border border-brand-200 shadow-subtle flex flex-col justify-between col-span-2 md:col-span-1">
          <span className="text-[11px] font-bold text-brand-800 uppercase">Next Up</span>
          <button
            onClick={() => handleOpenSkill(nextSkill)}
            className="text-left group mt-2"
          >
            <p className="text-sm font-extrabold text-brand-700 group-hover:underline truncate">
              {nextSkill}
            </p>
            <span className="text-[10px] text-brand-600 flex items-center gap-0.5 mt-0.5">
              Start module →
            </span>
          </button>
        </div>
      </div>

      {/* Middle Grid: Charts & Next Milestone */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Category Competency Bar Chart */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-subtle p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">Skill Competency By Category</h2>
              <p className="text-xs text-slate-400">Match percentage against role requirements</p>
            </div>
            <Link href="/skill-gap" className="text-xs font-bold text-brand-600 hover:underline">
              Full Matrix →
            </Link>
          </div>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} domain={[0, 100]} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderRadius: '8px', color: '#fff', fontSize: '12px' }}
                  cursor={{ fill: 'rgba(99, 102, 241, 0.05)' }}
                />
                <Bar dataKey="score" fill="#4f46e5" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Weekly Study Hours & Streak Trend */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-subtle p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">Weekly Learning Momentum</h2>
              <p className="text-xs text-slate-400">Target: {profile.weeklyHours} hrs/week</p>
            </div>
            <span className="text-xs font-extrabold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
              On Pace
            </span>
          </div>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={WEEKLY_ACTIVITY_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#818cf8" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#818cf8" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderRadius: '8px', color: '#fff', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="hours" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#colorHours)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Active Roadmap Milestones Preview */}
      {currentRoadmap && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-subtle p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Milestone className="w-5 h-5 text-brand-600" />
              <h2 className="text-base font-bold text-slate-900">Next Roadmap Milestones</h2>
            </div>
            <Link href="/roadmap" className="text-xs font-bold text-brand-600 hover:underline">
              View All {currentRoadmap.phases.length} Phases →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {currentRoadmap.phases[0]?.milestones.map(m => (
              <div
                key={m.id}
                className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 flex items-start justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-900">{m.title}</span>
                    <button
                      onClick={() => handleOpenSkill(m.skill)}
                      className="text-[10px] font-semibold text-brand-600 hover:underline"
                    >
                      ({m.skill})
                    </button>
                  </div>
                  <p className="text-xs text-slate-500">{m.description}</p>
                </div>
                <button
                  onClick={() => toggleMilestone(1, m.id)}
                  className={`px-3 py-1 text-xs font-bold rounded-lg transition ${
                    m.completed
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {m.completed ? 'Done ✓' : 'Mark Done'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recommended Projects preview */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-subtle p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FolderGit2 className="w-5 h-5 text-indigo-600" />
            <h2 className="text-base font-bold text-slate-900">Top Recommended Projects</h2>
          </div>
          <Link href="/projects" className="text-xs font-bold text-indigo-600 hover:underline">
            Projects Hub →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.slice(0, 2).map(proj => (
            <div
              key={proj.id}
              className="p-4 rounded-xl border border-slate-200 bg-white hover:border-brand-300 transition space-y-2 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold px-2 py-0.5 rounded bg-brand-50 text-brand-700">
                    {proj.difficulty}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-500">{proj.estimatedDuration}</span>
                </div>
                <h3 className="text-sm font-bold text-slate-900 mt-2">{proj.title}</h3>
                <p className="text-xs text-slate-600 mt-1 line-clamp-2">{proj.description}</p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-[11px] text-slate-500">
                  Status: <strong>{proj.status}</strong>
                </span>
                <Link
                  href="/projects"
                  className="font-bold text-brand-600 hover:text-brand-700 flex items-center gap-1"
                >
                  Start Project <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Skill Detail Modal */}
      <SkillDetailModal
        skillInfo={modalSkillInfo}
        onClose={() => setModalSkillInfo(null)}
      />
    </div>
  );
}
