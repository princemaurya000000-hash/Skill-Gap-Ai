'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Compass,
  Search,
  Filter,
  ArrowRight,
  TrendingUp,
  Clock,
  Briefcase,
  CheckCircle2,
  Sparkles,
  Layers,
  ChevronRight,
  Zap
} from 'lucide-react';
import { useApp } from '@/lib/storage/store';
import { useToast } from '@/components/Toast';
import { Career } from '@/types';
import { generateDeterministicAnalysis } from '@/lib/ai/service';
import confetti from 'canvas-confetti';

export default function CareerExplorerPage() {
  const router = useRouter();
  const { careers, profile, updateProfile, setReportAndRoadmap } = useApp();
  const { showToast } = useToast();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');
  const [comparingCareer, setComparingCareer] = useState<Career | null>(null);

  const filteredCareers = careers.filter(c => {
    const matchesSearch = c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.skills.some(s => s.skillName.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesDifficulty = selectedDifficulty === 'All' || c.difficulty === selectedDifficulty;
    return matchesSearch && matchesDifficulty;
  });

  const handleSelectAndCompare = (career: Career) => {
    // Generate comparison analysis
    const analysis = generateDeterministicAnalysis({
      userProfile: { ...profile, targetJob: career.title },
      currentSkills: [
        { id: '1', name: 'Excel', category: 'Tools & Technologies', proficiency: 'Advanced' },
        { id: '2', name: 'SQL', category: 'Technical Skills', proficiency: 'Beginner' },
        { id: '3', name: 'Python', category: 'Technical Skills', proficiency: 'Intermediate' },
        { id: '4', name: 'Data Storytelling', category: 'Soft Skills', proficiency: 'Intermediate' }
      ],
      experienceYears: profile.yearsExperience,
      targetCareer: career,
      careerRequirements: career.skills
    });

    setComparingCareer(career);
  };

  const handleSetAsTarget = (career: Career) => {
    updateProfile({ targetJob: career.title });

    // Generate full report and roadmap
    const analysis = generateDeterministicAnalysis({
      userProfile: { ...profile, targetJob: career.title },
      currentSkills: [
        { id: '1', name: 'Excel', category: 'Tools & Technologies', proficiency: 'Advanced' },
        { id: '2', name: 'SQL', category: 'Technical Skills', proficiency: 'Beginner' },
        { id: '3', name: 'Python', category: 'Technical Skills', proficiency: 'Intermediate' },
        { id: '4', name: 'Data Storytelling', category: 'Soft Skills', proficiency: 'Intermediate' }
      ],
      experienceYears: profile.yearsExperience,
      targetCareer: career,
      careerRequirements: career.skills
    });

    setReportAndRoadmap(analysis.report, analysis.roadmap);

    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 }
      });
    } catch (e) {}

    showToast(`Target role updated to ${career.title}! Roadmap generated.`, 'success');
    router.push('/skill-gap');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-brand-600 uppercase tracking-widest bg-brand-50 px-3 py-1 rounded-full border border-brand-200">
            Market Benchmarks
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-2">
            Career Explorer & Skill Benchmarks
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-xl">
            Explore 10+ standardized tech careers. Compare your current skillset with live industry job requirements to uncover your fastest transition pathway.
          </p>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative min-w-[240px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search careers or skills (e.g. Python)..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3.5 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white"
            />
          </div>

          <select
            value={selectedDifficulty}
            onChange={e => setSelectedDifficulty(e.target.value)}
            className="text-xs font-medium px-3 py-2 rounded-xl border border-slate-300 bg-white"
          >
            <option value="All">All Difficulties</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
        </div>
      </div>

      {/* Careers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCareers.map(career => {
          const isCurrentTarget = profile.targetJob === career.title;

          return (
            <div
              key={career.id}
              className={`bg-white rounded-2xl border p-6 flex flex-col justify-between transition group relative ${
                isCurrentTarget
                  ? 'border-brand-500 shadow-glow ring-2 ring-brand-100'
                  : 'border-slate-200/90 shadow-subtle hover:shadow-card hover:border-slate-300'
              }`}
            >
              {isCurrentTarget && (
                <span className="absolute -top-3 right-6 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-brand-600 text-white shadow-sm">
                  Active Target
                </span>
              )}

              <div className="space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-bold text-brand-600 uppercase tracking-wider">
                      {career.category}
                    </span>
                    <h2 className="text-lg font-bold text-slate-900 group-hover:text-brand-600 transition">
                      {career.title}
                    </h2>
                  </div>

                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                      career.difficulty === 'Beginner'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : career.difficulty === 'Intermediate'
                        ? 'bg-blue-50 text-blue-700 border border-blue-200'
                        : 'bg-purple-50 text-purple-700 border border-purple-200'
                    }`}
                  >
                    {career.difficulty}
                  </span>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                  {career.description}
                </p>

                {/* Metrics strip */}
                <div className="grid grid-cols-2 gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200/70 text-[11px]">
                  <div>
                    <span className="text-slate-400 block">Avg Salary</span>
                    <strong className="text-slate-800">{career.avgSalary}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Est. Learning Time</span>
                    <strong className="text-slate-800 flex items-center gap-1">
                      <Clock className="w-3 h-3 text-slate-400" />
                      {career.avgLearningTimeMonths} Months
                    </strong>
                  </div>
                </div>

                {/* Required Skills Badges */}
                <div className="space-y-1.5">
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                    Key Required Skills:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {career.skills.slice(0, 5).map(s => (
                      <span
                        key={s.skillName}
                        className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200"
                      >
                        {s.skillName}
                      </span>
                    ))}
                    {career.skills.length > 5 && (
                      <span className="text-[10px] font-semibold text-slate-400 self-center">
                        +{career.skills.length - 5} more
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-6 mt-6 border-t border-slate-100 flex items-center gap-2">
                <button
                  onClick={() => handleSelectAndCompare(career)}
                  className="flex-1 py-2 px-3 text-xs font-bold text-slate-700 hover:text-brand-700 bg-slate-100 hover:bg-brand-50 rounded-xl transition border border-transparent hover:border-brand-200"
                >
                  Quick Compare
                </button>
                <button
                  onClick={() => handleSetAsTarget(career)}
                  className="flex-1 py-2 px-3 text-xs font-bold text-white bg-brand-600 hover:bg-brand-700 rounded-xl shadow-sm transition flex items-center justify-center gap-1"
                >
                  {isCurrentTarget ? 'Re-Analyze' : 'Set As Target'}
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Compare Modal Drawer */}
      {comparingCareer && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in"
          onClick={e => e.target === e.currentTarget && setComparingCareer(null)}
        >
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 space-y-6 shadow-float border border-slate-200 text-slate-900 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <span className="text-xs font-bold text-brand-600 uppercase">Skill Gap Comparison</span>
                <h3 className="text-xl font-bold text-slate-900 mt-0.5">
                  Your Skills vs. {comparingCareer.title}
                </h3>
              </div>
              <button
                onClick={() => setComparingCareer(null)}
                className="text-slate-400 hover:text-slate-700 p-1"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-slate-600">
              Below is how your current profile measures up against the {comparingCareer.skills.length} core competencies required for <strong>{comparingCareer.title}</strong>:
            </p>

            <div className="space-y-2.5">
              {comparingCareer.skills.map(req => {
                return (
                  <div
                    key={req.skillName}
                    className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs"
                  >
                    <div>
                      <strong className="text-slate-900">{req.skillName}</strong>
                      <span className="text-[10px] text-slate-400 ml-2">({req.category})</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-slate-500">
                        Req: <strong className="text-brand-700">{req.requiredLevel}</strong>
                      </span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                        req.priority === 'Critical' ? 'bg-rose-100 text-rose-700' : 'bg-slate-200 text-slate-700'
                      }`}>
                        {req.priority}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
              <button
                onClick={() => setComparingCareer(null)}
                className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl"
              >
                Close
              </button>
              <button
                onClick={() => {
                  handleSetAsTarget(comparingCareer);
                  setComparingCareer(null);
                }}
                className="px-5 py-2 text-xs font-bold text-white bg-brand-600 hover:bg-brand-700 rounded-xl shadow transition"
              >
                Make This My Active Target Role
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
