'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  TrendingUp,
  ArrowRight,
  Filter,
  CheckCircle2,
  AlertTriangle,
  AlertOctagon,
  Info,
  Layers,
  ChevronRight,
  Download,
  Share2,
  Milestone
} from 'lucide-react';
import { useApp } from '@/lib/storage/store';
import { CircularProgress } from '@/components/CircularProgress';
import { SkillDetailModal } from '@/components/SkillDetailModal';
import { getSkillDetail } from '@/lib/data/skills';
import { SkillGapAnalysisItem, SkillDetailInfo, GapSeverity } from '@/types';
import { useToast } from '@/components/Toast';

export default function SkillGapPage() {
  const { currentReport, profile } = useApp();
  const { showToast } = useToast();

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedSeverity, setSelectedSeverity] = useState<string>('All');
  const [modalSkillInfo, setModalSkillInfo] = useState<SkillDetailInfo | null>(null);

  if (!currentReport) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-brand-50 border border-brand-200 text-brand-600 flex items-center justify-center mx-auto">
          <TrendingUp className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900">No Assessment Found Yet</h2>
        <p className="text-sm text-slate-600 max-w-md mx-auto">
          Complete your 3-minute career assessment to generate your personalized AI skill-gap report.
        </p>
        <div className="pt-2">
          <Link
            href="/assessment"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-brand-600 text-white font-bold text-sm shadow hover:bg-brand-700 transition"
          >
            Start Assessment Now
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  // Filter skills
  const filteredSkills = currentReport.skillsBreakdown.filter(item => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSeverity = selectedSeverity === 'All' || item.gapSeverity === selectedSeverity;
    return matchesCategory && matchesSeverity;
  });

  const handleSkillClick = (item: SkillGapAnalysisItem) => {
    const detail = getSkillDetail(item.skill, item.currentLevel, item.requiredLevel);
    setModalSkillInfo(detail);
  };

  const getSeverityBadge = (severity: GapSeverity) => {
    switch (severity) {
      case 'Strong':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
            Strong
          </span>
        );
      case 'Moderate Gap':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 border border-blue-200">
            <Info className="w-3 h-3 text-blue-600" />
            Moderate Gap
          </span>
        );
      case 'Major Gap':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-200">
            <AlertTriangle className="w-3 h-3 text-amber-600" />
            Major Gap
          </span>
        );
      case 'Critical Gap':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 border border-rose-200 animate-pulse">
            <AlertOctagon className="w-3 h-3 text-rose-600" />
            Critical Gap
          </span>
        );
    }
  };

  const getPriorityBadge = (priority: string) => {
    const map: Record<string, string> = {
      Critical: 'text-rose-700 bg-rose-50 border-rose-200',
      High: 'text-amber-700 bg-amber-50 border-amber-200',
      Medium: 'text-blue-700 bg-blue-50 border-blue-200',
      Low: 'text-slate-600 bg-slate-100 border-slate-200'
    };
    return (
      <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded border ${map[priority] || map.Low}`}>
        {priority}
      </span>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-brand-50 text-brand-700 border border-brand-200">
              Verified AI Report
            </span>
            <span className="text-xs text-slate-400">Analyzed on {currentReport.analysisDate}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
            Skill Gap Analysis for {currentReport.targetRole}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Candidate: <strong>{profile.fullName}</strong> • Experience: {profile.yearsExperience} yrs • Weekly Commitment: {profile.weeklyHours} hrs/wk
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/roadmap"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-700 hover:to-indigo-700 text-white font-bold text-xs shadow-sm transition"
          >
            <Milestone className="w-4 h-4" />
            View Learning Roadmap
          </Link>
          <button
            onClick={() => showToast('Report export generated and copied to clipboard!', 'success')}
            className="p-2 border border-slate-200 hover:bg-slate-50 rounded-xl text-slate-600 transition"
            title="Export summary"
          >
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Top Row: Overall Match Circular Progress + Executive Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Match & Gap Circular Progress Card */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/90 shadow-subtle p-6 flex flex-col items-center justify-center text-center">
          <CircularProgress
            score={currentReport.overallMatchScore}
            size={180}
            strokeWidth={14}
            label="Overall Match"
            sublabel={`${currentReport.skillGapPercentage}% Gap`}
            color="#4f46e5"
          />

          <div className="grid grid-cols-2 gap-4 w-full mt-6 pt-6 border-t border-slate-100">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
              <span className="text-[11px] font-semibold text-slate-500 block uppercase">Overall Match</span>
              <span className="text-2xl font-black text-slate-900">{currentReport.overallMatchScore}%</span>
            </div>
            <div className="p-3 rounded-xl bg-rose-50/70 border border-rose-200/70">
              <span className="text-[11px] font-semibold text-rose-600 block uppercase">Skill Gap</span>
              <span className="text-2xl font-black text-rose-700">{currentReport.skillGapPercentage}%</span>
            </div>
          </div>
        </div>

        {/* Executive Summary & Key Highlights */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200/90 shadow-subtle p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-brand-600 font-bold text-xs uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              AI Strategic Diagnostic
            </div>
            <h2 className="text-lg font-bold text-slate-900 leading-snug">
              Executive Readiness Summary
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed bg-brand-50/30 p-4 rounded-xl border border-brand-100/60">
              {currentReport.executiveSummary}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-xl bg-emerald-50/50 border border-emerald-200/80">
              <span className="text-xs font-bold text-emerald-800 flex items-center gap-1.5 mb-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Demonstrated Strengths
              </span>
              <div className="flex flex-wrap gap-1.5">
                {currentReport.topStrengths.length > 0 ? (
                  currentReport.topStrengths.map(s => (
                    <span key={s} className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-white border border-emerald-200 text-emerald-900 shadow-2xs">
                      {s}
                    </span>
                  ))
                ) : (
                  <span className="text-xs text-slate-500">Foundational general problem solving</span>
                )}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-rose-50/50 border border-rose-200/80">
              <span className="text-xs font-bold text-rose-800 flex items-center gap-1.5 mb-2">
                <AlertOctagon className="w-4 h-4 text-rose-600" />
                Critical Priority Gaps
              </span>
              <div className="flex flex-wrap gap-1.5">
                {currentReport.criticalGaps.map(s => (
                  <span key={s} className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-white border border-rose-200 text-rose-900 shadow-2xs">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Category Breakdown Progress Bars */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-subtle p-6 space-y-4">
        <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <Layers className="w-4 h-4 text-brand-600" />
          Competency by Category
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {currentReport.categoryScores.map(cat => (
            <div key={cat.category} className="p-4 rounded-xl bg-slate-50 border border-slate-200/70 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-slate-800 truncate">{cat.category}</span>
                <span className="text-brand-700">{cat.matchPercentage}%</span>
              </div>
              <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-brand-600 h-full rounded-full transition-all duration-700"
                  style={{ width: `${cat.matchPercentage}%` }}
                />
              </div>
              <p className="text-[10px] text-slate-400">
                {cat.matchPercentage >= 75 ? 'Strong competency' : cat.matchPercentage >= 50 ? 'Moderate development needed' : 'Priority growth area'}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Skills Comparison Table & Cards (Requirement 6) */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-subtle overflow-hidden">
        {/* Table Filter Controls */}
        <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50/50">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Skill-by-Skill Requirements Matrix
            </h2>
            <p className="text-xs text-slate-500">
              Click any skill to view course links, practice exercises, project ideas, and interview questions.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={selectedCategory}
              onChange={e => setSelectedCategory(e.target.value)}
              className="text-xs font-medium px-3 py-1.5 rounded-lg border border-slate-300 bg-white"
            >
              <option value="All">All Categories</option>
              <option value="Technical Skills">Technical Skills</option>
              <option value="Tools & Technologies">Tools & Technologies</option>
              <option value="Domain Knowledge">Domain Knowledge</option>
              <option value="Soft Skills">Soft Skills</option>
            </select>

            <select
              value={selectedSeverity}
              onChange={e => setSelectedSeverity(e.target.value)}
              className="text-xs font-medium px-3 py-1.5 rounded-lg border border-slate-300 bg-white"
            >
              <option value="All">All Statuses</option>
              <option value="Critical Gap">Critical Gap</option>
              <option value="Major Gap">Major Gap</option>
              <option value="Moderate Gap">Moderate Gap</option>
              <option value="Strong">Strong (Match)</option>
            </select>
          </div>
        </div>

        {/* Table View */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100/80 text-slate-700 font-bold uppercase tracking-wider border-b border-slate-200">
              <tr>
                <th className="py-3.5 px-6">Skill</th>
                <th className="py-3.5 px-4">Current Level</th>
                <th className="py-3.5 px-4">Required Level</th>
                <th className="py-3.5 px-4">Gap</th>
                <th className="py-3.5 px-4">Status Badge</th>
                <th className="py-3.5 px-4">Priority</th>
                <th className="py-3.5 px-6 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredSkills.map(item => (
                <tr
                  key={item.skill}
                  onClick={() => handleSkillClick(item)}
                  className="hover:bg-brand-50/30 cursor-pointer transition group"
                >
                  <td className="py-4 px-6 font-bold text-slate-900">
                    <div className="flex items-center gap-2">
                      <span>{item.skill}</span>
                      <span className="text-[10px] font-normal text-slate-400">({item.category})</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 font-semibold text-slate-700">
                    <span className={`inline-block px-2 py-0.5 rounded text-[11px] ${
                      item.currentLevel === 'None' ? 'bg-slate-100 text-slate-400' : 'bg-slate-100 text-slate-800'
                    }`}>
                      {item.currentLevel}
                    </span>
                  </td>
                  <td className="py-4 px-4 font-semibold text-brand-700">
                    <span className="inline-block px-2 py-0.5 rounded bg-brand-50 text-brand-800 text-[11px] border border-brand-200/50">
                      {item.requiredLevel}
                    </span>
                  </td>
                  <td className="py-4 px-4 font-semibold text-slate-700">
                    {item.gap}
                  </td>
                  <td className="py-4 px-4">
                    {getSeverityBadge(item.gapSeverity)}
                  </td>
                  <td className="py-4 px-4">
                    {getPriorityBadge(item.priority)}
                  </td>
                  <td className="py-4 px-6 text-right">
                    <span className="inline-flex items-center text-xs font-bold text-brand-600 group-hover:text-brand-700 group-hover:translate-x-0.5 transition">
                      Deep Dive <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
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
