import React, { useState, useEffect } from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';
import {
  Sparkles,
  Flame,
  Calendar,
  CheckCircle2,
  HelpCircle,
  Vote,
  Trophy,
  Volume2,
  RefreshCw,
  Sun,
  BookOpen,
  Heart,
  Smile,
  ArrowRight
} from 'lucide-react';

interface DailySparkProps {
  onSelectActivity: (slug: string) => void;
  onOpenGazette: () => void;
  onOpenExercise: () => void;
  onOpenAura: () => void;
}

export const DailySparkHub: React.FC<DailySparkProps> = ({
  onSelectActivity,
  onOpenGazette,
  onOpenExercise,
  onOpenAura
}) => {
  const { speakText } = useAccessibility();

  // Streak Counter from localStorage
  const [streakDays, setStreakDays] = useState<number>(() => {
    const saved = localStorage.getItem('ai_playground_daily_streak');
    return saved ? parseInt(saved, 10) : 5;
  });

  // Daily checklist state
  const [checklist, setChecklist] = useState({
    news: true,
    riddle: false,
    stretch: false,
    poll: false
  });

  // Today's Riddle
  const [showRiddleAnswer, setShowRiddleAnswer] = useState(false);
  const [pollVoted, setPollVoted] = useState<string | null>(null);

  const todayDateStr = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  // Today in History
  const todayInHistory = {
    year: '1959',
    event: 'The Explorer 6 satellite beamed back the very first television photograph of Earth from outer space, showing sunlit cloud layers over the Pacific Ocean.',
    birthday: 'Lucille Ball (Born on this week in 1911 — beloved star of I Love Lucy)',
    quote: '“I would rather regret the things I have done than regret the things I haven\'t done.” — Lucille Ball'
  };

  // Daily Riddle
  const dailyRiddle = {
    question: 'I have keys, but no locks. I have space, but no room. You can enter, but you cannot go outside. What am I?',
    answer: 'A Piano (or a Computer Keyboard) 🎹',
    funFact: 'Did you know? The grand piano has 88 keys — 52 white and 36 black.'
  };

  // Community Question of the Day Poll
  const dailyPoll = {
    question: 'Which legendary 1960s television comedy made you laugh the most?',
    options: [
      { id: 'lucy', label: 'I Love Lucy (Grape Stomping & Candy Factory)', votes: 42 },
      { id: 'bewitched', label: 'Bewitched (Samantha twitching her nose)', votes: 31 },
      { id: 'andy', label: 'The Andy Griffith Show (Mayberry & Barney Fife)', votes: 27 }
    ]
  };

  const handleVote = (optionId: string) => {
    setPollVoted(optionId);
    setChecklist((prev) => ({ ...prev, poll: true }));
    speakText('Thank you for voting in today’s national community poll!');
  };

  const handleToggleCheck = (key: keyof typeof checklist) => {
    const updated = { ...checklist, [key]: !checklist[key] };
    setChecklist(updated);
    if (Object.values(updated).every(Boolean)) {
      setStreakDays((prev) => {
        const next = prev + 1;
        localStorage.setItem('ai_playground_daily_streak', next.toString());
        return next;
      });
      speakText('Congratulations! You completed all 4 Daily Spark activities for today! Your streak is on fire!');
    }
  };

  const completedCount = Object.values(checklist).filter(Boolean).length;

  return (
    <div className="card-senior border-4 border-amber-400 bg-gradient-to-br from-amber-500/10 via-white to-amber-500/5 p-6 sm:p-10 space-y-8 shadow-warm-xl select-none">
      {/* Top Banner with Streak & Date */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-amber-200 pb-4">
        <div className="flex items-center gap-3.5">
          <div className="w-14 h-14 rounded-2xl bg-amber-500 text-stone-950 flex items-center justify-center text-3xl font-bold shadow-md">
            ✨
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase font-extrabold text-amber-800 bg-amber-100 px-3 py-0.5 rounded-full border border-amber-300">
                Daily Spark & Morning Ritual
              </span>
              <span className="text-xs font-bold text-stone-600">
                {todayDateStr}
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-navy-950 mt-1">
              Your Daily 4 Morning Habits
            </h2>
          </div>
        </div>

        {/* Streak Counter */}
        <div className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 text-stone-950 px-5 py-2.5 rounded-2xl font-black shadow-warm-md border-2 border-amber-300">
          <Flame className="w-6 h-6 text-stone-950 animate-bounce" />
          <div>
            <div className="text-[10px] uppercase font-extrabold tracking-wider">Morning Streak</div>
            <div className="text-xl font-black leading-none">{streakDays} Days in a Row!</div>
          </div>
        </div>
      </div>

      {/* "My Daily 4" Checklist Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-black text-navy-950 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            Today's Progress: {completedCount} of 4 Completed
          </h3>
          <div className="w-44 bg-stone-200 h-3 rounded-full overflow-hidden">
            <div
              className="bg-emerald-600 h-full transition-all duration-500"
              style={{ width: `${(completedCount / 4) * 100}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Daily 1: Gazette */}
          <div
            onClick={onOpenGazette}
            className={`p-5 rounded-3xl border-3 cursor-pointer transition-all flex flex-col justify-between gap-3 shadow-sm hover:scale-105 ${
              checklist.news ? 'bg-emerald-50 border-emerald-500' : 'bg-white border-stone-200 hover:border-amber-400'
            }`}
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-3xl">📰</span>
                <span className="text-[10px] font-black uppercase text-emerald-900 bg-emerald-100 px-2 py-0.5 rounded-full">
                  {checklist.news ? '✓ Done' : 'Step 1'}
                </span>
              </div>
              <h4 className="font-extrabold text-navy-950 text-base">Morning Gazette</h4>
              <p className="text-xs text-stone-600">Headlines, local weather forecast, and sports legends.</p>
            </div>
            <button className="text-xs font-bold text-emerald-800 pt-1 text-left">
              Read Morning Paper →
            </button>
          </div>

          {/* Daily 2: Riddle */}
          <div
            onClick={() => {
              setShowRiddleAnswer(!showRiddleAnswer);
              setChecklist((prev) => ({ ...prev, riddle: true }));
            }}
            className={`p-5 rounded-3xl border-3 cursor-pointer transition-all flex flex-col justify-between gap-3 shadow-sm hover:scale-105 ${
              checklist.riddle ? 'bg-emerald-50 border-emerald-500' : 'bg-white border-stone-200 hover:border-amber-400'
            }`}
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-3xl">🧠</span>
                <span className="text-[10px] font-black uppercase text-emerald-900 bg-emerald-100 px-2 py-0.5 rounded-full">
                  {checklist.riddle ? '✓ Solved' : 'Step 2'}
                </span>
              </div>
              <h4 className="font-extrabold text-navy-950 text-base">Daily Brain Riddle</h4>
              <p className="text-xs text-stone-600">A pleasant 30-second riddle to awaken your mind.</p>
            </div>
            <button className="text-xs font-bold text-amber-900 pt-1 text-left">
              {showRiddleAnswer ? 'Hide Answer' : 'Solve Riddle →'}
            </button>
          </div>

          {/* Daily 3: Movement */}
          <div
            onClick={onOpenExercise}
            className={`p-5 rounded-3xl border-3 cursor-pointer transition-all flex flex-col justify-between gap-3 shadow-sm hover:scale-105 ${
              checklist.stretch ? 'bg-emerald-50 border-emerald-500' : 'bg-white border-stone-200 hover:border-amber-400'
            }`}
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-3xl">🧘</span>
                <span className="text-[10px] font-black uppercase text-emerald-900 bg-emerald-100 px-2 py-0.5 rounded-full">
                  {checklist.stretch ? '✓ Stretched' : 'Step 3'}
                </span>
              </div>
              <h4 className="font-extrabold text-navy-950 text-base">5-Min Seated Stretch</h4>
              <p className="text-xs text-stone-600">Chair yoga & Motown rhythm tap to boost circulation.</p>
            </div>
            <button className="text-xs font-bold text-emerald-800 pt-1 text-left">
              Start Movement →
            </button>
          </div>

          {/* Daily 4: Living Frame */}
          <div
            onClick={onOpenAura}
            className={`p-5 rounded-3xl border-3 cursor-pointer transition-all flex flex-col justify-between gap-3 shadow-sm hover:scale-105 ${
              checklist.poll ? 'bg-emerald-50 border-emerald-500' : 'bg-white border-stone-200 hover:border-amber-400'
            }`}
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-3xl">🖼️</span>
                <span className="text-[10px] font-black uppercase text-emerald-900 bg-emerald-100 px-2 py-0.5 rounded-full">
                  {checklist.poll ? '✓ Checked' : 'Step 4'}
                </span>
              </div>
              <h4 className="font-extrabold text-navy-950 text-base">Family Living Frame</h4>
              <p className="text-xs text-stone-600">See new photos and voice notes from your family.</p>
            </div>
            <button className="text-xs font-bold text-amber-900 pt-1 text-left">
              View Family Stream →
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Middle Row: Today in History & Daily Riddle Stage */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
        {/* Today in History */}
        <div className="bg-[#FAF6EE] p-6 rounded-3xl border-2 border-amber-300 space-y-3 shadow-sm">
          <div className="flex items-center justify-between border-b border-amber-200 pb-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-amber-900 flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-amber-700" /> Today in History ({todayInHistory.year})
            </span>
            <button
              onClick={() => speakText(todayInHistory.event)}
              className="text-xs font-bold text-emerald-800 hover:underline flex items-center gap-1"
            >
              <Volume2 className="w-3.5 h-3.5" /> Listen
            </button>
          </div>

          <p className="font-serif text-sm sm:text-base text-navy-950 leading-relaxed font-semibold">
            “{todayInHistory.event}”
          </p>

          <div className="bg-white/80 p-3 rounded-2xl border border-amber-200 text-xs text-stone-700 space-y-1">
            <span className="font-bold text-amber-900 block">🌟 Born on This Week:</span>
            <span>{todayInHistory.birthday}</span>
          </div>
        </div>

        {/* Daily Riddle Box */}
        <div className="bg-white p-6 rounded-3xl border-2 border-stone-200 space-y-3 shadow-sm">
          <div className="flex items-center justify-between border-b pb-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-stone-600 flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4 text-amber-600" /> Daily Brain Riddle
            </span>
            <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
              30-Second Teaser
            </span>
          </div>

          <p className="font-serif italic text-base sm:text-lg text-navy-950 font-bold leading-snug">
            “{dailyRiddle.question}”
          </p>

          {showRiddleAnswer ? (
            <div className="bg-emerald-50 p-3.5 rounded-2xl border border-emerald-300 text-xs sm:text-sm text-emerald-950 space-y-1 animate-in zoom-in-95">
              <span className="font-black text-emerald-900 block">Answer: {dailyRiddle.answer}</span>
              <p className="text-xs text-emerald-800">{dailyRiddle.funFact}</p>
            </div>
          ) : (
            <button
              onClick={() => {
                setShowRiddleAnswer(true);
                handleToggleCheck('riddle');
              }}
              className="btn-senior bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-black w-full"
            >
              Reveal Answer & Fun Fact
            </button>
          )}
        </div>
      </div>

      {/* Daily Community Poll */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border-2 border-stone-300 space-y-4 shadow-sm">
        <div className="flex items-center gap-2">
          <Vote className="w-5 h-5 text-amber-600" />
          <h3 className="font-extrabold text-navy-950 text-base sm:text-lg">
            National Senior Community Question of the Day
          </h3>
        </div>

        <p className="text-sm sm:text-base font-serif italic text-stone-800 font-bold">
          “{dailyPoll.question}”
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {dailyPoll.options.map((opt) => {
            const isSelected = pollVoted === opt.id;
            return (
              <button
                key={opt.id}
                onClick={() => handleVote(opt.id)}
                className={`p-4 rounded-2xl border-2 text-xs sm:text-sm font-bold text-left transition-all flex flex-col justify-between gap-2 ${
                  isSelected
                    ? 'bg-amber-100 border-amber-500 text-navy-950 ring-2 ring-amber-300'
                    : 'bg-stone-50 border-stone-200 text-stone-800 hover:bg-stone-100'
                }`}
              >
                <span>{opt.label}</span>
                {pollVoted && (
                  <span className="text-[11px] font-black text-amber-900 pt-1 border-t border-stone-200 block">
                    {opt.votes}% of community votes
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
