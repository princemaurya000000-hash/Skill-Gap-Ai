'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, LockKeyhole, Mail, ShieldCheck, Sparkles } from 'lucide-react';
import { useApp } from '@/lib/storage/store';
import { useToast } from '@/components/Toast';

export default function AdminLoginPage() {
  const router = useRouter();
  const { login } = useApp();
  const { showToast } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [formError, setFormError] = useState('');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail.includes('admin')) {
      setFormError('This demo admin sign-in requires an email address containing "admin".');
      return;
    }

    login(normalizedEmail);
    showToast('Admin demo session started.', 'success');
    router.push('/admin');
  };

  return (
    <div className="relative flex min-h-[80vh] items-center justify-center overflow-hidden px-4 py-12">
      <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-indigo-200/50 blur-3xl" />
      <div className="relative w-full max-w-md space-y-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-float">
        <div className="text-center">
          <Link href="/" className="mb-5 inline-flex items-center gap-2">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-tr from-brand-600 to-indigo-600 text-white shadow-glow">
              <Sparkles className="h-5 w-5" />
            </span>
          </Link>
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-brand-700">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <p className="mb-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-brand-600">
            SkillGap AI · Admin
          </p>
          <h1 className="text-2xl font-black tracking-tight text-slate-900">Admin sign in</h1>
          <p className="mt-2 text-xs leading-relaxed text-slate-500">
            Sign in to manage career tracks, projects, and platform settings.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="admin-email" className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700">
              Admin email
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="admin-email"
                type="email"
                autoComplete="username"
                required
                placeholder="admin@example.com"
                value={email}
                onChange={event => {
                  setEmail(event.target.value);
                  setFormError('');
                }}
                className="w-full rounded-xl border border-slate-300 py-3 pl-9 pr-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>

          <div>
            <label htmlFor="admin-password" className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700">
              Password
            </label>
            <div className="relative">
              <LockKeyhole className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                required
                placeholder="Enter your password"
                value={password}
                onChange={event => setPassword(event.target.value)}
                className="w-full rounded-xl border border-slate-300 py-3 pl-9 pr-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>

          {formError && (
            <p role="alert" className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">
              {formError}
            </p>
          )}

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 py-3 text-sm font-extrabold text-white shadow-sm transition hover:opacity-95"
          >
            Sign in to Admin
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <p className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2.5 text-[11px] leading-relaxed text-amber-900">
          Demo mode: passwords are not verified and this page does not provide production authentication.
        </p>

        <p className="text-center text-xs text-slate-500">
          Looking for user sign in?{' '}
          <Link href="/auth/login" className="font-bold text-brand-600 hover:underline">
            Go to user login
          </Link>
        </p>
      </div>
    </div>
  );
}
