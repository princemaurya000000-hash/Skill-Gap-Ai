'use client';

import React, { useState, useRef, useEffect } from 'react';
import {
  Bot,
  Send,
  Sparkles,
  HelpCircle,
  CheckCircle2,
  XCircle,
  Lightbulb,
  Clock,
  ArrowRight,
  RotateCcw,
  User,
  Loader2
} from 'lucide-react';
import { useApp } from '@/lib/storage/store';
import { useToast } from '@/components/Toast';
import { ChatMessage } from '@/types';
import confetti from 'canvas-confetti';

const QUICK_STARTER_PROMPTS = [
  'What should I learn next?',
  'How long will it take me to become job-ready?',
  'Why is SQL important for my target role?',
  'Give me a project to practice Python.',
  'Test my knowledge of Excel.',
  'Create interview questions for my target job.'
];

export default function CoachPage() {
  const { currentReport, currentRoadmap, profile, chatMessages, addChatMessage } = useApp();
  const { showToast } = useToast();

  const [inputQuery, setInputQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number | null>>({});
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize welcome message if empty
  useEffect(() => {
    if (chatMessages.length === 0) {
      const initialWelcome: ChatMessage = {
        id: 'msg-welcome',
        sender: 'assistant',
        content: `Hello ${profile.fullName}! I'm your dedicated **SkillGap AI Coach**.\n\nI have loaded your active profile for **${currentReport?.targetRole || profile.targetJob || 'Data Analyst'}** with a **${currentReport?.overallMatchScore || 68}% current skill match**.\n\nAsk me anything about what to learn next, how to structure your study hours, request hands-on project briefs, or let me quiz you on technical concepts!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedActions: [
          'What should I learn next?',
          'How long will it take me to become job-ready?',
          'Test my knowledge of Excel.'
        ]
      };
      addChatMessage(initialWelcome);
    }
  }, [chatMessages.length, profile.fullName, profile.targetJob, currentReport, addChatMessage]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, isTyping]);

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || inputQuery;
    if (!query.trim()) return;

    const userMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      content: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    addChatMessage(userMessage);
    setInputQuery('');
    setIsTyping(true);

    try {
      const response = await fetch('/api/ai/coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query,
          context: {
            userProfile: profile,
            report: currentReport,
            roadmap: currentRoadmap
          }
        })
      });

      if (!response.ok) throw new Error('Failed to fetch coach response');
      const coachReply: ChatMessage = await response.json();
      addChatMessage(coachReply);
    } catch (err: any) {
      console.error(err);
      showToast('Error connecting with coach assistant', 'error');
    } finally {
      setIsTyping(false);
    }
  };

  const handleSelectQuizOption = (msgId: string, optionIdx: number, correctIdx: number) => {
    setQuizAnswers(prev => ({ ...prev, [msgId]: optionIdx }));
    if (optionIdx === correctIdx) {
      try {
        confetti({
          particleCount: 40,
          spread: 50,
          origin: { y: 0.7 }
        });
      } catch (e) {}
      showToast('Correct! Great job!', 'success');
    } else {
      showToast('Not quite! Check the explanation below.', 'error');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Coach Header Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-accent-600 to-brand-600 text-white flex items-center justify-center shadow-glow flex-shrink-0">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-black text-slate-900">SkillGap AI Coach</h1>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Active Mentor
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Personalized with your {currentReport?.targetRole || 'Data Analyst'} roadmap & {currentReport?.overallMatchScore || 68}% skill match score
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="px-3 py-1.5 rounded-xl bg-slate-100 font-semibold text-slate-700">
            Target: <strong>{currentReport?.targetRole || 'Data Analyst'}</strong>
          </span>
        </div>
      </div>

      {/* Quick Prompt Starter Chips (Exact 6 from requirement 12) */}
      <div className="space-y-1.5">
        <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
          Suggested Career Questions:
        </span>
        <div className="flex flex-wrap gap-2">
          {QUICK_STARTER_PROMPTS.map(prompt => (
            <button
              key={prompt}
              onClick={() => handleSendMessage(prompt)}
              className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-white hover:bg-brand-50 text-slate-700 hover:text-brand-700 border border-slate-200 hover:border-brand-300 shadow-2xs transition"
            >
              💬 {prompt}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Messages Box */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-subtle p-4 sm:p-6 min-h-[460px] max-h-[600px] overflow-y-auto space-y-6">
        {chatMessages.map(msg => {
          const isUser = msg.sender === 'user';
          const selectedAnswer = quizAnswers[msg.id];

          return (
            <div
              key={msg.id}
              className={`flex gap-3.5 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
            >
              {/* Avatar */}
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                  isUser
                    ? 'bg-brand-600 text-white'
                    : 'bg-gradient-to-tr from-accent-600 to-indigo-600 text-white shadow-sm'
                }`}
              >
                {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              {/* Message Bubble */}
              <div
                className={`max-w-[85%] rounded-2xl p-4 text-xs sm:text-sm space-y-3 leading-relaxed ${
                  isUser
                    ? 'bg-brand-600 text-white font-medium shadow-sm rounded-tr-none'
                    : 'bg-slate-50 text-slate-800 border border-slate-200/80 rounded-tl-none'
                }`}
              >
                {/* Content with markdown linebreaks */}
                <div className="whitespace-pre-wrap space-y-2">
                  {msg.content.split('\n\n').map((para, pIdx) => (
                    <p key={pIdx}>{para}</p>
                  ))}
                </div>

                {/* Interactive Quiz Component if present */}
                {msg.quiz && (
                  <div className="mt-3 p-4 rounded-xl bg-white border border-brand-200 space-y-3 text-slate-900 shadow-sm">
                    <div className="flex items-center gap-1.5 text-brand-700 font-bold text-xs uppercase tracking-wide">
                      <HelpCircle className="w-4 h-4" /> Knowledge Check Challenge
                    </div>
                    <p className="font-bold text-xs text-slate-900">{msg.quiz.question}</p>

                    <div className="space-y-1.5">
                      {msg.quiz.options.map((opt, optIdx) => {
                        const isChosen = selectedAnswer === optIdx;
                        const isCorrect = optIdx === msg.quiz?.correctIndex;
                        const answered = selectedAnswer !== undefined;

                        let btnStyle = 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100';
                        if (answered) {
                          if (isCorrect) {
                            btnStyle = 'bg-emerald-50 border-emerald-300 text-emerald-800 font-bold';
                          } else if (isChosen) {
                            btnStyle = 'bg-rose-50 border-rose-300 text-rose-800 font-bold';
                          } else {
                            btnStyle = 'opacity-50 bg-slate-50 border-slate-200 text-slate-500';
                          }
                        }

                        return (
                          <button
                            key={optIdx}
                            disabled={answered}
                            onClick={() => handleSelectQuizOption(msg.id, optIdx, msg.quiz!.correctIndex)}
                            className={`w-full p-2.5 rounded-lg border text-left text-xs transition flex items-center justify-between ${btnStyle}`}
                          >
                            <span>{opt}</span>
                            {answered && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                            {answered && isChosen && !isCorrect && <XCircle className="w-4 h-4 text-rose-600" />}
                          </button>
                        );
                      })}
                    </div>

                    {selectedAnswer !== undefined && (
                      <div className="p-3 rounded-lg bg-brand-50/60 border border-brand-100 text-xs text-brand-950">
                        <strong>Explanation: </strong>
                        {msg.quiz.explanation}
                      </div>
                    )}
                  </div>
                )}

                {/* Suggested Action Chips */}
                {msg.suggestedActions && msg.suggestedActions.length > 0 && (
                  <div className="pt-2 border-t border-slate-200/60 flex flex-wrap gap-1.5">
                    {msg.suggestedActions.map((act, actIdx) => (
                      <button
                        key={actIdx}
                        onClick={() => handleSendMessage(act)}
                        className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-white hover:bg-brand-50 text-brand-700 border border-brand-200 transition"
                      >
                        {act} →
                      </button>
                    ))}
                  </div>
                )}

                <div
                  className={`text-[10px] ${
                    isUser ? 'text-brand-200 text-right' : 'text-slate-400'
                  }`}
                >
                  {msg.timestamp}
                </div>
              </div>
            </div>
          );
        })}

        {isTyping && (
          <div className="flex gap-3.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-accent-600 to-indigo-600 text-white flex items-center justify-center text-xs">
              <Bot className="w-4 h-4" />
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex items-center gap-2 text-xs text-slate-500">
              <Loader2 className="w-4 h-4 animate-spin text-brand-600" />
              <span>SkillGap AI Coach is typing...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input box */}
      <div className="relative">
        <textarea
          rows={2}
          value={inputQuery}
          onChange={e => setInputQuery(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSendMessage();
            }
          }}
          placeholder="Ask your coach anything (e.g. 'Give me an Excel quiz' or 'What should I learn next?')..."
          className="w-full p-3.5 pr-24 rounded-2xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500 text-xs sm:text-sm bg-white shadow-subtle resize-none"
        />

        <button
          onClick={() => handleSendMessage()}
          disabled={!inputQuery.trim() || isTyping}
          className="absolute right-3 bottom-3 px-4 py-2 bg-gradient-to-r from-brand-600 to-indigo-600 hover:opacity-95 text-white rounded-xl font-bold text-xs shadow-sm flex items-center gap-1.5 transition disabled:opacity-40"
        >
          <span>Send</span>
          <Send className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
