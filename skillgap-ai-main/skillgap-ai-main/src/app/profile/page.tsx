'use client';

import React, { useState } from 'react';
import {
  User,
  Mail,
  Briefcase,
  GraduationCap,
  Clock,
  Flame,
  Target,
  Save,
  CheckCircle2,
  Award
} from 'lucide-react';
import { useApp } from '@/lib/storage/store';
import { useToast } from '@/components/Toast';

export default function ProfilePage() {
  const { user, profile, updateProfile, careers } = useApp();
  const { showToast } = useToast();

  const [fullName, setFullName] = useState(profile.fullName);
  const [currentRole, setCurrentRole] = useState(profile.currentRole);
  const [yearsExperience, setYearsExperience] = useState(profile.yearsExperience);
  const [education, setEducation] = useState(profile.education);
  const [targetJob, setTargetJob] = useState(profile.targetJob);
  const [weeklyHours, setWeeklyHours] = useState(profile.weeklyHours);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      fullName,
      currentRole,
      yearsExperience,
      education,
      targetJob,
      weeklyHours
    });
    showToast('Profile and study preferences updated!', 'success');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <span className="text-xs font-bold text-brand-600 uppercase tracking-widest bg-brand-50 px-3 py-1 rounded-full border border-brand-200">
          User Settings
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-2">
          Profile & Learning Configuration
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Adjust your target role, weekly hours commitment, and career background.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-subtle p-6 sm:p-8">
        <form onSubmit={handleSave} className="space-y-6">
          {/* Avatar & User Header */}
          <div className="flex items-center gap-4 pb-6 border-b border-slate-100">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-brand-600 via-indigo-600 to-accent-600 text-white flex items-center justify-center font-black text-2xl shadow-glow">
              {fullName.charAt(0)}
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">{fullName}</h2>
              <p className="text-xs text-slate-500">{user?.email || 'alex.morgan@example.com'}</p>
              <div className="flex items-center gap-2 mt-1.5">
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Pro Plan Member
                </span>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 flex items-center gap-1">
                  <Flame className="w-3 h-3 text-amber-500 fill-amber-500" /> {profile.learningStreak}d Streak
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Full Name
              </label>
              <input
                type="text"
                value={fullName}
                onChange={e => setFullName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500 text-xs sm:text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Current Role / Title
              </label>
              <input
                type="text"
                value={currentRole}
                onChange={e => setCurrentRole(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500 text-xs sm:text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Years of Experience
              </label>
              <input
                type="number"
                min="0"
                max="30"
                value={yearsExperience}
                onChange={e => setYearsExperience(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500 text-xs sm:text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Target Role
              </label>
              <select
                value={targetJob}
                onChange={e => setTargetJob(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500 text-xs sm:text-sm bg-white font-bold text-brand-700"
              >
                {careers.map(c => (
                  <option key={c.id} value={c.title}>
                    {c.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Education Level
              </label>
              <input
                type="text"
                value={education}
                onChange={e => setEducation(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500 text-xs sm:text-sm"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Weekly Study Commitment: <strong className="text-brand-600">{weeklyHours} hours/week</strong>
              </label>
              <input
                type="range"
                min="4"
                max="40"
                step="2"
                value={weeklyHours}
                onChange={e => setWeeklyHours(Number(e.target.value))}
                className="w-full accent-brand-600"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs sm:text-sm shadow-sm transition"
            >
              <Save className="w-4 h-4" />
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
