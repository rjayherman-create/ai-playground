import React, { useState } from 'react';
import { GroupSession } from '../types';
import { InstantSessionWizard } from '../components/director/InstantSessionWizard';
import { CalendarPlanner } from '../components/director/CalendarPlanner';
import { SessionBuilderWizard } from '../components/director/SessionBuilderWizard';
import { PrintableActivityGuide } from '../components/director/PrintableActivityGuide';
import { readyToRunSessions } from '../data/groupTemplates';
import { storage } from '../services/storage';
import {
  Play,
  Calendar as CalendarIcon,
  Sparkles,
  BookmarkPlus,
  Users,
  Tv,
  Printer,
  TrendingUp,
  Sliders,
  CheckCircle,
  Plus
} from 'lucide-react';

interface DirectorDashboardPageProps {
  onStartSession: (session: GroupSession) => void;
  onOpenLibrary: () => void;
  directorName?: string;
  organizationName?: string;
}

export const DirectorDashboardPage: React.FC<DirectorDashboardPageProps> = ({
  onStartSession,
  onOpenLibrary,
  directorName = 'RJ',
  organizationName = 'Sunrise Senior Living — West Hempstead'
}) => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'instant_wizard' | 'calendar' | 'builder' | 'favorites' | 'print_preview'>('dashboard');
  const [sessionForPrint, setSessionForPrint] = useState<GroupSession>(readyToRunSessions[0]);
  const [savedSessions, setSavedSessions] = useState<GroupSession[]>(() => storage.getSavedSessions());

  const handlePrintSession = (sess: GroupSession) => {
    setSessionForPrint(sess);
    setActiveTab('print_preview');
  };

  if (activeTab === 'print_preview') {
    return (
      <PrintableActivityGuide
        session={sessionForPrint}
        onBack={() => setActiveTab('dashboard')}
      />
    );
  }

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 space-y-10">
      {/* 1. Header & Community Identification */}
      <div className="card-senior border-2 border-stone-300 bg-white p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-amber-800 bg-amber-100 px-3 py-1 rounded-full">
            {organizationName}
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-navy-950 mt-2">
            Good morning, {directorName}.
          </h1>
          <p className="text-stone-600 text-sm sm:text-base font-medium">
            Your ready-to-run group programs for television and large screens are ready today.
          </p>
        </div>

        {/* Big Prominent Action: START A GROUP ACTIVITY */}
        <button
          onClick={() => setActiveTab('instant_wizard')}
          className="btn-senior-lg bg-emerald-700 text-white hover:bg-emerald-800 text-xl sm:text-2xl font-black px-10 py-5 rounded-3xl shadow-warm-lg ring-8 ring-emerald-200/60"
        >
          <Play className="w-7 h-7 fill-white" />
          START A GROUP ACTIVITY
        </button>
      </div>

      {/* Sub-Navigation Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto border-b pb-2 border-stone-200">
        {[
          { id: 'dashboard', label: "Today's Program", icon: Sparkles },
          { id: 'instant_wizard', label: 'Start a Session Now', icon: Play },
          { id: 'calendar', label: 'Program Planner & Calendar', icon: CalendarIcon },
          { id: 'builder', label: 'AI Session Builder', icon: Sliders },
          { id: 'favorites', label: 'My Favorites & Saved Sessions', icon: BookmarkPlus },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold whitespace-nowrap transition-all flex items-center gap-2 ${
                isActive
                  ? 'bg-navy-950 text-white shadow-warm-sm scale-105'
                  : 'bg-white text-stone-700 border border-stone-200 hover:bg-amber-100'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-amber-300' : 'text-amber-600'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* View 1: Main Dashboard Overview */}
      {activeTab === 'dashboard' && (
        <div className="space-y-10 animate-in fade-in">
          {/* Today's Featured Program */}
          <div className="card-senior border-4 border-amber-400 bg-gradient-to-r from-amber-50 to-amber-100/50 p-6 sm:p-8 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-xs uppercase font-black text-amber-900 bg-amber-200 px-3 py-1 rounded-full">
                  TODAY'S FEATURED PROGRAM
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-navy-950 mt-1">
                  30-Minute 1960s Fun & Memories
                </h3>
                <p className="text-stone-700 text-sm font-medium">
                  Includes Welcome Question (3m), Remember When (5m), TV Trivia (8m), Music Challenge (7m), and AI Group Story (5m).
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => handlePrintSession(readyToRunSessions[0])}
                  className="btn-senior bg-white border border-stone-300 text-stone-900 hover:bg-stone-100 text-xs"
                >
                  <Printer className="w-4 h-4" /> Print Guide
                </button>
                <button
                  onClick={() => onStartSession(readyToRunSessions[0])}
                  className="btn-senior-lg bg-emerald-700 text-white hover:bg-emerald-800 text-lg font-extrabold px-8 shadow-warm-md"
                >
                  <Play className="w-6 h-6 fill-white" /> START SESSION NOW
                </button>
              </div>
            </div>
          </div>

          {/* Quick Analytics & Community Pulse */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-3xl border-2 border-stone-200 shadow-sm space-y-1">
              <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">Sessions This Month</span>
              <div className="text-3xl font-black text-navy-950">18 Sessions</div>
              <span className="text-xs font-bold text-emerald-700">↑ 100% attendance</span>
            </div>

            <div className="bg-white p-5 rounded-3xl border-2 border-stone-200 shadow-sm space-y-1">
              <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">Most Used Activity</span>
              <div className="text-2xl font-black text-navy-950">1960s Trivia</div>
              <span className="text-xs font-bold text-stone-600">Loved by 25 residents</span>
            </div>

            <div className="bg-white p-5 rounded-3xl border-2 border-stone-200 shadow-sm space-y-1">
              <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">Average Length</span>
              <div className="text-3xl font-black text-navy-950">32 min</div>
              <span className="text-xs font-bold text-stone-600">Ideal attention span</span>
            </div>

            <div className="bg-white p-5 rounded-3xl border-2 border-stone-200 shadow-sm space-y-1">
              <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">Marked “Great”</span>
              <div className="text-3xl font-black text-emerald-700">94%</div>
              <span className="text-xs font-bold text-stone-600">High engagement</span>
            </div>
          </div>

          {/* Ready-to-Run Activity Library Quick Shelf */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xl sm:text-2xl font-black text-navy-950">
                Ready-to-Run Group Sessions
              </h3>
              <button
                onClick={onOpenLibrary}
                className="text-sm font-extrabold text-emerald-800 hover:text-emerald-900"
              >
                View Full Library (17+ Programs) →
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {readyToRunSessions.map((sess) => (
                <div
                  key={sess.id}
                  className="card-senior-interactive flex flex-col justify-between space-y-4 p-6"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs uppercase font-extrabold text-amber-800 bg-amber-100 px-2.5 py-0.5 rounded-full">
                        {sess.totalMinutes} Minutes
                      </span>
                      <span className="text-xs font-bold text-stone-500">
                        {sess.steps.length} Steps
                      </span>
                    </div>
                    <h4 className="text-xl font-extrabold text-navy-950">
                      {sess.title}
                    </h4>
                    <p className="text-xs text-stone-600">
                      Theme: {sess.theme}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 pt-2">
                    <button
                      onClick={() => handlePrintSession(sess)}
                      className="btn-senior bg-stone-100 text-stone-800 border text-xs py-2 flex-1"
                    >
                      <Printer className="w-3.5 h-3.5" /> Guide
                    </button>
                    <button
                      onClick={() => onStartSession(sess)}
                      className="btn-senior bg-emerald-700 text-white hover:bg-emerald-800 text-xs py-2 flex-1 font-extrabold"
                    >
                      <Play className="w-3.5 h-3.5 fill-white" /> Start
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* View 2: Instant 2-Click Wizard */}
      {activeTab === 'instant_wizard' && (
        <InstantSessionWizard
          onStartSession={onStartSession}
          onPrintGuide={handlePrintSession}
        />
      )}

      {/* View 3: Calendar & Program Planner */}
      {activeTab === 'calendar' && (
        <CalendarPlanner onStartActivitySlug={() => setActiveTab('instant_wizard')} />
      )}

      {/* View 4: AI Session Builder */}
      {activeTab === 'builder' && (
        <SessionBuilderWizard onStartSession={onStartSession} />
      )}

      {/* View 5: Favorites & Saved Sessions */}
      {activeTab === 'favorites' && (
        <div className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-navy-950">
            Favorite & Saved Group Sessions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {savedSessions.map((sess) => (
              <div key={sess.id} className="card-senior p-6 space-y-4 flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="text-xs font-extrabold text-amber-800 bg-amber-100 px-2.5 py-0.5 rounded-full">
                    {sess.totalMinutes} Min Program
                  </span>
                  <h3 className="text-xl font-extrabold text-navy-950">
                    {sess.title}
                  </h3>
                  <p className="text-xs text-stone-600">{sess.theme}</p>
                </div>
                <div className="flex items-center gap-2 pt-2">
                  <button
                    onClick={() => handlePrintSession(sess)}
                    className="btn-senior bg-stone-100 text-stone-800 border text-xs py-2 flex-1"
                  >
                    <Printer className="w-3.5 h-3.5" /> Guide
                  </button>
                  <button
                    onClick={() => onStartSession(sess)}
                    className="btn-senior bg-emerald-700 text-white hover:bg-emerald-800 text-xs py-2 flex-1 font-bold"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" /> Start
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
