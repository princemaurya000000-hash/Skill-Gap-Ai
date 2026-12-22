'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Milestone,
  CheckCircle2,
  Circle,
  Clock,
  Sparkles,
  BookOpen,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  FolderGit2,
  Bot,
  Award
} from 'lucide-react';
import { useApp } from '@/lib/storage/store';
import { useToast } from '@/components/Toast';
import { SkillDetailModal } from '@/components/SkillDetailModal';
import { getSkillDetail } from '@/lib/data/skills';
import { SkillDetailInfo } from '@/types';
import confetti from 'canvas-confetti';

export default function RoadmapPage() {
  const { currentRoadmap, toggleMilestone, profile } = useApp();
  const { showToast } = useToast();
  const [modalSkillInfo, setModalSkillInfo] = useState<SkillDetailInfo | null>(null);
  const [expandedPhases, setExpandedPhases] = useState<Record<number, boolean>>({
    1: true,
    2: true,
    3: true,
    4: true
  });

  if (!currentRoadmap) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-brand-50 border border-brand-200 text-brand-600 flex items-center justify-center mx-auto">
          <Milestone className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900">No Active Roadmap</h2>
        <p className="text-sm text-slate-600 max-w-md mx-auto">
          Complete an assessment to generate your personalized 4-phase step-by-step roadmap.
        </p>
        <Link
          href="/assessment"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-brand-600 text-white font-bold text-sm shadow hover:bg-brand-700 transition"
        >
          Create My Roadmap
        </Link>
      </div>
    );
  }

  const togglePhase = (phaseNumber: number) => {
    setExpandedPhases(prev => ({ ...prev, [phaseNumber]: !prev[phaseNumber] }));
  };

  const handleMilestoneCheck = (phaseNumber: number, milestoneId: string, currentlyCompleted: boolean) => {
    toggleMilestone(phaseNumber, milestoneId);
    if (!currentlyCompleted) {
      try {
        confetti({
          particleCount: 40,
          spread: 50,
          origin: { y: 0.7 }
        });
      } catch (e) {}
      showToast('Milestone checked off! Keep up the momentum.', 'success');
    }
  };

  const handleSkillClick = (skillName: string) => {
    const detail = getSkillDetail(skillName);
    setModalSkillInfo(detail);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-brand-900 via-indigo-900 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-float relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-accent-500/10 blur-3xl rounded-full pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 text-xs font-bold border border-brand-400/30">
              <Sparkles className="w-3.5 h-3.5" /> AI Personalized Timeline
            </span>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              Learning Roadmap for {currentRoadmap.targetRole}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
              Engineered specifically for {profile.fullName} ({profile.weeklyHours} hrs/week). Complete the milestones below to transition into your target role.
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end gap-2 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/15 min-w-[200px]">
            <span className="text-xs font-medium text-slate-300">Overall Progress</span>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-white">{currentRoadmap.progressPercentage}%</span>
              <span className="text-xs text-brand-300 font-semibold">{currentRoadmap.totalWeeks} Weeks Total</span>
            </div>
            <div className="w-full bg-slate-700/60 h-2 rounded-full overflow-hidden mt-1">
              <div
                className="bg-gradient-to-r from-brand-400 to-accent-400 h-full rounded-full transition-all duration-700"
                style={{ width: `${currentRoadmap.progressPercentage}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Quick Navigation to Projects and Coach */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link
          href="/projects"
          className="p-4 rounded-xl border border-slate-200 bg-white hover:border-brand-400 hover:bg-brand-50/20 transition flex items-center justify-between group"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
              <FolderGit2 className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900 group-hover:text-brand-600 transition">Phase 3 Projects Hub</p>
              <p className="text-[11px] text-slate-500">View recommended portfolio deliverables</p>
            </div>
          </div>
          <span className="text-xs text-brand-600 font-bold group-hover:translate-x-0.5 transition">Explore →</span>
        </Link>

        <Link
          href="/coach"
          className="p-4 rounded-xl border border-slate-200 bg-white hover:border-accent-400 hover:bg-accent-50/20 transition flex items-center justify-between group"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-accent-50 text-accent-600 flex items-center justify-center font-bold">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900 group-hover:text-accent-600 transition">SkillGap AI Coach</p>
              <p className="text-[11px] text-slate-500">Ask questions, request study plans & quizzes</p>
            </div>
          </div>
          <span className="text-xs text-accent-600 font-bold group-hover:translate-x-0.5 transition">Chat →</span>
        </Link>
      </div>

      {/* 4-Phase Roadmap Timeline */}
      <div className="space-y-6">
        {currentRoadmap.phases.map(phase => {
          const isExpanded = expandedPhases[phase.phaseNumber] ?? true;
          const completedCount = phase.milestones.filter(m => m.completed).length;
          const isPhaseDone = completedCount === phase.milestones.length && phase.milestones.length > 0;

          return (
            <div
              key={phase.phaseNumber}
              className="bg-white rounded-2xl border border-slate-200 shadow-subtle overflow-hidden transition"
            >
              {/* Phase Header */}
              <div
                onClick={() => togglePhase(phase.phaseNumber)}
                className={`p-5 flex items-center justify-between cursor-pointer select-none transition ${
                  isPhaseDone ? 'bg-emerald-50/40 border-b border-emerald-100' : 'bg-slate-50/60 border-b border-slate-200'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center font-black text-sm shadow-sm ${
                      isPhaseDone
                        ? 'bg-emerald-500 text-white'
                        : 'bg-brand-600 text-white'
                    }`}
                  >
                    {isPhaseDone ? '✓' : phase.phaseNumber}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-base font-bold text-slate-900">{phase.title}</h2>
                      <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-200/80 text-slate-700 flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {phase.durationWeeks} weeks
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">{phase.description}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-slate-600">
                    {completedCount} / {phase.milestones.length} Done
                  </span>
                  {isExpanded ? (
                    <ChevronUp className="w-5 h-5 text-slate-400" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400" />
                  )}
                </div>
              </div>

              {/* Milestones in Phase */}
              {isExpanded && (
                <div className="p-6 space-y-4 divide-y divide-slate-100">
                  {phase.milestones.map(m => (
                    <div
                      key={m.id}
                      className={`pt-4 first:pt-0 flex flex-col sm:flex-row sm:items-start justify-between gap-4 transition ${
                        m.completed ? 'opacity-70' : 'opacity-100'
                      }`}
                    >
                      <div className="flex items-start gap-3.5">
                        <button
                          onClick={() => handleMilestoneCheck(phase.phaseNumber, m.id, m.completed)}
                          className="mt-0.5 text-slate-300 hover:text-emerald-500 transition flex-shrink-0"
                          title={m.completed ? 'Mark as incomplete' : 'Mark as completed'}
                        >
                          {m.completed ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-500 fill-emerald-100" />
                          ) : (
                            <Circle className="w-5 h-5 text-slate-300 hover:border-slate-400" />
                          )}
                        </button>

                        <div className="space-y-1.5">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3
                              className={`text-sm font-bold ${
                                m.completed ? 'line-through text-slate-400' : 'text-slate-900'
                              }`}
                            >
                              {m.title}
                            </h3>
                            <button
                              onClick={() => handleSkillClick(m.skill)}
                              className="text-[10px] font-bold px-2 py-0.5 rounded bg-brand-50 hover:bg-brand-100 text-brand-700 border border-brand-200 transition"
                            >
                              Skill: {m.skill}
                            </button>
                            <span className="text-[10px] text-slate-400">({m.durationWeeks} wk)</span>
                          </div>

                          <p className="text-xs text-slate-600 leading-relaxed">{m.description}</p>

                          {/* Curated Resources */}
                          <div className="flex flex-wrap items-center gap-2 pt-1">
                            {m.resources.map((res, rIdx) => (
                              <a
                                key={rIdx}
                                href={res.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-[11px] font-medium text-brand-600 hover:text-brand-800 bg-slate-50 hover:bg-slate-100 px-2 py-1 rounded-md border border-slate-200 transition"
                              >
                                <BookOpen className="w-3 h-3 text-slate-400" />
                                {res.title}
                                <ExternalLink className="w-2.5 h-2.5 text-slate-400 ml-0.5" />
                              </a>
                            ))}
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => handleSkillClick(m.skill)}
                        className="text-xs font-bold text-slate-500 hover:text-brand-600 self-end sm:self-center flex-shrink-0"
                      >
                        Deep Dive Guide →
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Skill Detail Modal */}
      <SkillDetailModal
        skillInfo={modalSkillInfo}
        onClose={() => setModalSkillInfo(null)}
      />
    </div>
  );
}
