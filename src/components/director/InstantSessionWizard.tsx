import React, { useState } from 'react';
import { GroupSession } from '../../types';
import { generateCustomGroupSession, readyToRunSessions } from '../../data/groupTemplates';
import { storage } from '../../services/storage';
import { Sparkles, Clock, Play, Printer, BookmarkPlus, ArrowRight, ArrowLeft } from 'lucide-react';

interface InstantSessionWizardProps {
  onStartSession: (session: GroupSession) => void;
  onPrintGuide: (session: GroupSession) => void;
}

export const InstantSessionWizard: React.FC<InstantSessionWizardProps> = ({
  onStartSession,
  onPrintGuide,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedDuration, setSelectedDuration] = useState<number>(30);
  const [selectedTheme, setSelectedTheme] = useState<string>('1960s Nostalgia & Trivia');
  const [generatedSession, setGeneratedSession] = useState<GroupSession>(readyToRunSessions[0]);
  const [isSaved, setIsSaved] = useState(false);

  const durationOptions = [
    { label: '10 MINUTES', minutes: 10, desc: 'Quick morning icebreaker' },
    { label: '20 MINUTES', minutes: 20, desc: 'Short armchair feature' },
    { label: '30 MINUTES', minutes: 30, desc: 'Popular standard program (Recommended)' },
    { label: '45 MINUTES', minutes: 45, desc: 'Comprehensive full activity' },
    { label: '60 MINUTES', minutes: 60, desc: 'Grand afternoon special' },
  ];

  const themeOptions = [
    { label: 'TRIVIA', icon: '🧠', value: '1960s TV & Decades Trivia' },
    { label: 'MEMORIES', icon: '📷', value: 'Remember When? Nostalgia & First Cars' },
    { label: 'MUSIC', icon: '🎵', value: 'Classic Hit Songs & Finish the Title' },
    { label: 'MOVIES', icon: '🎬', value: 'Classic Hollywood & Famous Stars' },
    { label: 'TRAVEL', icon: '✈️', value: 'Virtual Tour: Rome & The Amalfi Coast' },
    { label: 'CREATE', icon: '🎨', value: 'AI Creates Our Group Story Live' },
    { label: 'GAMES', icon: '🎲', value: 'Brain Games & Riddles' },
    { label: 'HISTORY', icon: '🏛️', value: 'Historic Anniversaries & Inventions' },
    { label: 'SEASONAL', icon: '🌸', value: 'Spring Garden & Holiday Memories' },
    { label: 'SURPRISE US', icon: '✨', value: 'Surprise Mix: Fun, Trivia & Music' },
  ];

  const handleBuildSession = (duration: number, theme: string) => {
    let session: GroupSession;
    if (duration === 30 && theme.includes('1960s')) {
      session = readyToRunSessions[0];
    } else if (duration === 20 && theme.includes('Rome')) {
      session = readyToRunSessions[1];
    } else {
      session = generateCustomGroupSession(duration, theme);
    }
    setGeneratedSession(session);
    setStep(3);
  };

  const handleSaveFavorite = () => {
    storage.saveGroupSession(generatedSession);
    setIsSaved(true);
  };

  return (
    <div className="card-senior border-4 border-amber-400 shadow-warm-xl p-6 sm:p-10 space-y-8">
      {/* Wizard Header */}
      <div className="flex items-center justify-between border-b pb-4 border-amber-200">
        <div className="flex items-center gap-3">
          <span className="text-3xl sm:text-4xl">⚡</span>
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-950">
              Start a Group Activity in Seconds
            </h2>
            <p className="text-stone-600 text-sm sm:text-base">
              Ready-to-run programs designed for TV, projector, or large screen.
            </p>
          </div>
        </div>
        <div className="text-xs font-black uppercase tracking-wider text-amber-800 bg-amber-100 px-3 py-1.5 rounded-full">
          Step {step} of 3
        </div>
      </div>

      {/* Step 1: Choose Duration */}
      {step === 1 && (
        <div className="space-y-6 animate-in fade-in">
          <h3 className="text-2xl font-extrabold text-navy-950">
            “How much time do you have today?”
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {durationOptions.map((opt) => (
              <button
                key={opt.minutes}
                onClick={() => {
                  setSelectedDuration(opt.minutes);
                  setStep(2);
                }}
                className={`p-6 rounded-2xl border-3 text-left transition-all flex flex-col justify-between gap-3 ${
                  selectedDuration === opt.minutes
                    ? 'border-amber-500 bg-amber-50/80 shadow-md ring-2 ring-amber-300'
                    : 'border-stone-200 bg-white hover:border-amber-400 hover:bg-stone-50'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className="text-2xl font-black text-navy-950 font-sans">
                    {opt.label}
                  </span>
                  <Clock className="w-6 h-6 text-amber-600" />
                </div>
                <p className="text-xs sm:text-sm text-stone-600 font-medium">
                  {opt.desc}
                </p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 2: Choose Theme */}
      {step === 2 && (
        <div className="space-y-6 animate-in fade-in">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-extrabold text-navy-950">
              “What sounds good for this session?”
            </h3>
            <button
              onClick={() => setStep(1)}
              className="text-xs font-bold text-stone-600 hover:text-navy-950 flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Change Time ({selectedDuration} min)
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {themeOptions.map((theme, i) => (
              <button
                key={i}
                onClick={() => {
                  setSelectedTheme(theme.value);
                  handleBuildSession(selectedDuration, theme.value);
                }}
                className="p-4 rounded-2xl border-2 border-stone-200 bg-white hover:border-amber-500 hover:bg-amber-50 text-center transition-all flex flex-col items-center justify-center gap-2 group shadow-sm hover:scale-105"
              >
                <span className="text-3xl group-hover:scale-110 transition-transform">
                  {theme.icon}
                </span>
                <span className="text-sm font-extrabold text-navy-950 group-hover:text-amber-800">
                  {theme.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 3: Generated Structured Session Agenda */}
      {step === 3 && generatedSession && (
        <div className="space-y-6 animate-in zoom-in-95">
          <div className="bg-amber-50/90 border-2 border-amber-300 p-6 rounded-3xl space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-widest text-amber-800">
                  Ready-to-Run Activity Program
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-navy-950">
                  {generatedSession.title}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleSaveFavorite}
                  className={`btn-senior text-xs ${
                    isSaved ? 'bg-emerald-700 text-white' : 'bg-white border border-stone-300 text-stone-800'
                  }`}
                >
                  <BookmarkPlus className="w-4 h-4 text-amber-500" />
                  {isSaved ? 'Saved in Favorites' : 'Save as Favorite'}
                </button>
                <button
                  onClick={() => onPrintGuide(generatedSession)}
                  className="btn-senior bg-white border border-stone-300 text-stone-800 hover:bg-stone-100 text-xs"
                >
                  <Printer className="w-4 h-4" /> Print Activity Guide
                </button>
              </div>
            </div>

            {/* Steps Breakdown */}
            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-stone-600">
                Session Breakdown & Timing:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {generatedSession.steps.map((s, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-white border border-amber-200 text-sm shadow-sm space-y-1"
                  >
                    <div className="flex items-center justify-between font-extrabold text-navy-950">
                      <span>{s.title}</span>
                      <span className="text-amber-700 text-xs bg-amber-100 px-2 py-0.5 rounded-full">
                        {s.durationMinutes}m
                      </span>
                    </div>
                    <p className="text-xs text-stone-600 line-clamp-2">
                      {s.instructions}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Large START SESSION Button */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <button
              onClick={() => setStep(2)}
              className="btn-senior bg-stone-200 text-stone-800 hover:bg-stone-300"
            >
              <ArrowLeft className="w-5 h-5" /> Choose Different Theme
            </button>

            <button
              onClick={() => onStartSession(generatedSession)}
              className="btn-senior-lg bg-emerald-700 text-white hover:bg-emerald-800 text-xl font-extrabold px-12 shadow-warm-lg ring-4 ring-emerald-300"
            >
              <Play className="w-7 h-7 fill-white" />
              START SESSION NOW (LARGE SCREEN)
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
