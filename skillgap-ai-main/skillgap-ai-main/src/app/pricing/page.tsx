'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Check,
  Sparkles,
  Zap,
  HelpCircle,
  ShieldCheck,
  CreditCard,
  ArrowRight
} from 'lucide-react';
import { useApp } from '@/lib/storage/store';
import { useToast } from '@/components/Toast';
import confetti from 'canvas-confetti';

export default function PricingPage() {
  const { user, login } = useApp();
  const { showToast } = useToast();
  const [annualBilling, setAnnualBilling] = useState(true);

  const handleSelectPlan = (planName: string) => {
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 }
      });
    } catch (e) {}
    showToast(`You are on the ${planName} plan! Unlimited access enabled.`, 'success');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      {/* Title */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <span className="text-xs font-bold text-brand-600 uppercase tracking-widest bg-brand-50 px-3 py-1 rounded-full border border-brand-200">
          Transparent Investment in Your Career
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
          Accelerate Your Transition to Tech
        </h1>
        <p className="text-sm sm:text-base text-slate-600">
          Choose the plan that fits your ambition. From self-serve diagnostics to complete 24/7 AI career coaching.
        </p>

        {/* Monthly / Annual Toggle */}
        <div className="flex items-center justify-center gap-3 pt-4">
          <span className={`text-xs font-semibold ${!annualBilling ? 'text-slate-900' : 'text-slate-500'}`}>
            Monthly Billing
          </span>
          <button
            onClick={() => setAnnualBilling(!annualBilling)}
            className="w-12 h-6 rounded-full bg-brand-600 p-1 transition flex items-center"
            aria-label="Toggle annual billing"
          >
            <div
              className={`w-4 h-4 rounded-full bg-white transition-transform ${
                annualBilling ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
          <span className={`text-xs font-semibold flex items-center gap-1.5 ${annualBilling ? 'text-slate-900' : 'text-slate-500'}`}>
            Annual Billing
            <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
              Save 20%
            </span>
          </span>
        </div>
      </div>

      {/* Pricing Cards Grid (Requirement 18) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {/* FREE CARD */}
        <div className="bg-white rounded-3xl border border-slate-200 p-8 flex flex-col justify-between space-y-6 shadow-subtle hover:shadow-card transition">
          <div className="space-y-4">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Free Tier
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-black text-slate-900">$0</span>
              <span className="text-xs text-slate-500">/ forever free</span>
            </div>
            <p className="text-xs text-slate-600">
              Perfect for getting an initial snapshot of your skills and seeing where you stand.
            </p>

            <ul className="space-y-3 text-xs text-slate-700 pt-4 border-t border-slate-100">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span><strong>1 skill assessment</strong></span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span><strong>Basic skill-gap report</strong></span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span><strong>Basic roadmap overview</strong></span>
              </li>
              <li className="flex items-center gap-2 text-slate-400">
                <span className="w-4 h-4 text-center">—</span>
                <span>Resume ATS scanning</span>
              </li>
              <li className="flex items-center gap-2 text-slate-400">
                <span className="w-4 h-4 text-center">—</span>
                <span>SkillGap AI Coach Assistant</span>
              </li>
            </ul>
          </div>

          <Link
            href="/assessment"
            className="w-full py-3 rounded-xl border border-slate-300 hover:bg-slate-50 font-bold text-xs text-slate-700 text-center transition block"
          >
            Start Free Assessment
          </Link>
        </div>

        {/* PRO CARD */}
        <div className="bg-white rounded-3xl border-2 border-brand-500 p-8 flex flex-col justify-between space-y-6 shadow-glow relative">
          <span className="absolute -top-3 right-8 text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-gradient-to-r from-brand-600 to-accent-600 text-white shadow-md">
            Most Popular
          </span>

          <div className="space-y-4">
            <span className="text-xs font-bold text-brand-600 uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> Pro Plan
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-black text-slate-900">
                ${annualBilling ? '15' : '19'}
              </span>
              <span className="text-xs text-slate-500">
                / month {annualBilling && '(billed annually)'}
              </span>
            </div>
            <p className="text-xs text-slate-600">
              The full AI career intelligence suite for job seekers targeting rapid promotions and high-impact transitions.
            </p>

            <ul className="space-y-3 text-xs text-slate-700 pt-4 border-t border-slate-100">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-brand-600 flex-shrink-0" />
                <span><strong>Unlimited assessments</strong> across all 10+ careers</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-brand-600 flex-shrink-0" />
                <span><strong>Resume analysis & ATS optimization</strong></span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-brand-600 flex-shrink-0" />
                <span><strong>Detailed 4-phase AI roadmap</strong> with milestone checklists</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-brand-600 flex-shrink-0" />
                <span><strong>SkillGap AI Coach</strong> 24/7 interactive chat & quizzes</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-brand-600 flex-shrink-0" />
                <span><strong>Curated portfolio project recommendations</strong></span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-brand-600 flex-shrink-0" />
                <span><strong>Real-time learning streak & progress tracking</strong></span>
              </li>
            </ul>
          </div>

          <button
            onClick={() => handleSelectPlan('Pro')}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-brand-600 via-indigo-600 to-accent-600 hover:opacity-95 text-white font-extrabold text-xs shadow-glow transition transform active:scale-95"
          >
            Upgrade to Pro Now
          </button>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="max-w-3xl mx-auto space-y-4 pt-8 border-t border-slate-200">
        <h2 className="text-xl font-bold text-slate-900 text-center mb-6">
          Frequently Asked Questions
        </h2>

        <details className="p-4 bg-white rounded-xl border border-slate-200 text-xs">
          <summary className="font-bold text-slate-900 cursor-pointer flex justify-between items-center">
            <span>How does the AI determine my skill gap?</span>
            <span className="text-brand-600 font-bold">▼</span>
          </summary>
          <p className="mt-2 text-slate-600 leading-relaxed">
            Our AI model benchmarks your current proficiency across technical syntax, frameworks, domain logic, and soft skills against standardized market requirements scraped from thousands of active hiring posts.
          </p>
        </details>

        <details className="p-4 bg-white rounded-xl border border-slate-200 text-xs">
          <summary className="font-bold text-slate-900 cursor-pointer flex justify-between items-center">
            <span>Can I change my target role later?</span>
            <span className="text-brand-600 font-bold">▼</span>
          </summary>
          <p className="mt-2 text-slate-600 leading-relaxed">
            Yes! In the Career Explorer, you can test and compare your skills against Software Engineering, AI Engineering, Cloud Architecture, UI/UX, or Data Analysis at any time.
          </p>
        </details>

        <details className="p-4 bg-white rounded-xl border border-slate-200 text-xs">
          <summary className="font-bold text-slate-900 cursor-pointer flex justify-between items-center">
            <span>What happens after I complete my roadmap?</span>
            <span className="text-brand-600 font-bold">▼</span>
          </summary>
          <p className="mt-2 text-slate-600 leading-relaxed">
            Phase 4 guides you through portfolio deployment, GitHub showcase optimization, and real mock interview simulations with the AI Career Coach.
          </p>
        </details>
      </div>
    </div>
  );
}
