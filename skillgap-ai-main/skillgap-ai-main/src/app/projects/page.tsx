'use client';

import React, { useState } from 'react';
import {
  FolderGit2,
  Clock,
  Award,
  Layers,
  Sparkles,
  CheckCircle2,
  Play,
  RotateCw,
  ExternalLink,
  Code2,
  Filter
} from 'lucide-react';
import { useApp } from '@/lib/storage/store';
import { useToast } from '@/components/Toast';
import { ProjectStatus } from '@/types';
import confetti from 'canvas-confetti';

export default function ProjectsPage() {
  const { projects, updateProjectStatus, profile } = useApp();
  const { showToast } = useToast();

  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [difficultyFilter, setDifficultyFilter] = useState<string>('All');

  const filteredProjects = projects.filter(p => {
    const matchesStatus = statusFilter === 'All' || p.status === statusFilter;
    const matchesDiff = difficultyFilter === 'All' || p.difficulty === difficultyFilter;
    return matchesStatus && matchesDiff;
  });

  const completedCount = projects.filter(p => p.status === 'Completed').length;
  const inProgressCount = projects.filter(p => p.status === 'In Progress').length;
  const notStartedCount = projects.filter(p => p.status === 'Not Started').length;

  const handleStatusChange = (projectId: string, newStatus: ProjectStatus) => {
    updateProjectStatus(projectId, newStatus);
    if (newStatus === 'Completed') {
      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.6 }
        });
      } catch (e) {}
      showToast('Project completed! Outstanding portfolio progress.', 'success');
    } else {
      showToast(`Project status updated to ${newStatus}`, 'info');
    }
  };

  const getPortfolioBadge = (val: string) => {
    if (val === 'Exceptional') {
      return (
        <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-purple-100 text-purple-800 border border-purple-200">
          ★ Exceptional Portfolio Value
        </span>
      );
    }
    if (val === 'Very High') {
      return (
        <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800 border border-indigo-200">
          Very High Value
        </span>
      );
    }
    return (
      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 border border-blue-200">
        High Value
      </span>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200">
            Applied Practical Experience
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-2">
            Recommended Portfolio Projects
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-xl">
            Hiring managers hire evidence, not certificates. Build real-world portfolio artifacts that prove your competency in {profile.targetJob}.
          </p>
        </div>

        {/* Status Counters */}
        <div className="flex items-center gap-3 text-xs font-bold">
          <div className="px-3 py-1.5 rounded-xl bg-slate-100 text-slate-700">
            {notStartedCount} Not Started
          </div>
          <div className="px-3 py-1.5 rounded-xl bg-amber-50 text-amber-800 border border-amber-200">
            {inProgressCount} In Progress
          </div>
          <div className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200">
            {completedCount} Completed
          </div>
        </div>
      </div>

      {/* Filter Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-subtle">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-400" />
          <span className="text-xs font-bold text-slate-700">Filter Projects:</span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="text-xs font-medium px-3 py-1.5 rounded-lg border border-slate-300 bg-white"
          >
            <option value="All">All Statuses</option>
            <option value="Not Started">Not Started</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>

          <select
            value={difficultyFilter}
            onChange={e => setDifficultyFilter(e.target.value)}
            className="text-xs font-medium px-3 py-1.5 rounded-lg border border-slate-300 bg-white"
          >
            <option value="All">All Difficulties</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredProjects.map(proj => {
          return (
            <div
              key={proj.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-subtle p-6 flex flex-col justify-between space-y-4 hover:border-slate-300 transition"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                        proj.difficulty === 'Beginner'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : proj.difficulty === 'Intermediate'
                          ? 'bg-blue-50 text-blue-700 border border-blue-200'
                          : 'bg-purple-50 text-purple-700 border border-purple-200'
                      }`}
                    >
                      {proj.difficulty}
                    </span>
                    {getPortfolioBadge(proj.portfolioValue)}
                  </div>
                  <span className="text-xs text-slate-400 flex items-center gap-1 flex-shrink-0">
                    <Clock className="w-3.5 h-3.5" /> {proj.estimatedDuration}
                  </span>
                </div>

                <h2 className="text-base font-bold text-slate-900 leading-snug">
                  {proj.title}
                </h2>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {proj.description}
                </p>

                {/* Expected Outcome */}
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs">
                  <strong className="text-brand-700 block mb-0.5 font-bold">Expected Deliverable:</strong>
                  <p className="text-slate-600">{proj.expectedOutcome}</p>
                </div>

                {/* Technologies Stack */}
                <div className="space-y-1">
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                    Tech Stack:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {proj.technologies.map(tech => (
                      <span
                        key={tech}
                        className="text-[11px] font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Skills Practiced */}
                <div className="space-y-1">
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                    Skills Practiced:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {proj.skillsPracticed.map(skill => (
                      <span
                        key={skill}
                        className="text-[11px] font-medium px-2 py-0.5 rounded bg-brand-50 text-brand-700 border border-brand-200/60"
                      >
                        ✓ {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Status Switcher (Requirement 13) */}
              <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="text-xs font-semibold text-slate-500">
                  Current Status:
                </span>
                <div className="flex items-center gap-1.5">
                  {(['Not Started', 'In Progress', 'Completed'] as ProjectStatus[]).map(status => (
                    <button
                      key={status}
                      onClick={() => handleStatusChange(proj.id, status)}
                      className={`text-xs px-2.5 py-1 rounded-lg font-bold transition ${
                        proj.status === status
                          ? status === 'Completed'
                            ? 'bg-emerald-600 text-white shadow-sm'
                            : status === 'In Progress'
                            ? 'bg-amber-600 text-white shadow-sm'
                            : 'bg-slate-800 text-white shadow-sm'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
