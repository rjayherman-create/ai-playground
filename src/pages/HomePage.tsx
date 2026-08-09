import React, { useState, useMemo } from 'react';
import { Sparkles, Users, Heart, Play, ShieldCheck, Video, ArrowRight, CheckCircle2, Tv, Clock, Printer, Flame, Eye, Dices, Moon, Mic, Calendar } from 'lucide-react';
import { activitiesData } from '../data/activities';
import { DailySparkHub } from '../components/daily/DailySparkHub';
import { VisualWonderStream } from '../components/daily/VisualWonderStream';
import { MagicSurpriseSpinner } from '../components/activities/MagicSurpriseSpinner';
import { DecadeSelectorBar } from '../components/common/DecadeSelectorBar';
import { useTvRemoteNavigation, TvNavigableItem } from '../hooks/useTvRemoteNavigation';
import { useAccessibility } from '../context/AccessibilityContext';

interface HomePageProps {
  onNavigate: (view: string) => void;
  onSelectActivitySlug: (slug: string) => void;
}

interface ShowcaseCategoryItem {
  title: string;
  desc: string;
  icon: string;
  customView?: string;
  slug?: string;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onSelectActivitySlug }) => {
  const { settings } = useAccessibility();

  const showcaseCategories: ShowcaseCategoryItem[] = [
    { title: '🪵 Sundowning Calming Lounge', desc: 'Crackling fireplace, purring kitten & rhythmic breathing for dementia and evening calm', icon: '🪵', customView: 'calming' },
    { title: '🎙️ "My Life Wisdom" Podcast', desc: '1-click audio podcast of Grandpa’s life advice and stories emailed to family', icon: '🎙️', customView: 'wisdom-podcast' },
    { title: '📅 Monthly Calendar Poster', desc: '1-click printable 11x17 & 8.5x11 community wall posters for Activity Directors', icon: '📅', customView: 'calendar-poster' },
    { title: '🖨️ Printable Puzzles & Press', desc: 'Large-print word searches, Hollywood crosswords, quizzes & coloring sheets (PDF)', icon: '🖨️', customView: 'printables' },
    { title: '🎟️ Golden Community Bingo Hall', desc: 'Voice caller, tactile red dauber cards & 1-click SHOUT BINGO win checking', icon: '🎟️', customView: 'bingo' },
    { title: '♟️ Chess, Checkers & Board Games', desc: '100% Public domain tabletop classics: Checkers with king crowns & Chess with undo', icon: '♟️', customView: 'games' },
    { title: '🎤 Golden Standards Karaoke', desc: '100% Royalty-Free sing-alongs: Take Me Out to the Ball Game & Sweetheart', icon: '🎤', customView: 'karaoke' },
    { title: '🎵 Spotify & Pandora Music Hub', desc: '1-click access to Frank Sinatra radio, Motown, Glenn Miller swing & sleep music', icon: '🎵', customView: 'music-services' },
    { title: '📺 Netflix & Fubo TV Hub', desc: '1-click launch for Netflix, Fubo live sports, PBS Passport & YouTube', icon: '📺', customView: 'streaming' },
    { title: '🎬 Classic TV Theater', desc: 'The Beverly Hillbillies, What’s My Line?, Yellowstone & Charade with Audrey Hepburn', icon: '🎬', customView: 'tv-theater' },
    { title: '📻 Vintage Golden Jukebox', desc: 'Motown soul, Frank Sinatra, Glenn Miller swing & lyric memory games', icon: '📻', customView: 'jukebox' },
    { title: '📰 The Daily Gazette', desc: 'Positive top headlines, local weather forecasts & sports legends', icon: '📰', customView: 'gazette' },
    { title: '🧘 Chair Movement & Seated Yoga', desc: 'Gentle stretching, Motown rhythm taps & arthritis joint ease', icon: '🧘', customView: 'exercise' },
    { title: '📖 Books & TV Club', desc: 'Discuss what you are reading & watching with friendly questions', icon: '📚', customView: 'media-club' },
    { title: '🖼️ Heirloom Living Frame™', desc: 'Continuous ambient family photo stream from children and grandchildren with voice notes', icon: '🖼️', customView: 'aura-slideshow' },
    { title: '🎨 Heirloom Scrapbook Studio', desc: 'Design keepsake albums with pressed flowers, stickers & printable PDF export', icon: '🎨', customView: 'scrapbook' },
  ];

  // TV Remote Navigation Map
  const tvItems: TvNavigableItem[] = useMemo(() => {
    return showcaseCategories.map((card, idx) => ({
      id: `tv-card-${idx}`,
      onSelect: () => {
        if (card.customView) {
          onNavigate(card.customView);
        } else if (card.slug) {
          onSelectActivitySlug(card.slug);
        }
      }
    }));
  }, [showcaseCategories, onNavigate, onSelectActivitySlug]);

  const { focusedIndex } = useTvRemoteNavigation(tvItems, {
    columns: 3,
    enabled: true,
  });

  return (
    <div className="space-y-8 sm:space-y-14 md:space-y-20 py-4 sm:py-8 px-3 sm:px-6 max-w-7xl mx-auto overflow-hidden">
      {/* 1. Hero Section */}
      <section className="text-center space-y-4 sm:space-y-6 max-w-4xl mx-auto pt-2 sm:pt-6">
        <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 py-1 rounded-full bg-amber-100 border border-amber-300 text-stone-900 font-extrabold text-[11px] sm:text-sm shadow-sm">
          <span>✨</span> Welcome to AI Playground
        </div>

        <h1 className="text-2xl sm:text-4xl md:text-6xl font-black text-navy-950 tracking-tight leading-tight">
          DISCOVER WHAT YOU CAN DO WITH AI
        </h1>

        <p className="text-sm sm:text-xl md:text-2xl text-stone-700 font-serif italic max-w-3xl mx-auto leading-relaxed">
          “Play games. Create something. Explore memories. Learn new things. And discover AI together.”
        </p>

        {/* 3 Clear Setup Options */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-5 pt-4 sm:pt-6 text-left max-w-5xl mx-auto">
          {/* Option 1 */}
          <div
            onClick={() => onNavigate('director')}
            className="card-senior border-4 border-amber-400 bg-white hover:bg-amber-50 cursor-pointer shadow-warm-md hover:scale-[1.02] transition-all p-4 sm:p-6 flex flex-col justify-between"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-3xl">🏢</span>
                <span className="text-[10px] font-black uppercase text-amber-900 bg-amber-100 px-2.5 py-0.5 rounded-full border border-amber-300">
                  Option 1
                </span>
              </div>
              <h3 className="text-xl font-black text-navy-950">Activity Director & Senior Living</h3>
              <p className="text-xs text-stone-600">TV presentation mode (36px+ fonts), 2-click instant group sessions, and printable guides.</p>
            </div>
            <div className="pt-4 border-t border-amber-200 text-xs font-bold text-amber-900 flex items-center gap-1">
              <span>Open Director Hub →</span>
            </div>
          </div>

          {/* Option 2 */}
          <div
            onClick={() => onNavigate('home-health')}
            className="card-senior border-4 border-sky-400 bg-white hover:bg-sky-50 cursor-pointer shadow-warm-md hover:scale-[1.02] transition-all p-4 sm:p-6 flex flex-col justify-between"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-3xl">🩺</span>
                <span className="text-[10px] font-black uppercase text-sky-900 bg-sky-100 px-2.5 py-0.5 rounded-full border border-sky-300">
                  Option 2
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-black text-navy-950">Home Healthcare Agency</h3>
              <p className="text-xs text-stone-600">1-on-1 client engagement, seated movement, dementia calming, and family visit reports.</p>
            </div>
            <div className="pt-4 border-t border-sky-200 text-xs font-bold text-sky-900 flex items-center gap-1">
              <span>Open Home Health Hub →</span>
            </div>
          </div>

          {/* Option 3 */}
          <div
            onClick={() => onNavigate('individual')}
            className="card-senior border-4 border-emerald-400 bg-white hover:bg-emerald-50 cursor-pointer shadow-warm-md hover:scale-[1.02] transition-all p-4 sm:p-6 flex flex-col justify-between"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-3xl">🏡</span>
                <span className="text-[10px] font-black uppercase text-emerald-900 bg-emerald-100 px-2.5 py-0.5 rounded-full border border-emerald-300">
                  Option 3
                </span>
              </div>
              <h3 className="text-xl font-black text-navy-950">Individual Senior & Family</h3>
              <p className="text-xs text-stone-600">Voice-first JUST TALK TO ME, Daily Fun picker, family heirloom story, and living frame.</p>
            </div>
            <div className="pt-4 border-t border-emerald-200 text-xs font-bold text-emerald-900 flex items-center gap-1">
              <span>Open Individual Hub →</span>
            </div>
          </div>
        </div>
      </section>

      {/* Nostalgia Era & Decade Customizer */}
      <section>
        <DecadeSelectorBar />
      </section>

      {/* 1. Visual Wonder Stream (Top Hero Visual Discovery & Excitement) */}
      <section>
        <VisualWonderStream
          onSelectActivity={onSelectActivitySlug}
        />
      </section>

      {/* 2. Daily Spark & "My Daily 4" Morning Habits Hub */}
      <section>
        <DailySparkHub
          onSelectActivity={onSelectActivitySlug}
          onOpenGazette={() => onNavigate('gazette')}
          onOpenExercise={() => onNavigate('exercise')}
          onOpenAura={() => onNavigate('aura-slideshow')}
        />
      </section>

      {/* 3. Magic Surprise Spinner (Instant Fun & Excitement) */}
      <section>
        <MagicSurpriseSpinner
          onSelectActivity={onSelectActivitySlug}
          onOpenGazette={() => onNavigate('gazette')}
          onOpenExercise={() => onNavigate('exercise')}
          onOpenAura={() => onNavigate('aura-slideshow')}
        />
      </section>

      {/* 2. Interactive Showcase Cards */}
      <section className="space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-4xl font-black text-navy-950">
            Friendly Activities You Can Try Right Now
          </h2>
          <p className="text-stone-600 text-base sm:text-lg">
            No technical knowledge needed. Simply click an activity and enjoy.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {showcaseCategories.map((card, idx) => {
            const isTvFocused = focusedIndex === idx;
            return (
              <div
                key={idx}
                id={`tv-card-${idx}`}
                onClick={() => {
                  if (card.customView) {
                    onNavigate(card.customView);
                  } else if (card.slug) {
                    onSelectActivitySlug(card.slug);
                  }
                }}
                className={`card-senior-interactive flex flex-col justify-between space-y-4 group transition-all duration-300 ${
                  isTvFocused ? 'tv-focused ring-4 ring-amber-400 scale-[1.03] shadow-2xl border-amber-500 bg-amber-50/20' : ''
                }`}
              >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-4xl group-hover:scale-110 transition-transform">
                    {card.icon}
                  </span>
                  <span className="text-xs uppercase font-extrabold tracking-wider text-amber-800 bg-amber-100 px-3 py-1 rounded-full">
                    Ready to Play
                  </span>
                </div>
                <h3 className="text-2xl font-extrabold text-navy-950 group-hover:text-amber-700 transition-colors">
                  {card.title}
                </h3>
                <p className="text-stone-600 text-sm leading-relaxed">
                  {card.desc}
                </p>
              </div>

              <div className="flex items-center text-sm font-extrabold text-emerald-800 gap-1.5 pt-2">
                <span>Start this activity</span> <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          );
        })}
        </div>
      </section>

      {/* 3. MAJOR SECTION: BUILT FOR GROUP ACTIVITIES (Commercial Focus) */}
      <section className="card-senior border-4 border-amber-400 bg-gradient-to-br from-navy-950 to-navy-900 text-white p-8 sm:p-14 rounded-3xl shadow-warm-xl space-y-8">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-amber-400 text-navy-950 font-black text-xs uppercase tracking-wider">
            <Tv className="w-4 h-4" /> Built for TV & Large Displays
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            BUILT FOR GROUP ACTIVITIES
          </h2>

          <p className="text-xl sm:text-2xl text-amber-100 font-serif italic leading-relaxed">
            “Turn AI into your next great group activity. AI Playground gives activity directors ready-to-run interactive programs for senior communities.”
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-4 max-w-5xl mx-auto">
          <div className="bg-navy-900/90 border border-amber-400/40 p-6 rounded-2xl space-y-2">
            <div className="text-3xl mb-2">⚡</div>
            <h4 className="text-lg font-bold text-amber-300">Ready in 2 Minutes</h4>
            <p className="text-xs sm:text-sm text-stone-300">
              Pick 10, 20, 30, or 45 minutes. AI immediately structures trivia, reminiscing, and live group art.
            </p>
          </div>

          <div className="bg-navy-900/90 border border-amber-400/40 p-6 rounded-2xl space-y-2">
            <div className="text-3xl mb-2">📺</div>
            <h4 className="text-lg font-bold text-amber-300">No Resident Logins Required</h4>
            <p className="text-xs sm:text-sm text-stone-300">
              A room of 25 residents participates together on a large television or projector. Only the director controls it.
            </p>
          </div>

          <div className="bg-navy-900/90 border border-amber-400/40 p-6 rounded-2xl space-y-2">
            <div className="text-3xl mb-2">🖨️</div>
            <h4 className="text-lg font-bold text-amber-300">Printable Activity Guides</h4>
            <p className="text-xs sm:text-sm text-stone-300">
              Generate clean paper PDF guides with discussion prompts, trivia questions, and answers for offline sessions.
            </p>
          </div>
        </div>

        <div className="text-center pt-4">
          <button
            onClick={() => onNavigate('director')}
            className="btn-senior-lg bg-amber-400 text-stone-950 hover:bg-amber-300 text-xl font-black px-12 shadow-2xl mx-auto"
          >
            EXPLORE ACTIVITY DIRECTOR MODE <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </section>

      {/* 4. Start Here — Meet AI (Video Teaser) */}
      <section className="card-senior border-2 border-stone-300 p-8 sm:p-12 space-y-8 bg-amber-50/50">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs uppercase font-extrabold tracking-wider text-amber-800 bg-amber-200 px-3 py-1 rounded-full">
              Introductory Course
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-navy-950 mt-2">
              Start Here — Meet AI (5 Short Lessons)
            </h2>
            <p className="text-stone-600 text-sm sm:text-base mt-1">
              Short, friendly 2-minute videos that explain AI without confusing jargon — with an instant fun activity right after each!
            </p>
          </div>

          <button
            onClick={() => onNavigate('intro')}
            className="btn-senior bg-navy-950 text-white hover:bg-navy-900 font-bold"
          >
            <Video className="w-4 h-4 text-amber-400" /> Watch All 5 Lessons
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div
            onClick={() => onNavigate('intro')}
            className="bg-white p-5 rounded-2xl border border-stone-200 hover:border-amber-500 cursor-pointer transition-all shadow-sm space-y-2"
          >
            <span className="text-xs font-black text-amber-700">LESSON 1</span>
            <h4 className="font-extrabold text-navy-950 text-lg">What is AI?</h4>
            <p className="text-xs text-stone-600">A friendly introduction without confusing jargon.</p>
          </div>

          <div
            onClick={() => onNavigate('intro')}
            className="bg-white p-5 rounded-2xl border border-stone-200 hover:border-amber-500 cursor-pointer transition-all shadow-sm space-y-2"
          >
            <span className="text-xs font-black text-amber-700">LESSON 2</span>
            <h4 className="font-extrabold text-navy-950 text-lg">What Can AI Do for Me?</h4>
            <p className="text-xs text-stone-600">Trivia, travel, memories, and bedtime stories.</p>
          </div>

          <div
            onClick={() => onNavigate('intro')}
            className="bg-white p-5 rounded-2xl border border-stone-200 hover:border-amber-500 cursor-pointer transition-all shadow-sm space-y-2"
          >
            <span className="text-xs font-black text-amber-700">LESSON 3</span>
            <h4 className="font-extrabold text-navy-950 text-lg">Just Talk to It</h4>
            <p className="text-xs text-stone-600">Speaking to AI is as natural as chatting with a friend.</p>
          </div>
        </div>
      </section>

      {/* 5. Senior Living Community Testimonials */}
      <section className="space-y-6 text-center max-w-5xl mx-auto">
        <h3 className="text-xs uppercase font-extrabold tracking-widest text-stone-500">
          Loved by Activity Professionals & Families Across North America
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          <div className="card-senior p-6 space-y-3 bg-white">
            <p className="text-stone-800 font-serif italic text-base leading-relaxed">
              “This gives me several new group activities every single week without my having to plan them myself. The residents adore the 1960s television trivia and our live group story generator on the big screen!”
            </p>
            <div className="border-t pt-2 text-xs font-bold text-navy-950">
              — Sarah M., Activity Director, Sunrise Senior Living
            </div>
          </div>

          <div className="card-senior p-6 space-y-3 bg-white">
            <p className="text-stone-800 font-serif italic text-base leading-relaxed">
              “My 84-year-old father never used ChatGPT, but with AI Playground, he pressed the microphone, told stories about his 1957 Chevy, and made a bedtime dinosaur story for his great-grandson.”
            </p>
            <div className="border-t pt-2 text-xs font-bold text-navy-950">
              — David K., Family Member
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
