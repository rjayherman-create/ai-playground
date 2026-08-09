import React, { useState } from 'react';
import { activitiesData, getCategoryIcon } from '../data/activities';
import { useAccessibility } from '../context/AccessibilityContext';
import { Sparkles, Mic, RefreshCw, ArrowRight, ShieldCheck, Heart, Users } from 'lucide-react';

interface IndividualPageProps {
  onSelectActivitySlug: (slug: string) => void;
  onOpenVoiceModal: () => void;
  userName?: string;
}

export const IndividualPage: React.FC<IndividualPageProps> = ({
  onSelectActivitySlug,
  onOpenVoiceModal,
  userName = 'RJ'
}) => {
  const { speakText } = useAccessibility();

  const dailyFunIdeas = [
    { title: 'Tell AI about your first car.', desc: 'What color was it and who rode with you?', slug: 'remember-when' },
    { title: 'Create your dream vacation.', desc: 'Armchair tour to Rome, Paris, or Hawaii.', slug: 'virtual-travel' },
    { title: 'Play five 1960s TV questions.', desc: 'Bewitched, Andy Griffith & Ed Sullivan trivia.', slug: '1960s-trivia' },
    { title: 'Tell us about a favorite childhood meal.', desc: 'Preserve your family recipe into Our Family Cookbook.', slug: 'family-recipe-keeper' },
    { title: 'Create something funny for a grandchild.', desc: 'A dinosaur bedtime story with baby animals.', slug: 'story-for-grandchild' },
    { title: 'Ask something you have always wondered about.', desc: 'Learn the history of the Dodgers or how bread rises.', slug: 'ask-ai-anything' }
  ];

  const [dailyIndex, setDailyIndex] = useState(0);
  const currentDailyIdea = dailyFunIdeas[dailyIndex];

  const categories = [
    { key: 'create', label: 'CREATE', icon: '🎨', desc: 'Pictures, cards & stories', slug: 'create-a-picture' },
    { key: 'memories', label: 'REMEMBER', icon: '📷', desc: 'First cars & childhood life', slug: 'remember-when' },
    { key: 'trivia', label: 'PLAY', icon: '🧠', desc: '1950s-1980s trivia & games', slug: '1960s-trivia' },
    { key: 'explore', label: 'EXPLORE', icon: '✈️', desc: 'Rome, Paris & Jerusalem tours', slug: 'virtual-travel' },
    { key: 'learning', label: 'LEARN', icon: '📚', desc: 'Ask any question simply', slug: 'ask-ai-anything' },
    { key: 'family', label: 'FAMILY', icon: '👨‍👩‍👧', desc: 'Grandchildren stories & trivia', slug: 'story-for-grandchild' },
    { key: 'food', label: 'FOOD & RECIPES', icon: '🍲', desc: 'Our Family Cookbook', slug: 'family-recipe-keeper' },
    { key: 'hobbies', label: 'HOBBIES', icon: '🌱', desc: 'Gardening & houseplant helper', slug: 'gardening-helper' },
    { key: 'safety', label: 'STAY SAFE', icon: '🛡️', desc: 'Scam detective & security rules', slug: 'scam-detective' }
  ];

  const handleAnotherOne = () => {
    setDailyIndex((prev) => (prev + 1) % dailyFunIdeas.length);
  };

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 space-y-12 select-none">
      {/* 1. Personalized Greeting */}
      <section className="text-center space-y-3 pt-2">
        <h1 className="text-3xl sm:text-5xl font-black text-navy-950">
          Good afternoon, {userName}.
        </h1>
        <p className="text-xl sm:text-2xl font-serif italic text-stone-700 font-medium">
          What sounds fun today?
        </p>

        {/* Large Prominent JUST TALK TO ME button */}
        <div className="pt-4">
          <button
            onClick={onOpenVoiceModal}
            className="btn-senior-lg bg-gradient-to-r from-emerald-600 to-emerald-700 text-white hover:from-emerald-700 hover:to-emerald-800 text-2xl font-black px-12 py-6 rounded-3xl shadow-warm-lg ring-8 ring-emerald-200/60 mx-auto"
            title="Click to speak your thoughts naturally"
          >
            <span className="text-3xl">🎤</span>
            <span>JUST TALK TO ME</span>
          </button>
          <p className="text-xs text-stone-500 font-semibold mt-2">
            Speak naturally in your normal voice • Typing is always available
          </p>
        </div>
      </section>

      {/* 2. SOMETHING FUN FOR TODAY (Daily Fun Picker) */}
      <section className="card-senior border-4 border-amber-400 bg-amber-50/70 p-6 sm:p-8 space-y-4 shadow-warm-md">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">✨</span>
            <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-amber-900">
              SOMETHING FUN FOR TODAY
            </span>
          </div>
          <button
            onClick={handleAnotherOne}
            className="btn-senior bg-white border border-amber-300 text-stone-900 hover:bg-amber-100 text-xs sm:text-sm font-bold"
          >
            <RefreshCw className="w-4 h-4 text-amber-600" />
            ANOTHER ONE
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <div className="space-y-1 max-w-2xl">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-navy-950 font-serif">
              “{currentDailyIdea.title}”
            </h3>
            <p className="text-stone-600 text-sm sm:text-base">
              {currentDailyIdea.desc}
            </p>
          </div>

          <button
            onClick={() => onSelectActivitySlug(currentDailyIdea.slug)}
            className="btn-senior-lg bg-emerald-700 text-white hover:bg-emerald-800 text-lg font-black px-8 shadow-md"
          >
            Let's Try It <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* 3. Category Grid */}
      <section className="space-y-6">
        <h2 className="text-2xl sm:text-3xl font-black text-navy-950">
          Choose a Category
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.key}
              onClick={() => onSelectActivitySlug(cat.slug)}
              className="card-senior-interactive flex items-start gap-4 p-6 group"
            >
              <div className="text-4xl p-3 bg-amber-100/70 rounded-2xl shrink-0 group-hover:scale-110 transition-transform">
                {cat.icon}
              </div>
              <div className="space-y-1">
                <h3 className="text-xl font-extrabold text-navy-950 group-hover:text-amber-700 transition-colors">
                  {cat.label}
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 font-medium">
                  {cat.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
