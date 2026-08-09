import React, { useState } from 'react';
import { GroupSession } from '../types';
import { InstantSessionWizard } from '../components/director/InstantSessionWizard';
import { PrintableActivityGuide } from '../components/director/PrintableActivityGuide';
import { readyToRunSessions } from '../data/groupTemplates';
import { Tv, Sparkles, CheckCircle2, Clock, Users, Printer, Play, ArrowRight, ShieldCheck, Heart } from 'lucide-react';

interface DirectorSalesPageProps {
  onStartSession: (session: GroupSession) => void;
  onNavigate: (view: string) => void;
}

export const DirectorSalesPage: React.FC<DirectorSalesPageProps> = ({ onStartSession, onNavigate }) => {
  const [showDemoBuilder, setShowDemoBuilder] = useState(false);
  const [previewGuideSession, setPreviewGuideSession] = useState<GroupSession | null>(null);
  const [demoRequested, setDemoRequested] = useState(false);

  const benefits = [
    { title: 'LESS PLANNING', desc: 'No more spending late nights creating trivia sheets. Ready in 2 minutes.', icon: '⏰' },
    { title: 'NEW ACTIVITIES EVERY WEEK', desc: 'Fresh seasonal trivia, virtual travel destinations, and creative adventures every Monday.', icon: '✨' },
    { title: 'READY-TO-RUN SESSIONS', desc: 'Complete 10, 20, 30, 45, or 60-minute structured agendas ready to launch.', icon: '⚡' },
    { title: 'WORKS ON A TV OR PROJECTOR', desc: 'Huge 36px+ fonts and high contrast designed for residents across the room.', icon: '📺' },
    { title: 'NO RESIDENT ACCOUNTS REQUIRED', desc: '25 seniors participate naturally without phones, passwords, or logins.', icon: '👥' },
    { title: 'AI PERSONALIZES THE EXPERIENCE', desc: 'Adjust difficulty live: "Make it easier", "More music", or "Make it funnier".', icon: '🪄' },
    { title: 'PRINTABLE ACTIVITY GUIDES', desc: 'Professional paper PDF guides with instructions and answers for offline running.', icon: '🖨️' }
  ];

  return (
    <div className="max-w-6xl mx-auto py-10 px-4 sm:px-6 space-y-16 select-none">
      {/* 1. Hero Section */}
      <section className="text-center space-y-6 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 border border-amber-300 text-stone-900 font-extrabold text-xs">
          🏢 For Senior Living Communities & Activity Professionals
        </div>

        <h1 className="text-4xl sm:text-6xl font-black text-navy-950 tracking-tight leading-tight">
          YOUR NEXT GREAT GROUP ACTIVITY IS READY.
        </h1>

        <p className="text-xl sm:text-2xl text-stone-700 font-serif italic max-w-3xl mx-auto leading-relaxed">
          “AI Playground gives senior activity professionals ready-to-run trivia, reminiscence, travel, creative and AI-powered group programs.”
        </p>

        {/* Action CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <button
            onClick={() => onNavigate('pricing')}
            className="btn-senior-lg bg-emerald-700 text-white hover:bg-emerald-800 text-xl font-extrabold px-10 shadow-warm-lg ring-4 ring-emerald-200"
          >
            START FREE TRIAL <ArrowRight className="w-5 h-5" />
          </button>

          <button
            onClick={() => setDemoRequested(true)}
            className="btn-senior-lg bg-navy-950 text-white hover:bg-navy-900 text-xl font-extrabold px-10 shadow-warm-md"
          >
            {demoRequested ? 'Demo Request Received! We’ll Call Today' : 'REQUEST A DEMO'}
          </button>
        </div>
      </section>

      {/* 2. Interactive Demo: BUILD A 30-MINUTE SESSION */}
      <section className="space-y-6">
        <div className="text-center space-y-2">
          <span className="text-xs uppercase font-extrabold tracking-widest text-amber-800 bg-amber-100 px-3 py-1 rounded-full">
            Try the Interactive Demo
          </span>
          <h2 className="text-3xl font-black text-navy-950">
            Build a 30-Minute Session Right Now
          </h2>
          <p className="text-stone-600 text-sm">
            Experience how fast and simple it is to generate an entire group program.
          </p>
        </div>

        {!previewGuideSession ? (
          <InstantSessionWizard
            onStartSession={onStartSession}
            onPrintGuide={(sess) => setPreviewGuideSession(sess)}
          />
        ) : (
          <PrintableActivityGuide
            session={previewGuideSession}
            onBack={() => setPreviewGuideSession(null)}
          />
        )}
      </section>

      {/* 3. 7 Key Benefits Grid */}
      <section className="space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-black text-navy-950">
            Why Senior Communities Choose AI Playground
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((b, idx) => (
            <div key={idx} className="card-senior p-6 space-y-3 bg-white">
              <div className="text-4xl">{b.icon}</div>
              <h3 className="text-lg font-black text-navy-950">
                {b.title}
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-medium">
                {b.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Pricing Preview & Bottom CTA */}
      <section className="card-senior border-4 border-amber-400 bg-navy-950 text-white p-8 sm:p-14 rounded-3xl text-center space-y-6 shadow-warm-xl">
        <h2 className="text-3xl sm:text-5xl font-black text-white">
          Bring AI Playground to Your Residents This Week
        </h2>
        <p className="text-lg sm:text-xl text-amber-100 font-serif italic max-w-2xl mx-auto">
          Join hundreds of activity directors providing joyful, engaging, AI-powered sessions every day.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <button
            onClick={() => onNavigate('pricing')}
            className="btn-senior-lg bg-amber-400 text-stone-950 hover:bg-amber-300 text-xl font-black px-12 shadow-2xl"
          >
            START 14-DAY FREE TRIAL
          </button>
        </div>
      </section>
    </div>
  );
};
