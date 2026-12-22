'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Sparkles,
  Flame,
  LayoutDashboard,
  ClipboardCheck,
  TrendingUp,
  Milestone,
  Compass,
  FileText,
  FolderGit2,
  Bot,
  ShieldAlert,
  Menu,
  X,
  CreditCard,
  User as UserIcon,
  RotateCcw
} from 'lucide-react';
import { useApp } from '@/lib/storage/store';
import { useToast } from '@/components/Toast';

export function Navbar() {
  const pathname = usePathname();
  const { user, profile, resetToDemo } = useApp();
  const { showToast } = useToast();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const navLinks = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Assessment', href: '/assessment', icon: ClipboardCheck },
    { name: 'Skill Gap', href: '/skill-gap', icon: TrendingUp },
    { name: 'Roadmap', href: '/roadmap', icon: Milestone },
    { name: 'Careers', href: '/careers', icon: Compass },
    { name: 'Resume', href: '/resume', icon: FileText },
    { name: 'Projects', href: '/projects', icon: FolderGit2 },
    { name: 'AI Coach', href: '/coach', icon: Bot },
    { name: 'Pricing', href: '/pricing', icon: CreditCard },
    { name: 'Admin', href: '/admin', icon: ShieldAlert }
  ];

  const handleReset = () => {
    resetToDemo();
    showToast('Reset data to default interactive demo state!', 'info');
  };

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-600 via-indigo-600 to-accent-600 flex items-center justify-center text-white shadow-glow group-hover:scale-105 transition">
                <Sparkles className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-lg text-slate-900 tracking-tight flex items-center gap-1">
                  SkillGap<span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-accent-600">AI</span>
                </span>
                <span className="text-[10px] text-slate-400 font-medium -mt-1 hidden sm:inline">
                  Career Intelligence Platform
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden xl:flex items-center gap-1">
              {navLinks.map(link => {
                const isActive = pathname === link.href;
                const Icon = link.icon;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition ${
                      isActive
                        ? 'bg-brand-50 text-brand-700 shadow-sm border border-brand-200/60'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-brand-600' : 'text-slate-400'}`} />
                    {link.name}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right Action Icons & User */}
          <div className="flex items-center gap-3">
            {/* Streak Counter */}
            <div
              title={`${profile.learningStreak} Day Active Learning Streak!`}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold"
            >
              <Flame className="w-4 h-4 text-amber-500 fill-amber-500 animate-pulse" />
              <span>{profile.learningStreak}d Streak</span>
            </div>

            {/* Reset Demo button */}
            <button
              onClick={handleReset}
              title="Reset state to initial interactive demo"
              className="hidden md:flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition border border-transparent hover:border-slate-200"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Demo</span>
            </button>

            {/* Assessment CTA */}
            <Link
              href="/assessment"
              className="hidden sm:inline-flex items-center justify-center px-3.5 py-1.5 text-xs font-bold text-white bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-700 hover:to-indigo-700 rounded-xl shadow-sm hover:shadow transition"
            >
              Analyze Skills
            </Link>

            {/* User Profile avatar dropdown */}
            <div className="relative">
              <button
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center gap-2 p-1 rounded-full hover:ring-2 hover:ring-brand-400 transition"
                aria-label="User profile menu"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-brand-600 to-accent-600 text-white flex items-center justify-center font-bold text-xs shadow-sm">
                  {user?.name?.charAt(0) || 'A'}
                </div>
              </button>

              {userDropdownOpen && (
                <div
                  onMouseLeave={() => setUserDropdownOpen(false)}
                  className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-float border border-slate-200 py-1.5 z-50 text-slate-900 animate-in fade-in"
                >
                  <div className="px-4 py-2 border-b border-slate-100">
                    <p className="text-xs font-bold text-slate-900">{profile.fullName}</p>
                    <p className="text-[11px] text-slate-500 truncate">{user?.email || 'alex@example.com'}</p>
                    <span className="inline-block mt-1 text-[10px] font-bold px-2 py-0.5 rounded bg-brand-50 text-brand-700 border border-brand-200">
                      Target: {profile.targetJob}
                    </span>
                  </div>
                  <Link
                    href="/profile"
                    onClick={() => setUserDropdownOpen(false)}
                    className="flex items-center gap-2 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
                  >
                    <UserIcon className="w-3.5 h-3.5 text-slate-400" />
                    Profile & Goals
                  </Link>
                  <Link
                    href="/pricing"
                    onClick={() => setUserDropdownOpen(false)}
                    className="flex items-center gap-2 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
                  >
                    <CreditCard className="w-3.5 h-3.5 text-slate-400" />
                    Subscription (Pro Active)
                  </Link>
                  <Link
                    href="/admin"
                    onClick={() => setUserDropdownOpen(false)}
                    className="flex items-center gap-2 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
                  >
                    <ShieldAlert className="w-3.5 h-3.5 text-slate-400" />
                    Admin Panel
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-b border-slate-200 px-4 py-3 space-y-1 shadow-md">
          {navLinks.map(link => {
            const isActive = pathname === link.href;
            const Icon = link.icon;
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-3 py-2 text-sm font-semibold rounded-lg transition ${
                  isActive
                    ? 'bg-brand-50 text-brand-700'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-brand-600' : 'text-slate-400'}`} />
                {link.name}
              </Link>
            );
          })}
          <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
            <Link
              href="/assessment"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-2 text-xs font-bold text-white bg-brand-600 rounded-xl"
            >
              Take Skill Assessment
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
