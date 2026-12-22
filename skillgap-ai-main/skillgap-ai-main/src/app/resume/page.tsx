'use client';

import React, { useState } from 'react';
import {
  UploadCloud,
  FileText,
  Sparkles,
  CheckCircle2,
  AlertOctagon,
  ArrowRight,
  TrendingUp,
  FileCheck,
  Tag,
  Lightbulb,
  FolderGit2,
  Loader2,
  Check
} from 'lucide-react';
import { useApp } from '@/lib/storage/store';
import { useToast } from '@/components/Toast';
import { ResumeAnalysisResult } from '@/types';
import { parseAndAnalyzeResume } from '@/lib/ai/resume';
import { CircularProgress } from '@/components/CircularProgress';
import confetti from 'canvas-confetti';

const SAMPLE_RESUME_TEXT = `
Alex Morgan
Email: ankityadav@gmail.com | GitHub: github.com/alexmorgan | LinkedIn: https://www.linkedin.com/in/ankit-yadav-a99820358/

PROFESSIONAL EXPERIENCE:
Junior Business & Data Associate — TechStream Analytics (2022 – Present)
• Formulated complex SQL queries across PostgreSQL databases to analyze customer churn cohorts, saving 15 hours of manual reporting weekly.
• Maintained automated Python data cleaning scripts (Pandas, NumPy) processing 80,000 retail rows daily.
• Built interactive Excel models with dynamic arrays (XLOOKUP, INDEX/MATCH) for executive quarterly budget forecast reviews.
• Collaborated with product and engineering teams on agile sprint planning, backlog grooming, and user story definitions.

EDUCATION:
Bachelor of Science in Information Systems, State University (2018 - 2022)
Dean's Honor List | Coursework: Database Systems, Applied Statistics, Object-Oriented Programming

CERTIFICATIONS:
• Microsoft Certified: Excel Specialist
• Google Data Analytics Professional Certificate

SKILLS & TOOLS:
Languages & Tools: SQL, Python, Excel, Git, Tableau, Basic Power BI, HTML, Linux
Concepts: Data Cleaning, Exploratory Data Analysis, Sprint Retrospectives, Unit Economics
`;

export default function ResumeAnalyzerPage() {
  const { profile, careers, addResumeAnalysis, resumes } = useApp();
  const { showToast } = useToast();

  const [targetJob, setTargetJob] = useState(profile.targetJob || 'Data Analyst');
  const [resumeText, setResumeText] = useState(SAMPLE_RESUME_TEXT);
  const [fileName, setFileName] = useState('Alex_Morgan_Resume.pdf');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<ResumeAnalysisResult | null>(
    resumes.length > 0 ? resumes[0] : null
  );

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    setIsAnalyzing(true);
    showToast(`Reading and parsing ${file.name}...`, 'info');

    // Simulate reading file text
    setTimeout(() => {
      const parsed = parseAndAnalyzeResume(resumeText, file.name, targetJob);
      setAnalysisResult(parsed);
      addResumeAnalysis(parsed);
      setIsAnalyzing(false);

      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.6 }
        });
      } catch (err) {}

      showToast(`Resume analysis complete! Match score: ${parsed.resumeMatchScore}%`, 'success');
    }, 1200);
  };

  const handleRunAnalysis = async () => {
    if (!resumeText.trim()) {
      showToast('Please enter or paste your resume text', 'error');
      return;
    }

    setIsAnalyzing(true);

    try {
      const res = await fetch('/api/ai/resume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: resumeText,
          fileName,
          targetJob
        })
      });

      if (!res.ok) throw new Error('Failed to analyze resume');
      const data: ResumeAnalysisResult = await res.json();
      setAnalysisResult(data);
      addResumeAnalysis(data);

      try {
        confetti({
          particleCount: 60,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (e) {}

      showToast(`Resume analyzed! Match Score: ${data.resumeMatchScore}%`, 'success');
    } catch (err: any) {
      console.error(err);
      // Fallback local analyzer
      const fallback = parseAndAnalyzeResume(resumeText, fileName, targetJob);
      setAnalysisResult(fallback);
      addResumeAnalysis(fallback);
      showToast(`Resume analyzed! Match Score: ${fallback.resumeMatchScore}%`, 'success');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200">
            ATS & Keyword Intelligence
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-2">
            AI Resume Analyzer & Job Matcher
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-xl">
            Upload your resume (PDF or DOCX) to extract core capabilities, identify missing ATS keywords, and get tailored portfolio recommendations.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <label className="text-xs font-bold text-slate-700">Target Role:</label>
          <select
            value={targetJob}
            onChange={e => setTargetJob(e.target.value)}
            className="text-xs font-bold px-3 py-2 rounded-xl border border-slate-300 bg-white text-brand-700"
          >
            {careers.map(c => (
              <option key={c.id} value={c.title}>
                {c.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Upload & Input Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Upload Dropzone & Text Box */}
        <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 shadow-subtle p-6 space-y-4">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <UploadCloud className="w-5 h-5 text-brand-600" />
            Upload File or Paste Resume
          </h2>

          {/* Drag & drop mock upload zone */}
          <label className="border-2 border-dashed border-slate-300 hover:border-brand-500 hover:bg-brand-50/20 rounded-2xl p-6 text-center flex flex-col items-center justify-center cursor-pointer transition group">
            <div className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center mb-3 group-hover:scale-110 transition">
              <FileText className="w-6 h-6" />
            </div>
            <p className="text-xs font-bold text-slate-800">
              Drag & drop resume here, or <span className="text-brand-600 underline">browse files</span>
            </p>
            <p className="text-[11px] text-slate-400 mt-1">
              Supports PDF, DOCX, DOC, TXT (up to 10MB)
            </p>
            <input
              type="file"
              accept=".pdf,.docx,.doc,.txt"
              className="hidden"
              onChange={handleFileUpload}
            />
          </label>

          <div>
            <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-1">
              <span>Resume Text Content:</span>
              <button
                type="button"
                onClick={() => setResumeText(SAMPLE_RESUME_TEXT)}
                className="text-brand-600 hover:underline font-semibold"
              >
                Load Sample Tech Resume
              </button>
            </div>
            <textarea
              rows={9}
              value={resumeText}
              onChange={e => setResumeText(e.target.value)}
              className="w-full p-3 rounded-xl border border-slate-200 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-brand-500 bg-slate-50"
              placeholder="Paste your resume markdown or plaintext here..."
            />
          </div>

          <button
            onClick={handleRunAnalysis}
            disabled={isAnalyzing}
            className="w-full py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-extrabold text-xs shadow-sm hover:shadow transition flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Scanning Resume & ATS Matching...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                Analyze Resume Match for {targetJob}
              </>
            )}
          </button>
        </div>

        {/* Results Overview Score Card */}
        <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 shadow-subtle p-6 flex flex-col justify-between space-y-6">
          {analysisResult ? (
            <div className="space-y-6 animate-in fade-in">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div>
                  <span className="text-xs font-semibold text-slate-500">Benchmark Analysis</span>
                  <h3 className="text-lg font-bold text-slate-900 mt-0.5">
                    Target: {analysisResult.targetJob}
                  </h3>
                  <p className="text-xs text-slate-400">Source: {analysisResult.fileName}</p>
                </div>

                <div className="text-center">
                  <div className="text-3xl font-black text-brand-600">
                    {analysisResult.resumeMatchScore}%
                  </div>
                  <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">
                    Resume Match Score
                  </span>
                </div>
              </div>

              {/* Skills matched vs missing */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200/80 space-y-2">
                  <span className="text-xs font-bold text-emerald-800 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Matching Skills ({analysisResult.matchingSkills.length})
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {analysisResult.matchingSkills.map(s => (
                      <span key={s} className="text-[11px] font-semibold px-2 py-0.5 rounded bg-white text-emerald-900 border border-emerald-200 shadow-2xs">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-rose-50/60 border border-rose-200/80 space-y-2">
                  <span className="text-xs font-bold text-rose-800 flex items-center gap-1.5">
                    <AlertOctagon className="w-4 h-4 text-rose-600" />
                    Missing Skills ({analysisResult.missingSkills.length})
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {analysisResult.missingSkills.map(s => (
                      <span key={s} className="text-[11px] font-semibold px-2 py-0.5 rounded bg-white text-rose-900 border border-rose-200 shadow-2xs">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Missing ATS Keywords */}
              <div>
                <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5 mb-2">
                  <Tag className="w-3.5 h-3.5 text-brand-600" />
                  Missing ATS Keywords to Include:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {analysisResult.missingKeywords.map(kw => (
                    <span key={kw} className="text-xs font-medium px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 border border-slate-200">
                      + {kw}
                    </span>
                  ))}
                </div>
              </div>

              {/* Suggested Improvements */}
              <div>
                <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5 mb-2">
                  <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                  AI Suggested Improvements:
                </span>
                <ul className="space-y-2 text-xs text-slate-600">
                  {analysisResult.suggestedImprovements.map((imp, idx) => (
                    <li key={idx} className="flex items-start gap-2 bg-slate-50 p-2.5 rounded-lg border border-slate-200/80">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-500 mt-1.5 flex-shrink-0" />
                      <span>{imp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Recommended Projects */}
              <div>
                <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5 mb-2">
                  <FolderGit2 className="w-3.5 h-3.5 text-indigo-600" />
                  Recommended Projects for Portfolio:
                </span>
                <div className="space-y-1.5 text-xs text-slate-700 font-medium">
                  {analysisResult.recommendedProjects.map((p, idx) => (
                    <div key={idx} className="p-2.5 rounded-lg bg-indigo-50/50 border border-indigo-100 flex items-center justify-between">
                      <span>• {p}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center">
                <FileCheck className="w-7 h-7" />
              </div>
              <h3 className="text-base font-bold text-slate-800">No Resume Scanned Yet</h3>
              <p className="text-xs text-slate-500 max-w-sm">
                Upload your resume or click &quot;Load Sample Tech Resume&quot; on the left to see instant ATS matching and keyword analysis.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
