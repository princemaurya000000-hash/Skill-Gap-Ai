'use client';

import React from 'react';
import Link from 'next/link';
import { Sparkles, Github, Twitter, Linkedin, Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-3 md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-500 to-accent-500 flex items-center justify-center text-white font-bold">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="font-extrabold text-base text-white tracking-tight">
                SkillGap<span className="text-brand-400">AI</span>
              </span>
            </Link>
            <p className="text-slate-400 text-xs leading-relaxed">
              AI-powered career assessment and predictive skills intelligence platform. Discover your gaps, master in-demand skills, and fast-track your future.
            </p>
            <div className="flex items-center gap-3 text-slate-400 pt-1">
              <a href="#" className="hover:text-white transition"><Twitter className="w-4 h-4" /></a>
              <a href="#" className="hover:text-white transition"><Github className="w-4 h-4" /></a>
              <a href="#" className="hover:text-white transition"><Linkedin className="w-4 h-4" /></a>
            </div>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px] mb-3">Platform</h4>
            <ul className="space-y-2">
              <li><Link href="/assessment" className="hover:text-white transition">Skill Gap Assessment</Link></li>
              <li><Link href="/skill-gap" className="hover:text-white transition">AI Gap Analysis</Link></li>
              <li><Link href="/roadmap" className="hover:text-white transition">Personalized Roadmap</Link></li>
              <li><Link href="/resume" className="hover:text-white transition">Resume ATS Analyzer</Link></li>
              <li><Link href="/coach" className="hover:text-white transition">AI Career Coach</Link></li>
            </ul>
          </div>

          {/* Career Tracks */}
          <div>
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px] mb-3">Popular Roles</h4>
            <ul className="space-y-2">
              <li><Link href="/careers" className="hover:text-white transition">Data Analyst</Link></li>
              <li><Link href="/careers" className="hover:text-white transition">Software Developer</Link></li>
              <li><Link href="/careers" className="hover:text-white transition">AI Engineer</Link></li>
              <li><Link href="/careers" className="hover:text-white transition">Cloud Architect</Link></li>
              <li><Link href="/careers" className="hover:text-white transition">UI/UX Designer</Link></li>
            </ul>
          </div>

          {/* Company & Legal */}
          <div>
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px] mb-3">Product</h4>
            <ul className="space-y-2">
              <li><Link href="/pricing" className="hover:text-white transition">Pricing Plans</Link></li>
              <li><Link href="/admin" className="hover:text-white transition">Admin Portal</Link></li>
              <li><a href="#" className="hover:text-white transition">API Documentation</a></li>
              <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-[11px]">
            © {new Date().getFullYear()} SkillGap AI Inc. Built for modern tech career acceleration.
          </p>
          <p className="text-slate-500 text-[11px] flex items-center gap-1">
            Engineered with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for ambitious developers & analysts.
          </p>
        </div>
      </div>
    </footer>
  );
}
