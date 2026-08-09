import React, { useState } from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { Sparkles, Dices, Play, RefreshCw, Trophy, Heart, ArrowRight } from 'lucide-react';

interface SurpriseItem {
  id: string;
  title: string;
  category: string;
  icon: string;
  badge: string;
  tagline: string;
  teaser: string;
  slug?: string;
  customAction?: () => void;
}

export const MagicSurpriseSpinner: React.FC<{
  onSelectActivity: (slug: string) => void;
  onOpenGazette: () => void;
  onOpenExercise: () => void;
  onOpenAura: () => void;
}> = ({ onSelectActivity, onOpenGazette, onOpenExercise, onOpenAura }) => {
  const { speakText } = useAccessibility();

  const surprises: SurpriseItem[] = [
    {
      id: 's-1',
      title: 'Finish the Legendary 1960s Song Title',
      category: 'Music Memories',
      icon: '🎵',
      badge: 'SONG CHALLENGE',
      tagline: '“Stop! In the name of...”',
      teaser: 'Test your musical memory on The Beatles, Motown & Elvis Presley hits!',
      slug: '1960s-trivia'
    },
    {
      id: 's-2',
      title: 'AI Paints a Retired Superhero on Vacation',
      category: 'AI Art Magic',
      icon: '🎨',
      badge: 'CREATIVE MAGIC',
      tagline: '“Superheroes wearing sunglasses in Florida”',
      teaser: 'Call out funny details and watch AI paint a one-of-a-kind masterpiece live!',
      slug: 'create-a-picture'
    },
    {
      id: 's-3',
      title: 'Virtual Gelato Tasting on the Roman Piazza',
      category: 'Virtual Travel',
      icon: '✈️',
      badge: 'ARMCHAIR TRIP',
      tagline: '“Pistachio or Dark Chocolate?”',
      teaser: 'Tour Rome and the Colosseum with your friendly AI travel companion.',
      slug: 'virtual-travel'
    },
    {
      id: 's-4',
      title: 'The Great 1957 Drive-In Diner Memory',
      category: 'Reminiscence',
      icon: '🍔',
      badge: 'GOLDEN NOSTALGIA',
      tagline: '“15-Cent Milkshakes & Turquoise Chevys”',
      teaser: 'Share what you remember about your first car and Saturday night hangouts.',
      slug: 'remember-when'
    },
    {
      id: 's-5',
      title: 'Morning Motown Rhythm & Toe-Tap Groove',
      category: 'Chair Movement',
      icon: '🧘',
      badge: 'FEEL-GOOD MOVEMENT',
      tagline: '“Steer that vintage convertible!”',
      teaser: 'A 5-minute seated rhythm session to get your smile and energy beaming.',
      slug: 'exercise'
    }
  ];

  const [isSpinning, setIsSpinning] = useState(false);
  const [selectedSurprise, setSelectedSurprise] = useState<SurpriseItem>(surprises[0]);
  const [spinCount, setSpinCount] = useState(0);

  const handleSpinMagicWheel = () => {
    setIsSpinning(true);
    let counter = 0;
    const interval = setInterval(() => {
      const randomIdx = Math.floor(Math.random() * surprises.length);
      setSelectedSurprise(surprises[randomIdx]);
      counter++;
      if (counter > 12) {
        clearInterval(interval);
        setIsSpinning(false);
        setSpinCount((prev) => prev + 1);
        const finalItem = surprises[Math.floor(Math.random() * surprises.length)];
        setSelectedSurprise(finalItem);
        speakText(`Surprise landed on: ${finalItem.title}! ${finalItem.tagline}`);
      }
    }, 90);
  };

  const handleLaunchSurprise = () => {
    if (selectedSurprise.slug === 'exercise') {
      onOpenExercise();
    } else if (selectedSurprise.slug) {
      onSelectActivity(selectedSurprise.slug);
    }
  };

  return (
    <div className="card-senior border-4 border-amber-400 bg-gradient-to-r from-amber-500/20 via-white to-rose-500/20 p-6 sm:p-10 space-y-6 shadow-warm-xl relative overflow-hidden select-none">
      {/* Decorative Sparkle Highlights */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-amber-300 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-500 to-rose-500 text-stone-950 flex items-center justify-center text-3xl font-bold shadow-md animate-bounce">
            🎲
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase font-extrabold text-amber-900 bg-amber-100 px-3 py-0.5 rounded-full border border-amber-300">
                ✨ Instant Excitement Generator
              </span>
              <span className="text-xs font-bold text-stone-500">
                {spinCount > 0 ? `Spun ${spinCount} times today!` : 'Try your luck!'}
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-navy-950 mt-0.5">
              Spin the Magic Wheel for Instant Fun!
            </h2>
          </div>
        </div>

        {/* Big Spin Button */}
        <button
          onClick={handleSpinMagicWheel}
          disabled={isSpinning}
          className="btn-senior-lg bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-600 hover:to-rose-600 text-stone-950 font-black text-lg sm:text-xl px-8 shadow-warm-lg ring-4 ring-amber-200 flex items-center gap-2"
        >
          <Dices className={`w-6 h-6 ${isSpinning ? 'animate-spin' : ''}`} />
          <span>{isSpinning ? 'Spinning Magic...' : '🎲 SPIN THE WHEEL!'}</span>
        </button>
      </div>

      {/* The Resulting Surprise Showcase Card */}
      <div
        className={`bg-white p-6 sm:p-8 rounded-3xl border-3 border-amber-400 shadow-md flex flex-col md:flex-row items-center justify-between gap-6 transition-all duration-300 ${
          isSpinning ? 'scale-95 blur-[1px]' : 'scale-100'
        }`}
      >
        <div className="flex items-center gap-5">
          <span className="text-6xl sm:text-7xl p-4 bg-amber-50 rounded-3xl border border-amber-200 shadow-inner">
            {selectedSurprise.icon}
          </span>
          <div className="space-y-1.5">
            <span className="text-xs font-black uppercase tracking-wider text-amber-900 bg-amber-100 px-3 py-0.5 rounded-full border border-amber-300">
              {selectedSurprise.badge}
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-navy-950 font-serif">
              {selectedSurprise.title}
            </h3>
            <p className="text-base sm:text-lg font-serif italic text-amber-800 font-bold">
              {selectedSurprise.tagline}
            </p>
            <p className="text-xs sm:text-sm text-stone-600 max-w-xl">
              {selectedSurprise.teaser}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2 w-full md:w-auto">
          <button
            onClick={handleLaunchSurprise}
            className="btn-senior-lg bg-emerald-700 hover:bg-emerald-800 text-white font-black text-base sm:text-lg px-8 shadow-warm-md flex items-center justify-center gap-2"
          >
            <Play className="w-5 h-5 fill-white" /> Let's Play This Now!
          </button>
          <button
            onClick={handleSpinMagicWheel}
            className="btn-senior bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-bold text-center"
          >
            Spin Again for Another One
          </button>
        </div>
      </div>
    </div>
  );
};
