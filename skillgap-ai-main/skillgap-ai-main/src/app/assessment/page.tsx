'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  UploadCloud,
  FileText,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Plus,
  Trash2,
  Award,
  Briefcase,
  GraduationCap,
  Layers,
  Clock,
  Loader2
} from 'lucide-react';
import { useApp } from '@/lib/storage/store';
import { useToast } from '@/components/Toast';
import { SkillItem, ProficiencyLevel } from '@/types';
import confetti from 'canvas-confetti';

const POPULAR_SKILL_SUGGESTIONS = [
  { name: 'SQL', category: 'Technical Skills' },
  { name: 'Python', category: 'Technical Skills' },
  { name: 'Power BI', category: 'Tools & Technologies' },
  { name: 'Excel', category: 'Tools & Technologies' },
  { name: 'Tableau', category: 'Tools & Technologies' },
  { name: 'TypeScript / JavaScript', category: 'Technical Skills' },
  { name: 'React', category: 'Tools & Technologies' },
  { name: 'Node.js', category: 'Tools & Technologies' },
  { name: 'Docker & Containers', category: 'Tools & Technologies' },
  { name: 'AWS / Cloud Architecture', category: 'Tools & Technologies' },
  { name: 'Prompt Engineering & LLMs', category: 'Technical Skills' },
  { name: 'Vector Databases & RAG', category: 'Tools & Technologies' },
  { name: 'Figma', category: 'Tools & Technologies' },
  { name: 'Statistics & Probability', category: 'Domain Knowledge' },
  { name: 'Data Storytelling', category: 'Soft Skills' },
  { name: 'Cross-functional Leadership', category: 'Soft Skills' }
];

export default function AssessmentPage() {
  const router = useRouter();
  const { careers, updateProfile, setReportAndRoadmap, profile } = useApp();
  const { showToast } = useToast();

  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isParsingResume, setIsParsingResume] = useState(false);

  // Form State
  const [fullName, setFullName] = useState(profile.fullName || 'Alex Morgan');
  const [currentRole, setCurrentRole] = useState(profile.currentRole || 'Junior Business Analyst');
  const [yearsExperience, setYearsExperience] = useState(profile.yearsExperience || 2);
  const [education, setEducation] = useState(profile.education || 'Bachelor of Science, Information Systems');
  const [targetJob, setTargetJob] = useState(profile.targetJob || 'Data Analyst');
  const [weeklyHours, setWeeklyHours] = useState(profile.weeklyHours || 12);

  // Skills State
  const [skillsList, setSkillsList] = useState<SkillItem[]>([
    { id: '1', name: 'Excel', category: 'Tools & Technologies', proficiency: 'Advanced' },
    { id: '2', name: 'SQL', category: 'Technical Skills', proficiency: 'Beginner' },
    { id: '3', name: 'Python', category: 'Technical Skills', proficiency: 'Intermediate' },
    { id: '4', name: 'Data Storytelling', category: 'Soft Skills', proficiency: 'Intermediate' }
  ]);

  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillCategory, setNewSkillCategory] = useState<SkillItem['category']>('Technical Skills');
  const [newSkillProficiency, setNewSkillProficiency] = useState<ProficiencyLevel>('Intermediate');

  // Additional fields
  const [certifications, setCertifications] = useState('Google Data Analytics Certificate, Excel Specialist');
  const [projectsText, setProjectsText] = useState('Analyzed company sales spreadsheets and built monthly recurring revenue summary.');

  // Handle Resume Upload & Auto-fill
  const handleResumeFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsParsingResume(true);
    showToast(`Parsing ${file.name} with AI...`, 'info');

    // Simulate reading text from file or extracting
    setTimeout(() => {
      // In browser environment, we simulate extraction based on file name & mock text
      const simulatedText = `
        Experience: 2 years as Junior Data Associate at TechCorp.
        Skills: SQL, Python, Excel, Power BI, Git, Data Cleaning, Pandas, Tableau.
        Education: B.S. in Information Systems.
        Certifications: PL-300 Microsoft Power BI.
      `;

      // Auto-populate
      setSkillsList([
        { id: 's1', name: 'SQL', category: 'Technical Skills', proficiency: 'Intermediate' },
        { id: 's2', name: 'Python', category: 'Technical Skills', proficiency: 'Intermediate' },
        { id: 's3', name: 'Excel', category: 'Tools & Technologies', proficiency: 'Advanced' },
        { id: 's4', name: 'Power BI', category: 'Tools & Technologies', proficiency: 'Intermediate' },
        { id: 's5', name: 'Data Storytelling', category: 'Soft Skills', proficiency: 'Beginner' },
        { id: 's6', name: 'Tableau', category: 'Tools & Technologies', proficiency: 'Beginner' }
      ]);
      setEducation('B.S. in Information Systems');
      setCertifications('PL-300 Microsoft Power BI');
      setYearsExperience(2);
      setIsParsingResume(false);
      showToast('Resume parsed! Extracted 6 skills, education & experience.', 'success');
    }, 1500);
  };

  const handleAddSkill = (name: string, category: SkillItem['category'], proficiency: ProficiencyLevel = 'Intermediate') => {
    if (!name.trim()) return;
    if (skillsList.some(s => s.name.toLowerCase() === name.toLowerCase())) {
      showToast(`"${name}" is already in your skills list`, 'info');
      return;
    }
    const newSkill: SkillItem = {
      id: `sk-${Date.now()}`,
      name: name.trim(),
      category,
      proficiency
    };
    setSkillsList([...skillsList, newSkill]);
    setNewSkillName('');
  };

  const handleUpdateProficiency = (id: string, proficiency: ProficiencyLevel) => {
    setSkillsList(skillsList.map(s => s.id === id ? { ...s, proficiency } : s));
  };

  const handleRemoveSkill = (id: string) => {
    setSkillsList(skillsList.filter(s => s.id !== id));
  };

  // Submit and run AI Analysis
  const handleSubmitAssessment = async () => {
    setIsSubmitting(true);

    try {
      const selectedCareer = careers.find(c => c.title === targetJob) || careers[0];

      // Update user profile in state
      updateProfile({
        fullName,
        currentRole,
        yearsExperience,
        education,
        targetJob,
        weeklyHours
      });

      // Call API endpoint
      const response = await fetch('/api/ai/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userProfile: {
            fullName,
            currentRole,
            yearsExperience,
            education,
            targetJob,
            weeklyHours,
            learningStreak: profile.learningStreak
          },
          currentSkills: skillsList,
          experienceYears: yearsExperience,
          targetCareer: selectedCareer,
          careerRequirements: selectedCareer.skills
        })
      });

      if (!response.ok) throw new Error('Failed to generate AI analysis');
      const data = await response.json();

      setReportAndRoadmap(data.report, data.roadmap);

      // Trigger Confetti!
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (e) {}

      showToast('AI analysis complete! Your skill-gap report is ready.', 'success');
      router.push('/skill-gap');
    } catch (err: any) {
      console.error(err);
      showToast(err.message || 'Error running assessment', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Title & Subtitle */}
      <div className="text-center space-y-2">
        <span className="text-xs font-bold text-brand-600 uppercase tracking-widest bg-brand-50 px-3 py-1 rounded-full border border-brand-200">
          Step-by-Step AI Evaluation
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          Career Skill Gap Assessment
        </h1>
        <p className="text-sm text-slate-600 max-w-xl mx-auto">
          Tell us where you are and where you want to go. Our AI will pinpoint your gaps and chart your exact path.
        </p>
      </div>

      {/* Progress Indicator */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-subtle">
        <div className="flex items-center justify-between relative">
          {[
            { step: 1, label: 'Profile & Target' },
            { step: 2, label: 'Technical Skills' },
            { step: 3, label: 'Soft Skills & Certs' },
            { step: 4, label: 'Review & AI Run' }
          ].map((item, idx) => {
            const isCompleted = currentStep > item.step;
            const isCurrent = currentStep === item.step;
            return (
              <div key={item.step} className="flex-1 flex flex-col items-center relative z-10">
                <button
                  onClick={() => item.step < currentStep && setCurrentStep(item.step)}
                  className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs transition ${
                    isCompleted
                      ? 'bg-emerald-500 text-white'
                      : isCurrent
                      ? 'bg-brand-600 text-white ring-4 ring-brand-100'
                      : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  {isCompleted ? '✓' : item.step}
                </button>
                <span
                  className={`text-[11px] font-semibold mt-1.5 hidden sm:inline ${
                    isCurrent ? 'text-brand-600' : 'text-slate-500'
                  }`}
                >
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Step Cards */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-subtle p-6 sm:p-8">
        {/* STEP 1: Background & Target */}
        {currentStep === 1 && (
          <div className="space-y-6 animate-in fade-in">
            {/* Resume Upload Fast-Track banner */}
            <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-brand-50 via-indigo-50 to-purple-50 border border-brand-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand-600 text-white flex items-center justify-center flex-shrink-0 shadow-sm">
                  <UploadCloud className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Want to save time? Upload your resume
                  </h3>
                  <p className="text-xs text-slate-600">
                    AI will automatically extract your skills, experience, and education. Supported: PDF, DOCX, TXT.
                  </p>
                </div>
              </div>
              <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-slate-50 text-brand-700 font-bold text-xs rounded-xl border border-brand-200 shadow-sm transition flex-shrink-0">
                {isParsingResume ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-brand-600" />
                    Extracting...
                  </>
                ) : (
                  <>
                    <FileText className="w-4 h-4 text-brand-600" />
                    Upload Resume
                  </>
                )}
                <input
                  type="file"
                  accept=".pdf,.docx,.doc,.txt"
                  className="hidden"
                  onChange={handleResumeFileChange}
                  disabled={isParsingResume}
                />
              </label>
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
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm"
                  placeholder="e.g. Alex Morgan"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Current Job / Role
                </label>
                <input
                  type="text"
                  value={currentRole}
                  onChange={e => setCurrentRole(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm"
                  placeholder="e.g. Junior Data Associate / Student"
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
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Target Job / Desired Career
                </label>
                <select
                  value={targetJob}
                  onChange={e => setTargetJob(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm bg-white font-semibold text-brand-700"
                >
                  {careers.map(c => (
                    <option key={c.id} value={c.title}>
                      {c.title} ({c.category})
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
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm"
                  placeholder="e.g. Bachelor of Science in Information Systems"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Weekly Study Hours Commitment: <span className="text-brand-600 font-extrabold">{weeklyHours} hours/week</span>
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
                <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                  <span>Casual (4 hrs)</span>
                  <span>Recommended (10-15 hrs)</span>
                  <span>Intensive (40 hrs)</span>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-4 border-t border-slate-100">
              <button
                onClick={() => setCurrentStep(2)}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm shadow-sm transition"
              >
                Next: Technical Skills
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Technical Skills & Tools */}
        {currentStep === 2 && (
          <div className="space-y-6 animate-in fade-in">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Rate Your Current Skills & Tools
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Add the technologies you know and select your self-assessed proficiency.
              </p>
            </div>

            {/* Quick add suggestion pills */}
            <div>
              <span className="text-xs font-bold text-slate-600 block mb-2">
                Click to add popular skills for {targetJob}:
              </span>
              <div className="flex flex-wrap gap-2">
                {POPULAR_SKILL_SUGGESTIONS.map(s => {
                  const alreadyAdded = skillsList.some(item => item.name.toLowerCase() === s.name.toLowerCase());
                  return (
                    <button
                      key={s.name}
                      onClick={() => handleAddSkill(s.name, s.category as any, 'Intermediate')}
                      disabled={alreadyAdded}
                      className={`text-xs font-medium px-3 py-1 rounded-lg border transition flex items-center gap-1 ${
                        alreadyAdded
                          ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-default'
                          : 'bg-white hover:bg-brand-50 text-slate-700 hover:text-brand-700 border-slate-200 hover:border-brand-300'
                      }`}
                    >
                      <Plus className="w-3 h-3" />
                      {s.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Custom Skill Input */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row gap-3 items-center">
              <input
                type="text"
                placeholder="Or type custom skill (e.g. Scikit-learn)..."
                value={newSkillName}
                onChange={e => setNewSkillName(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleAddSkill(newSkillName, newSkillCategory, newSkillProficiency)}
                className="w-full sm:flex-1 px-3.5 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
              <select
                value={newSkillCategory}
                onChange={e => setNewSkillCategory(e.target.value as any)}
                className="w-full sm:w-auto px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
              >
                <option value="Technical Skills">Technical Skills</option>
                <option value="Tools & Technologies">Tools & Technologies</option>
                <option value="Domain Knowledge">Domain Knowledge</option>
                <option value="Soft Skills">Soft Skills</option>
              </select>
              <button
                onClick={() => handleAddSkill(newSkillName, newSkillCategory, newSkillProficiency)}
                className="w-full sm:w-auto px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs rounded-lg transition"
              >
                Add Skill
              </button>
            </div>

            {/* Active Skills List with Level Pickers */}
            <div className="space-y-2.5">
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Current Skill Inventory ({skillsList.length} added)
              </span>

              {skillsList.map(skill => (
                <div
                  key={skill.id}
                  className="p-3.5 rounded-xl border border-slate-200 bg-white hover:border-slate-300 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition"
                >
                  <div>
                    <span className="text-sm font-bold text-slate-900">{skill.name}</span>
                    <span className="text-[10px] ml-2 font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                      {skill.category}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {(['Beginner', 'Intermediate', 'Advanced', 'Expert'] as ProficiencyLevel[]).map(lvl => (
                      <button
                        key={lvl}
                        onClick={() => handleUpdateProficiency(skill.id, lvl)}
                        className={`text-xs px-2.5 py-1 rounded-md font-semibold transition ${
                          skill.proficiency === lvl
                            ? 'bg-brand-600 text-white shadow-sm'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {lvl}
                      </button>
                    ))}
                    <button
                      onClick={() => handleRemoveSkill(skill.id)}
                      className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition ml-2"
                      title="Remove skill"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-between pt-4 border-t border-slate-100">
              <button
                onClick={() => setCurrentStep(1)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm transition"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>
              <button
                onClick={() => setCurrentStep(3)}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm shadow-sm transition"
              >
                Next: Soft Skills & Certs
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Soft Skills, Certifications & Projects */}
        {currentStep === 3 && (
          <div className="space-y-6 animate-in fade-in">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Certifications, Soft Skills & Projects
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                These credentials help AI calibrate domain authority and seniority benchmarks.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Certifications & Licenses
                </label>
                <input
                  type="text"
                  value={certifications}
                  onChange={e => setCertifications(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm"
                  placeholder="e.g. AWS Solutions Architect, CompTIA Security+, PL-300"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Recent Work & Portfolio Projects Summary
                </label>
                <textarea
                  rows={3}
                  value={projectsText}
                  onChange={e => setProjectsText(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm"
                  placeholder="Describe 1-2 major projects you built or contributed to..."
                />
              </div>
            </div>

            <div className="flex justify-between pt-4 border-t border-slate-100">
              <button
                onClick={() => setCurrentStep(2)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm transition"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>
              <button
                onClick={() => setCurrentStep(4)}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm shadow-sm transition"
              >
                Next: Review & Run AI
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: Review & Run AI */}
        {currentStep === 4 && (
          <div className="space-y-6 animate-in fade-in">
            <div className="text-center max-w-lg mx-auto space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-brand-600 to-accent-600 text-white flex items-center justify-center mx-auto shadow-glow">
                <Sparkles className="w-6 h-6 animate-pulse" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                Ready to Generate Your Skill Gap Report
              </h3>
              <p className="text-xs text-slate-600">
                Our AI will compare your {skillsList.length} skills with requirements for <strong>{targetJob}</strong> and construct your custom 4-phase roadmap.
              </p>
            </div>

            {/* Summary Review Card */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-2 pb-2 border-b border-slate-200">
                <div>
                  <span className="text-slate-500">Candidate:</span>
                  <p className="font-bold text-slate-900">{fullName}</p>
                </div>
                <div>
                  <span className="text-slate-500">Target Role:</span>
                  <p className="font-bold text-brand-700">{targetJob}</p>
                </div>
                <div>
                  <span className="text-slate-500">Experience:</span>
                  <p className="font-bold text-slate-900">{yearsExperience} years</p>
                </div>
                <div>
                  <span className="text-slate-500">Weekly Commitment:</span>
                  <p className="font-bold text-slate-900">{weeklyHours} hours/week</p>
                </div>
              </div>

              <div>
                <span className="text-slate-500 block mb-1">Evaluated Skills ({skillsList.length}):</span>
                <div className="flex flex-wrap gap-1.5">
                  {skillsList.map(s => (
                    <span key={s.name} className="px-2 py-0.5 rounded bg-white border border-slate-200 font-medium text-slate-700">
                      {s.name} ({s.proficiency})
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex justify-between pt-4 border-t border-slate-100">
              <button
                onClick={() => setCurrentStep(3)}
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm transition"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>
              <button
                onClick={handleSubmitAssessment}
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-gradient-to-r from-brand-600 via-indigo-600 to-accent-600 hover:opacity-95 text-white font-extrabold text-sm shadow-glow transition transform active:scale-95 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Running AI Neural Analysis...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Generate My Skill Gap Report
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
