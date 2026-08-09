import React, { useState, useEffect } from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';
import {
  Tv,
  Play,
  Pause,
  ArrowLeft,
  ArrowRight,
  Maximize2,
  Sparkles,
  Volume2,
  CheckCircle2,
  Calendar,
  Sun,
  Flame,
  Award
} from 'lucide-react';

interface AutoPilotSlide {
  id: string;
  type: 'news' | 'photo' | 'riddle' | 'menu' | 'nature';
  badge: string;
  title: string;
  subtitle: string;
  imageUrl?: string;
  primaryContent: string;
  footerNote: string;
}

export const defaultAutoPilotSlides: AutoPilotSlide[] = [
  {
    id: 'slide-1',
    type: 'news',
    badge: '📰 THE DAILY GAZETTE',
    title: 'Good Morning, Sunrise Senior Living!',
    subtitle: 'Sunny & 74° in Boca Raton • Gentle Coastal Breeze',
    primaryContent: 'Top Headline: National parks announce free entrance days for seniors this autumn. Community gardens bloom across the country with heirloom tomatoes and dahlias.',
    footerNote: 'Breakfast & Coffee served in the Main Dining Room until 10:00 AM'
  },
  {
    id: 'slide-2',
    type: 'photo',
    badge: '📸 THIS DAY IN HISTORY (1957)',
    title: 'Turquoise 1957 Chevrolet Bel Air on Ocean Drive',
    subtitle: 'Classic Chrome Fins & Golden Sunset Memories',
    imageUrl: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1000&auto=format&fit=crop&q=80',
    primaryContent: 'The 1957 Chevy Bel Air was the undisputed king of the boulevard. Over 1.5 million Americans cruised with chrome grilles and push-button radios.',
    footerNote: 'Room Question: What was the first car your family ever owned?'
  },
  {
    id: 'slide-3',
    type: 'riddle',
    badge: '🧠 30-SECOND BRAIN RIDDLE',
    title: 'The Mystery of the Keys',
    subtitle: 'Can you solve this before the timer dings?',
    primaryContent: '“I have keys, but no locks. I have space, but no room. You can enter, but you cannot go outside. What am I?”\n\nAnswer: A Grand Piano (or Keyboard) 🎹',
    footerNote: 'Great job keeping your mind sharp and active!'
  },
  {
    id: 'slide-4',
    type: 'menu',
    badge: '🍲 TODAY’S CHEF DINING SPECIALS',
    title: 'Lunch & Afternoon Dining Menu',
    subtitle: 'Served Warm at 12:15 PM in the Main Dining Hall',
    primaryContent: '• Roast Herb Chicken with Rosemary Gravy\n• Creamy Yukon Mashed Potatoes & Sweet Butter Carrots\n• Warm Apple Crisp with Cinnamon Cream',
    footerNote: 'Special Diet Alternatives & Pureed Options Available Upon Request'
  },
  {
    id: 'slide-5',
    type: 'nature',
    badge: '🏔️ SCENIC WORLD RELAXATION',
    title: 'Sunset over the Amalfi Coast, Italy',
    subtitle: 'Mediterranean Lemon Groves & Pastel Seaside Villas',
    imageUrl: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=1000&auto=format&fit=crop&q=80',
    primaryContent: 'Relax as warm golden Mediterranean sunlight recedes over calm blue waters. Breathe in peaceful tranquility.',
    footerNote: 'Upcoming Event: Golden Community Bingo Hall at 2:00 PM in the Ballroom!'
  }
];

export const LoungeTvAutoPilot: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { speakText } = useAccessibility();
  const [slides, setSlides] = useState<AutoPilotSlide[]>(defaultAutoPilotSlides);
  const [currentSlideIdx, setCurrentSlideIdx] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [slideSecondsRemaining, setSlideSecondsRemaining] = useState(16);

  const currentSlide = slides[currentSlideIdx];

  // Auto-cycle timer every 16 seconds
  useEffect(() => {
    let timer: any;
    if (isAutoPlaying) {
      timer = setInterval(() => {
        setSlideSecondsRemaining((prev) => {
          if (prev <= 1) {
            setCurrentSlideIdx((idx) => (idx + 1) % slides.length);
            return 16;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isAutoPlaying, slides.length]);

  return (
    <div className="fixed inset-0 z-50 bg-[#090D16] text-white flex flex-col justify-between p-6 sm:p-10 select-none overflow-hidden">
      {/* Top Header Bar */}
      <div className="flex items-center justify-between border-b border-stone-800 pb-4 z-20">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="btn-senior bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm border border-white/20"
          >
            <ArrowLeft className="w-4 h-4" /> Exit TV Mode
          </button>
          <div>
            <span className="text-xs uppercase font-extrabold tracking-widest text-amber-400">
              Community Day Room Auto-Pilot
            </span>
            <div className="text-xs text-stone-400">
              Slide {currentSlideIdx + 1} of {slides.length} • Auto-advancing in {slideSecondsRemaining}s
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsAutoPlaying(!isAutoPlaying)}
            className="btn-senior bg-amber-500 hover:bg-amber-400 text-stone-950 font-black text-xs sm:text-sm"
          >
            {isAutoPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{isAutoPlaying ? 'Pause Auto-Play' : 'Resume Auto-Play'}</span>
          </button>
          <button
            onClick={() => speakText(`${currentSlide.title}. ${currentSlide.primaryContent}`)}
            className="btn-senior bg-white/10 hover:bg-white/20 text-white text-xs font-bold"
          >
            <Volume2 className="w-4 h-4 text-emerald-400" /> Read Slide
          </button>
        </div>
      </div>

      {/* Main Big Screen TV Presentation Stage */}
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-5xl bg-stone-950/90 border-4 border-amber-400/60 rounded-3xl p-8 sm:p-14 shadow-2xl space-y-6 animate-in fade-in duration-500 relative overflow-hidden">
          {/* Badge */}
          <div className="inline-block bg-amber-500 text-stone-950 font-black text-xs sm:text-sm uppercase tracking-widest px-4 py-1 rounded-full shadow-md">
            {currentSlide.badge}
          </div>

          {/* Title & Subtitle */}
          <div className="space-y-1">
            <h1 className="text-3xl sm:text-6xl font-black text-amber-100 font-serif leading-tight">
              {currentSlide.title}
            </h1>
            <p className="text-lg sm:text-2xl font-serif italic text-amber-300 font-bold">
              {currentSlide.subtitle}
            </p>
          </div>

          {/* Optional High-Resolution Image for Photo/Nature slides */}
          {currentSlide.imageUrl && (
            <div className="h-56 sm:h-72 rounded-2xl overflow-hidden border-2 border-amber-400/40 shadow-xl bg-black">
              <img
                src={currentSlide.imageUrl}
                alt={currentSlide.title}
                className="w-full h-full object-cover animate-in zoom-in-95 duration-1000"
              />
            </div>
          )}

          {/* Primary Text */}
          <div className="bg-black/60 p-6 sm:p-8 rounded-2xl border border-stone-800 text-base sm:text-2xl font-serif leading-relaxed text-stone-200 whitespace-pre-line shadow-inner">
            {currentSlide.primaryContent}
          </div>

          {/* Footer Note */}
          <div className="pt-2 border-t border-stone-800 text-xs sm:text-sm font-mono text-amber-300 flex items-center justify-between">
            <span>📢 {currentSlide.footerNote}</span>
            <span className="text-stone-500">AI Playground Ambient TV System</span>
          </div>
        </div>
      </div>

      {/* Bottom Mini Slide Progress Tracker */}
      <div className="flex justify-center gap-2 z-20">
        {slides.map((s, idx) => (
          <button
            key={s.id}
            onClick={() => {
              setCurrentSlideIdx(idx);
              setSlideSecondsRemaining(16);
            }}
            className={`h-3 rounded-full transition-all ${
              idx === currentSlideIdx ? 'w-12 bg-amber-400' : 'w-3 bg-stone-700 hover:bg-stone-500'
            }`}
          />
        ))}
      </div>
    </div>
  );
};
