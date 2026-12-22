'use client';

import React, { useState } from 'react';
import {
  ShieldAlert,
  Plus,
  Trash2,
  Save,
  Layers,
  Briefcase,
  FolderGit2,
  Cpu,
  BarChart3,
  CheckCircle2,
  Settings,
  Sparkles
} from 'lucide-react';
import { useApp } from '@/lib/storage/store';
import { useToast } from '@/components/Toast';
import { Career, CareerSkillRequirement, ProficiencyLevel, PriorityLevel } from '@/types';

export default function AdminPage() {
  const { careers, updateCareer, addCareer, projects } = useApp();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState<'careers' | 'prompts' | 'analytics' | 'projects'>('careers');
  const [selectedCareerId, setSelectedCareerId] = useState<string>(careers[0]?.id || 'car-1');

  // New Career Form
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('Engineering');
  const [newDifficulty, setNewDifficulty] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Intermediate');
  const [newSalary, setNewSalary] = useState('$90,000 - $130,000');

  // Add Skill to Selected Career Form
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillCategory, setNewSkillCategory] = useState<CareerSkillRequirement['category']>('Technical Skills');
  const [newSkillReqLevel, setNewSkillReqLevel] = useState<ProficiencyLevel>('Advanced');
  const [newSkillPriority, setNewSkillPriority] = useState<PriorityLevel>('High');
  const [newSkillWeight, setNewSkillWeight] = useState(4);

  // AI Prompt Templates
  const [systemPrompt, setSystemPrompt] = useState(
    `You are the Chief AI Career Strategist for SkillGap AI.
Evaluate candidate capabilities against role standards with strict precision.
Output valid JSON specifying match percentage, critical gaps, and 4-phase timelines.`
  );

  const selectedCareer = careers.find(c => c.id === selectedCareerId) || careers[0];

  const handleAddCareer = () => {
    if (!newTitle.trim()) {
      showToast('Career title is required', 'error');
      return;
    }
    const newCar: Career = {
      id: `car-${Date.now()}`,
      slug: newTitle.toLowerCase().replace(/\s+/g, '-'),
      title: newTitle.trim(),
      category: newCategory,
      description: `Professional career track for ${newTitle.trim()} with specialized skill requirements.`,
      difficulty: newDifficulty,
      avgLearningTimeMonths: 6,
      avgSalary: newSalary,
      jobGrowthRate: '+20% (High Growth)',
      skills: [
        {
          skillName: 'Core Fundamentals',
          category: 'Technical Skills',
          requiredLevel: 'Advanced',
          priority: 'Critical',
          importanceWeight: 5
        }
      ],
      roadmapOverview: ['Foundational skills', 'Production pipelines', 'System architecture']
    };

    addCareer(newCar);
    setSelectedCareerId(newCar.id);
    setNewTitle('');
    showToast(`Career track "${newCar.title}" created successfully!`, 'success');
  };

  const handleAddSkillToCareer = () => {
    if (!newSkillName.trim() || !selectedCareer) return;

    if (selectedCareer.skills.some(s => s.skillName.toLowerCase() === newSkillName.toLowerCase())) {
      showToast('Skill already exists in this career', 'info');
      return;
    }

    const newReq: CareerSkillRequirement = {
      skillName: newSkillName.trim(),
      category: newSkillCategory,
      requiredLevel: newSkillReqLevel,
      priority: newSkillPriority,
      importanceWeight: newSkillWeight
    };

    const updated = {
      ...selectedCareer,
      skills: [...selectedCareer.skills, newReq]
    };

    updateCareer(updated);
    setNewSkillName('');
    showToast(`Added requirement "${newReq.skillName}" to ${selectedCareer.title}!`, 'success');
  };

  const handleRemoveSkillFromCareer = (skillName: string) => {
    if (!selectedCareer) return;
    const updated = {
      ...selectedCareer,
      skills: selectedCareer.skills.filter(s => s.skillName !== skillName)
    };
    updateCareer(updated);
    showToast(`Removed "${skillName}" from requirements`, 'info');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <span className="text-xs font-bold text-rose-600 uppercase tracking-widest bg-rose-50 px-3 py-1 rounded-full border border-rose-200">
            Administrative Control Center
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-2 flex items-center gap-2">
            <ShieldAlert className="w-7 h-7 text-brand-600" />
            SkillGap AI Admin Panel
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Manage careers, skill requirements, weights, AI prompts, and inspect platform analytics in real-time.
          </p>
        </div>

        {/* Tab switcher */}
        <div className="flex flex-wrap gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200 text-xs font-bold">
          <button
            onClick={() => setActiveTab('careers')}
            className={`px-3 py-1.5 rounded-lg transition ${
              activeTab === 'careers' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Careers & Skills
          </button>
          <button
            onClick={() => setActiveTab('prompts')}
            className={`px-3 py-1.5 rounded-lg transition ${
              activeTab === 'prompts' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            AI Prompts
          </button>
          <button
            onClick={() => setActiveTab('analytics')}
            className={`px-3 py-1.5 rounded-lg transition ${
              activeTab === 'analytics' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Analytics
          </button>
        </div>
      </div>

      {/* TAB 1: Careers & Skill Requirements */}
      {activeTab === 'careers' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Career Selector & Creator */}
            <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 shadow-subtle p-5 space-y-4">
              <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center justify-between">
                <span>Select Career Track</span>
                <span className="text-xs font-normal text-slate-400">{careers.length} total</span>
              </h2>

              <div className="space-y-1.5 max-h-[320px] overflow-y-auto">
                {careers.map(c => (
                  <button
                    key={c.id}
                    onClick={() => setSelectedCareerId(c.id)}
                    className={`w-full p-2.5 rounded-xl text-left text-xs font-bold transition flex items-center justify-between ${
                      selectedCareer?.id === c.id
                        ? 'bg-brand-600 text-white shadow-sm'
                        : 'bg-slate-50 hover:bg-slate-100 text-slate-700'
                    }`}
                  >
                    <span>{c.title}</span>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded ${
                      selectedCareer?.id === c.id ? 'bg-brand-700 text-white' : 'bg-slate-200 text-slate-600'
                    }`}>
                      {c.skills.length} skills
                    </span>
                  </button>
                ))}
              </div>

              {/* Add New Career Form */}
              <div className="pt-4 border-t border-slate-100 space-y-3">
                <h3 className="text-xs font-bold text-slate-800 flex items-center gap-1">
                  <Plus className="w-3.5 h-3.5 text-brand-600" /> Add New Career
                </h3>
                <input
                  type="text"
                  placeholder="e.g. Site Reliability Engineer"
                  value={newTitle}
                  onChange={e => setNewTitle(e.target.value)}
                  className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-300"
                />
                <button
                  onClick={handleAddCareer}
                  className="w-full py-2 bg-slate-900 hover:bg-black text-white text-xs font-bold rounded-lg transition"
                >
                  Create Career
                </button>
              </div>
            </div>

            {/* Selected Career Skills Manager */}
            {selectedCareer && (
              <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 shadow-subtle p-6 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">
                      Skill Requirements for {selectedCareer.title}
                    </h2>
                    <p className="text-xs text-slate-500">
                      Category: {selectedCareer.category} • Difficulty: {selectedCareer.difficulty}
                    </p>
                  </div>
                  <span className="text-xs font-bold px-2.5 py-1 rounded bg-brand-50 text-brand-700">
                    Live dynamic requirements
                  </span>
                </div>

                {/* Add requirement form */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                    Add New Required Skill & Assign Importance:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 text-xs">
                    <input
                      type="text"
                      placeholder="Skill name (e.g. Docker)..."
                      value={newSkillName}
                      onChange={e => setNewSkillName(e.target.value)}
                      className="px-3 py-1.5 rounded-lg border border-slate-300"
                    />
                    <select
                      value={newSkillCategory}
                      onChange={e => setNewSkillCategory(e.target.value as any)}
                      className="px-2 py-1.5 rounded-lg border border-slate-300 bg-white"
                    >
                      <option value="Technical Skills">Technical Skills</option>
                      <option value="Tools & Technologies">Tools & Technologies</option>
                      <option value="Domain Knowledge">Domain Knowledge</option>
                      <option value="Soft Skills">Soft Skills</option>
                    </select>
                    <select
                      value={newSkillReqLevel}
                      onChange={e => setNewSkillReqLevel(e.target.value as any)}
                      className="px-2 py-1.5 rounded-lg border border-slate-300 bg-white"
                    >
                      <option value="Beginner">Req: Beginner</option>
                      <option value="Intermediate">Req: Intermediate</option>
                      <option value="Advanced">Req: Advanced</option>
                      <option value="Expert">Req: Expert</option>
                    </select>
                    <select
                      value={newSkillPriority}
                      onChange={e => setNewSkillPriority(e.target.value as any)}
                      className="px-2 py-1.5 rounded-lg border border-slate-300 bg-white"
                    >
                      <option value="Critical">Critical</option>
                      <option value="High">High</option>
                      <option value="Medium">Medium</option>
                      <option value="Low">Low</option>
                    </select>
                    <button
                      onClick={handleAddSkillToCareer}
                      className="py-1.5 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-lg transition"
                    >
                      Add Requirement
                    </button>
                  </div>
                </div>

                {/* Requirements Table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-100 text-slate-700 font-bold uppercase tracking-wider">
                      <tr>
                        <th className="py-2.5 px-3">Skill</th>
                        <th className="py-2.5 px-3">Category</th>
                        <th className="py-2.5 px-3">Required Proficiency</th>
                        <th className="py-2.5 px-3">Priority</th>
                        <th className="py-2.5 px-3">Importance Weight</th>
                        <th className="py-2.5 px-3 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {selectedCareer.skills.map(s => (
                        <tr key={s.skillName} className="hover:bg-slate-50">
                          <td className="py-3 px-3 font-bold text-slate-900">{s.skillName}</td>
                          <td className="py-3 px-3 text-slate-600">{s.category}</td>
                          <td className="py-3 px-3 font-semibold text-brand-700">{s.requiredLevel}</td>
                          <td className="py-3 px-3">
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                              s.priority === 'Critical' ? 'bg-rose-100 text-rose-800' : 'bg-slate-100 text-slate-700'
                            }`}>
                              {s.priority}
                            </span>
                          </td>
                          <td className="py-3 px-3 font-bold text-slate-700">{s.importanceWeight} / 5</td>
                          <td className="py-3 px-3 text-right">
                            <button
                              onClick={() => handleRemoveSkillFromCareer(s.skillName)}
                              className="p-1 text-slate-400 hover:text-rose-600 rounded"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: AI System Prompts */}
      {activeTab === 'prompts' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-subtle p-6 space-y-4 max-w-3xl">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Cpu className="w-5 h-5 text-brand-600" />
            AI Career Diagnostic Prompt Configuration
          </h2>
          <p className="text-xs text-slate-500">
            Tune the underlying system instructions passed to the neural analysis layer.
          </p>
          <textarea
            rows={6}
            value={systemPrompt}
            onChange={e => setSystemPrompt(e.target.value)}
            className="w-full p-3 font-mono text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
          <button
            onClick={() => showToast('AI prompt configuration updated!', 'success')}
            className="px-5 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs shadow-sm transition"
          >
            Save Prompt Configuration
          </button>
        </div>
      )}

      {/* TAB 3: Analytics */}
      {activeTab === 'analytics' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 bg-white rounded-2xl border border-slate-200 shadow-subtle">
              <span className="text-xs text-slate-500 uppercase font-semibold">Total Assessments</span>
              <p className="text-3xl font-black text-slate-900 mt-2">1,428</p>
              <span className="text-[10px] text-emerald-600 font-bold mt-1 block">↑ 18% this month</span>
            </div>
            <div className="p-5 bg-white rounded-2xl border border-slate-200 shadow-subtle">
              <span className="text-xs text-slate-500 uppercase font-semibold">Avg Skill Gap</span>
              <p className="text-3xl font-black text-rose-600 mt-2">29.4%</p>
              <span className="text-[10px] text-slate-400 mt-1 block">Across all tech roles</span>
            </div>
            <div className="p-5 bg-white rounded-2xl border border-slate-200 shadow-subtle">
              <span className="text-xs text-slate-500 uppercase font-semibold">Resumes Scanned</span>
              <p className="text-3xl font-black text-indigo-600 mt-2">842</p>
              <span className="text-[10px] text-indigo-600 font-bold mt-1 block">PDF / DOCX</span>
            </div>
            <div className="p-5 bg-white rounded-2xl border border-slate-200 shadow-subtle">
              <span className="text-xs text-slate-500 uppercase font-semibold">Coach Inquiries</span>
              <p className="text-3xl font-black text-accent-600 mt-2">4,619</p>
              <span className="text-[10px] text-accent-600 font-bold mt-1 block">Interactive chats</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
