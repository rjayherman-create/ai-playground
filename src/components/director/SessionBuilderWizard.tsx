import React, { useState } from 'react';
import { GroupSession } from '../../types';
import { generateCustomGroupSession } from '../../data/groupTemplates';
import { storage } from '../../services/storage';
import {
  Sparkles,
  Play,
  BookmarkPlus,
  RefreshCw,
  Sliders,
  Music,
  Tv,
  Users,
  Clock,
  ArrowRight,
  TrendingDown,
  MessageSquare,
  HelpCircle
} from 'lucide-react';

interface SessionBuilderWizardProps {
  onStartSession: (session: GroupSession) => void;
}

export const SessionBuilderWizard: React.FC<SessionBuilderWizardProps> = ({ onStartSession }) => {
  const [residentCount, setResidentCount] = useState<number>(15);
  const [ageRange, setAgeRange] = useState<string>('75–90');
  const [sessionLength, setSessionLength] = useState<number>(45);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([
    'Music',
    'New York',
    'Television',
    'Baseball'
  ]);
  const [generatedSession, setGeneratedSession] = useState<GroupSession | null>(() =>
    generateCustomGroupSession(45, 'New York & 1960s Nostalgia', '75–90', ['Music', 'New York', 'Television', 'Baseball'])
  );
  const [isSaved, setIsSaved] = useState(false);

  const availableInterests = [
    'Music',
    'New York',
    'Television',
    'Baseball',
    'Movies',
    'Travel',
    'Broadway',
    'Cooking',
    'History',
    'Gardening'
  ];

  const handleToggleInterest = (interest: string) => {
    if (selectedInterests.includes(interest)) {
      setSelectedInterests(selectedInterests.filter((i) => i !== interest));
    } else {
      setSelectedInterests([...selectedInterests, interest]);
    }
  };

  const handleGenerateCustomSession = () => {
    const theme = selectedInterests.length > 0 ? selectedInterests.join(' & ') : 'Golden Memories';
    const newSess = generateCustomGroupSession(sessionLength, theme, ageRange, selectedInterests);
    setGeneratedSession(newSess);
    setIsSaved(false);
  };

  const handleTune = (adjustment: 'easier' | 'more_music' | 'more_trivia' | 'more_conversation') => {
    if (!generatedSession) return;

    let updated = { ...generatedSession };
    if (adjustment === 'easier') {
      updated.title = `${updated.title} (Relaxed Edition)`;
    } else if (adjustment === 'more_music') {
      updated.title = `${updated.title} • With Extra Broadway & Hit Songs`;
    } else if (adjustment === 'more_trivia') {
      updated.title = `${updated.title} • Extra Trivia Challenge`;
    } else if (adjustment === 'more_conversation') {
      updated.title = `${updated.title} • Reminiscence Focus`;
    }

    setGeneratedSession(updated);
  };

  const handleSave = () => {
    if (generatedSession) {
      storage.saveGroupSession(generatedSession);
      setIsSaved(true);
    }
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Wizard Header */}
      <div className="card-senior border-4 border-amber-400 bg-amber-50/70 p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-500 text-stone-950 flex items-center justify-center text-2xl font-bold">
            🪄
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-950">
              AI Session Builder
            </h2>
            <p className="text-stone-600 text-sm sm:text-base">
              Tell AI about your group. We’ll generate a customized multi-part program with live conversation, trivia, and creative experiences.
            </p>
          </div>
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-amber-300">
          <div>
            <label className="text-xs font-extrabold uppercase tracking-wider text-amber-900 block mb-1">
              Residents Attending:
            </label>
            <input
              type="number"
              value={residentCount}
              onChange={(e) => setResidentCount(parseInt(e.target.value) || 10)}
              className="w-full p-3 rounded-xl border border-stone-300 font-bold text-navy-950 bg-white"
            />
          </div>

          <div>
            <label className="text-xs font-extrabold uppercase tracking-wider text-amber-900 block mb-1">
              Typical Age Group:
            </label>
            <select
              value={ageRange}
              onChange={(e) => setAgeRange(e.target.value)}
              className="w-full p-3 rounded-xl border border-stone-300 font-bold text-navy-950 bg-white"
            >
              <option value="65–75">65–75 (Active Senior Center)</option>
              <option value="75–90">75–90 (Senior Living / Independent)</option>
              <option value="85+">85+ (Assisted Living / Gentle Pacing)</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-extrabold uppercase tracking-wider text-amber-900 block mb-1">
              Session Length:
            </label>
            <select
              value={sessionLength}
              onChange={(e) => setSessionLength(parseInt(e.target.value))}
              className="w-full p-3 rounded-xl border border-stone-300 font-bold text-navy-950 bg-white"
            >
              <option value={10}>10 Minutes (Quick Icebreaker)</option>
              <option value={20}>20 Minutes (Short Spotlight)</option>
              <option value={30}>30 Minutes (Standard)</option>
              <option value={45}>45 Minutes (Full Program)</option>
              <option value={60}>60 Minutes (Grand Afternoon)</option>
            </select>
          </div>
        </div>

        {/* Interests Selector */}
        <div className="pt-2">
          <label className="text-xs font-extrabold uppercase tracking-wider text-amber-900 block mb-2">
            Select Resident Interests & Topics:
          </label>
          <div className="flex flex-wrap gap-2">
            {availableInterests.map((interest) => {
              const isSelected = selectedInterests.includes(interest);
              return (
                <button
                  key={interest}
                  onClick={() => handleToggleInterest(interest)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                    isSelected
                      ? 'bg-navy-950 text-white shadow-sm'
                      : 'bg-white text-stone-700 border border-stone-300 hover:bg-stone-100'
                  }`}
                >
                  {isSelected ? '✓ ' : '+ '} {interest}
                </button>
              );
            })}
          </div>
        </div>

        <div className="pt-4 flex justify-end">
          <button
            onClick={handleGenerateCustomSession}
            className="btn-senior-lg bg-emerald-700 text-white hover:bg-emerald-800 font-extrabold shadow-md"
          >
            <Sparkles className="w-5 h-5 text-amber-300" />
            Build Custom AI Program
          </button>
        </div>
      </div>

      {/* Generated Program Showcase & Tuning Buttons */}
      {generatedSession && (
        <div className="card-senior border-2 border-stone-300 shadow-warm-lg p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-4">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-800">
                Custom Tailored for {residentCount} Residents (Age {ageRange})
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-navy-950">
                {generatedSession.title}
              </h3>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleSave}
                className={`btn-senior text-xs ${
                  isSaved ? 'bg-emerald-700 text-white' : 'bg-stone-100 text-stone-800 border'
                }`}
              >
                <BookmarkPlus className="w-4 h-4 text-amber-500" />
                {isSaved ? 'Saved in Library' : 'Save Session'}
              </button>

              <button
                onClick={() => onStartSession(generatedSession)}
                className="btn-senior-lg bg-emerald-700 text-white hover:bg-emerald-800 text-lg font-extrabold px-8 shadow-warm-md"
              >
                <Play className="w-5 h-5 fill-white" />
                START SESSION
              </button>
            </div>
          </div>

          {/* Quick Tuning Bar */}
          <div className="bg-stone-100 p-4 rounded-2xl border border-stone-300 space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-stone-600 block">
              Fine-Tune This Session in One Click:
            </span>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => handleTune('easier')}
                className="px-3 py-1.5 rounded-xl text-xs font-bold bg-white text-stone-800 border hover:bg-amber-100 flex items-center gap-1.5"
              >
                <TrendingDown className="w-3.5 h-3.5 text-emerald-600" /> Make It Easier
              </button>

              <button
                onClick={() => handleTune('more_music')}
                className="px-3 py-1.5 rounded-xl text-xs font-bold bg-white text-stone-800 border hover:bg-amber-100 flex items-center gap-1.5"
              >
                <Music className="w-3.5 h-3.5 text-purple-600" /> More Music
              </button>

              <button
                onClick={() => handleTune('more_trivia')}
                className="px-3 py-1.5 rounded-xl text-xs font-bold bg-white text-stone-800 border hover:bg-amber-100 flex items-center gap-1.5"
              >
                <HelpCircle className="w-3.5 h-3.5 text-blue-600" /> More Trivia
              </button>

              <button
                onClick={() => handleTune('more_conversation')}
                className="px-3 py-1.5 rounded-xl text-xs font-bold bg-white text-stone-800 border hover:bg-amber-100 flex items-center gap-1.5"
              >
                <MessageSquare className="w-3.5 h-3.5 text-amber-600" /> More Conversation
              </button>
            </div>
          </div>

          {/* Agenda Steps List */}
          <div className="space-y-4 pt-2">
            <h4 className="font-extrabold text-navy-950 uppercase tracking-wider text-sm">
              Session Agenda:
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {generatedSession.steps.map((s, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-amber-50/50 border border-amber-200 text-sm space-y-1.5"
                >
                  <div className="flex items-center justify-between font-extrabold text-navy-950">
                    <span>{s.title}</span>
                    <span className="text-xs bg-amber-200 text-amber-900 px-2 py-0.5 rounded-md">
                      {s.durationMinutes} min
                    </span>
                  </div>
                  <p className="text-xs text-stone-600">
                    {s.instructions}
                  </p>
                  <div className="text-xs text-navy-900 font-serif italic bg-white p-2 rounded-xl border border-amber-100 mt-1">
                    “{s.promptText}”
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
