'use client';

import React, { useEffect, useRef } from 'react';
import { X, BookOpen, Clock, CheckCircle, Code2, HelpCircle, Layers, ExternalLink, Sparkles } from 'lucide-react';
import { SkillDetailInfo } from '@/types';

interface SkillDetailModalProps {
  skillInfo: SkillDetailInfo | null;
  onClose: () => void;
}

export function SkillDetailModal({ skillInfo, onClose }: SkillDetailModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!skillInfo) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="skill-detail-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in"
      onClick={e => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={modalRef}
        className="bg-white rounded-2xl shadow-float border border-slate-200 w-full max-w-3xl max-h-[90vh] overflow-y-auto flex flex-col relative text-slate-900 animate-in zoom-in-95 duration-200"
      >
        {/* Header */}
        <div className="sticky top-0 bg-white/95 backdrop-blur-md px-6 py-4 border-b border-slate-100 flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-accent-600 flex items-center justify-center text-white font-bold text-lg shadow-sm">
              {skillInfo.name.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 id="skill-detail-title" className="text-xl font-bold tracking-tight text-slate-900">
                  {skillInfo.name}
                </h2>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-brand-50 text-brand-700 border border-brand-200">
                  {skillInfo.category}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">Comprehensive deep dive & mastery roadmap</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6">
          {/* Level Comparison & Time Banner */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200/80">
            <div>
              <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Current Level</span>
              <p className="text-base font-semibold text-slate-800 mt-1 flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                {skillInfo.currentLevel}
              </p>
            </div>
            <div>
              <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Required Target</span>
              <p className="text-base font-semibold text-brand-700 mt-1 flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-600" />
                {skillInfo.targetLevel}
              </p>
            </div>
            <div>
              <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Estimated Learning Time</span>
              <p className="text-base font-semibold text-slate-800 mt-1 flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-slate-500" />
                {skillInfo.estimatedLearningTime}
              </p>
            </div>
          </div>

          {/* Why This Skill Matters */}
          <div>
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-brand-600" />
              Why This Skill Matters
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed bg-brand-50/40 p-3.5 rounded-xl border border-brand-100">
              {skillInfo.whyItMatters}
            </p>
          </div>

          {/* Prerequisites */}
          <div>
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 mb-2">
              <Layers className="w-4 h-4 text-indigo-600" />
              Prerequisites Before Learning
            </h3>
            <div className="flex flex-wrap gap-2">
              {skillInfo.prerequisites.map((pre, idx) => (
                <span
                  key={idx}
                  className="text-xs font-medium px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 border border-slate-200"
                >
                  ✓ {pre}
                </span>
              ))}
            </div>
          </div>

          {/* Recommended Resources */}
          <div>
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 mb-3">
              <BookOpen className="w-4 h-4 text-accent-600" />
              Recommended Courses & Documentation
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {skillInfo.recommendedResources.map((res, idx) => (
                <a
                  key={idx}
                  href={res.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-3.5 rounded-xl border border-slate-200 hover:border-brand-400 hover:bg-brand-50/20 transition flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-brand-600">{res.provider}</span>
                      <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                        {res.type}
                      </span>
                    </div>
                    <h4 className="text-sm font-semibold text-slate-900 group-hover:text-brand-600 transition mt-1.5">
                      {res.title}
                    </h4>
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-500 mt-3 pt-2 border-t border-slate-100">
                    <span>{res.level}</span>
                    <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Practice Exercises */}
          <div>
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 mb-3">
              <Code2 className="w-4 h-4 text-emerald-600" />
              Practical Exercises
            </h3>
            <div className="space-y-2.5">
              {skillInfo.practiceExercises.map((ex, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-semibold text-slate-900">{ex.title}</span>
                    <span className="text-xs font-medium text-slate-500">{ex.timeEstimate}</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{ex.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Project Ideas */}
          <div>
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 mb-3">
              <CheckCircle className="w-4 h-4 text-brand-600" />
              Portfolio Project Ideas
            </h3>
            <div className="space-y-2.5">
              {skillInfo.projectIdeas.map((proj, idx) => (
                <div key={idx} className="p-3.5 rounded-xl border border-indigo-100 bg-indigo-50/30">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-semibold text-indigo-950">{proj.title}</span>
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-indigo-100 text-indigo-700">
                      {proj.difficulty}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{proj.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Interview Questions */}
          <div>
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 mb-3">
              <HelpCircle className="w-4 h-4 text-purple-600" />
              Real Interview Questions
            </h3>
            <div className="space-y-3">
              {skillInfo.interviewQuestions.map((q, idx) => (
                <details key={idx} className="group border border-slate-200 rounded-xl overflow-hidden">
                  <summary className="cursor-pointer p-3.5 bg-slate-50 hover:bg-slate-100 font-medium text-sm text-slate-900 flex items-center justify-between transition">
                    <span>{q.question}</span>
                    <span className="text-xs text-brand-600 font-semibold group-open:rotate-180 transition">▼</span>
                  </summary>
                  <div className="p-4 bg-white border-t border-slate-100 space-y-2 text-xs">
                    <p className="text-slate-500 italic"><strong className="text-slate-700">Interviewer Hint:</strong> {q.hint}</p>
                    <p className="text-slate-800 leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-200">
                      <strong className="text-brand-700 block mb-1">Model Answer:</strong>
                      {q.sampleAnswer}
                    </p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-slate-50 border-t border-slate-200 px-6 py-3 flex items-center justify-between">
          <span className="text-xs text-slate-500">
            Target proficiency: <strong className="text-brand-600">{skillInfo.targetLevel}</strong>
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 rounded-xl shadow-sm transition"
          >
            Got It, Close
          </button>
        </div>
      </div>
    </div>
  );
}
