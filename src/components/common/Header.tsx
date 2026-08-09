import React, { useState, useEffect } from 'react';
import { storage } from '../../services/storage';
import { useAccessibility } from '../../context/AccessibilityContext';
import {
  Sparkles,
  Users,
  Heart,
  FolderHeart,
  Settings,
  ChevronDown,
  Menu,
  X,
  Tv,
  Music,
  Radio,
  BookOpen,
  Mic,
  Eye,
  Type,
  Sun,
  Moon,
  Printer,
  Calendar
} from 'lucide-react';

interface HeaderProps {
  currentView: string;
  onNavigate: (view: string) => void;
  onOpenVoiceModal: () => void;
  onOpenAccountSetup?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onNavigate,
  onOpenVoiceModal,
  onOpenAccountSetup
}) => {
  const { speakText, settings, setFontSize, toggleHighContrast, toggleWarmSepia, toggleTvMode } = useAccessibility();
  const profile = storage.getProfile();

  // Dropdown states
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('header')) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const toggleDropdown = (id: string) => {
    setOpenDropdown(openDropdown === id ? null : id);
  };

  const handleItemClick = (viewId: string) => {
    onNavigate(viewId);
    setOpenDropdown(null);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="bg-white/95 backdrop-blur-md border-b-2 border-[#E8DFC8] sticky top-0 z-40 shadow-warm-sm select-none max-w-full overflow-visible">
      {/* Top Main Row */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-2 sm:gap-4">
        {/* Brand Logo & Tagline */}
        <div
          onClick={() => handleItemClick('home')}
          className="flex items-center gap-2 sm:gap-3.5 cursor-pointer group shrink-0"
          title="AI Playground Home"
        >
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-400 text-stone-950 flex items-center justify-center font-extrabold text-xl sm:text-2xl shadow-warm-md group-hover:scale-105 transition-transform">
            ✨
          </div>
          <div>
            <span className="text-lg sm:text-2xl md:text-3xl font-extrabold tracking-tight text-navy-950 font-sans block leading-tight">
              AI PLAYGROUND
            </span>
            <p className="hidden sm:block text-[11px] sm:text-xs font-serif italic text-stone-600 font-semibold tracking-wide">
              “Discover. Create. Remember. Play.”
            </p>
          </div>
        </div>

        {/* Desktop Controls (Font scaling, Reading comfort, TV mode, Accounts, Voice) */}
        <div className="hidden lg:flex items-center gap-2.5">
          {/* Font Size Switcher */}
          <div className="flex items-center gap-1 bg-stone-100 p-1 rounded-2xl border border-stone-300">
            <button
              onClick={() => setFontSize('normal')}
              className={`px-2.5 py-1 rounded-xl text-xs font-black transition-all ${
                settings.fontSize === 'normal' ? 'bg-navy-950 text-white shadow-sm' : 'text-stone-700 hover:bg-stone-200'
              }`}
              title="Standard Font Size (100%)"
            >
              A
            </button>
            <button
              onClick={() => setFontSize('large')}
              className={`px-2.5 py-1 rounded-xl text-xs font-black transition-all ${
                settings.fontSize === 'large' ? 'bg-navy-950 text-white shadow-sm' : 'text-stone-700 hover:bg-stone-200'
              }`}
              title="Large Font Size (125% Recommended)"
            >
              A+
            </button>
            <button
              onClick={() => setFontSize('extra-large')}
              className={`px-2.5 py-1 rounded-xl text-xs font-black transition-all ${
                settings.fontSize === 'extra-large' ? 'bg-navy-950 text-white shadow-sm' : 'text-stone-700 hover:bg-stone-200'
              }`}
              title="Extra-Large Magnified Font Size (150%)"
            >
              A++
            </button>
          </div>

          {/* Reading Comfort Mode */}
          <button
            onClick={toggleWarmSepia}
            className={`btn-senior text-xs font-black px-3 py-1.5 border-2 transition-all ${
              settings.warmSepia
                ? 'bg-amber-200 text-stone-950 border-amber-400 shadow-md ring-2 ring-amber-300'
                : 'bg-stone-100 text-stone-800 border-stone-300 hover:bg-stone-200'
            }`}
            title="Toggle Warm Sepia Reading Comfort mode"
          >
            <span>📜 Reading Comfort</span>
          </button>

          {/* Smart TV Mode Toggle */}
          <button
            onClick={toggleTvMode}
            className={`btn-senior text-xs font-black px-3 py-1.5 border-2 transition-all ${
              settings.isTvMode
                ? 'bg-amber-400 text-stone-950 border-amber-500 shadow-md ring-2 ring-amber-300'
                : 'bg-stone-100 text-stone-800 border-stone-300 hover:bg-stone-200'
            }`}
            title="Toggle Smart TV Mode with Remote D-Pad Navigation & Big Screen Fonts"
          >
            <Tv className="w-3.5 h-3.5 text-amber-700" />
            <span>📺 TV Mode</span>
          </button>

          {/* High Contrast Toggle */}
          <button
            onClick={toggleHighContrast}
            className={`btn-senior text-xs font-black px-3 py-1.5 border-2 transition-all ${
              settings.highContrast
                ? 'bg-amber-400 text-stone-950 border-amber-500 shadow-md ring-2 ring-amber-300'
                : 'bg-stone-100 text-stone-800 border-stone-300 hover:bg-stone-200'
            }`}
            title="Toggle High-Contrast Yellow on Dark mode"
          >
            <span>🌓 Contrast</span>
          </button>

          {onOpenAccountSetup && (
            <button
              onClick={onOpenAccountSetup}
              className="btn-senior bg-stone-100 text-navy-950 border-2 border-stone-300 hover:bg-amber-100 text-xs font-black flex items-center gap-1.5 shadow-sm"
              title="Switch between Activity Director, Home Healthcare, and Individual Senior"
            >
              <Settings className="w-4 h-4 text-amber-700" />
              <span>3 Account Types</span>
            </button>
          )}

          {/* Desktop Big JUST TALK TO ME Button */}
          <button
            onClick={onOpenVoiceModal}
            className="btn-senior-lg bg-gradient-to-r from-emerald-600 to-emerald-700 text-white hover:from-emerald-700 hover:to-emerald-800 shadow-warm-md hover:shadow-warm-lg ring-4 ring-emerald-200/60"
            title="Click to speak your thoughts or questions naturally"
          >
            <span className="text-2xl">🎤</span>
            <span className="text-base font-extrabold tracking-wider">
              JUST TALK TO ME
            </span>
          </button>
        </div>

        {/* Mobile Header Right Actions (Compact Voice Button + Menu Toggle) */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={onOpenVoiceModal}
            className="bg-gradient-to-r from-emerald-600 to-emerald-700 text-white px-3.5 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 shadow-sm ring-2 ring-emerald-300/60"
            title="Speak naturally"
          >
            <span>🎤</span>
            <span>TALK</span>
          </button>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 border border-stone-300 text-stone-900 font-extrabold flex items-center justify-center"
            title="Toggle Navigation Menu"
            aria-label="Toggle Navigation Menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Desktop 5-Pillar Navigation Bar */}
      <nav className="hidden lg:block border-t border-[#E8DFC8] bg-stone-50/80 px-4 sm:px-6 py-2">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            {/* Pillar 1: Home */}
            <button
              onClick={() => handleItemClick('home')}
              className={`px-4 py-2 rounded-2xl font-black text-sm transition-all flex items-center gap-1.5 ${
                currentView === 'home'
                  ? 'bg-navy-950 text-white shadow-sm'
                  : 'text-stone-700 hover:bg-amber-100 hover:text-navy-950'
              }`}
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Home</span>
            </button>

            {/* Pillar 2: TV & Music Lounge */}
            <div className="relative">
              <button
                onClick={() => toggleDropdown('media')}
                className={`px-4 py-2 rounded-2xl font-black text-sm transition-all flex items-center gap-1.5 ${
                  ['tv-theater', 'jukebox', 'streaming', 'music-services', 'karaoke'].includes(currentView)
                    ? 'bg-navy-950 text-white shadow-sm'
                    : 'text-stone-700 hover:bg-amber-100 hover:text-navy-950'
                }`}
              >
                <Tv className="w-4 h-4 text-amber-600" />
                <span>📺 TV & Music Lounge</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {openDropdown === 'media' && (
                <div className="absolute top-full left-0 mt-2 w-80 bg-white rounded-3xl border-3 border-amber-400 shadow-2xl p-3 space-y-1 z-50 animate-in zoom-in-95">
                  <button
                    onClick={() => handleItemClick('streaming')}
                    className="w-full text-left p-3 rounded-2xl hover:bg-amber-50 flex items-center gap-3 transition-colors"
                  >
                    <span className="text-2xl">📺</span>
                    <div>
                      <div className="font-extrabold text-navy-950 text-sm">Netflix & Fubo TV Hub</div>
                      <div className="text-[11px] text-stone-500">Live sports, PBS & YouTube 1-click launcher</div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleItemClick('music-services')}
                    className="w-full text-left p-3 rounded-2xl hover:bg-amber-50 flex items-center gap-3 transition-colors"
                  >
                    <span className="text-2xl">🎵</span>
                    <div>
                      <div className="font-extrabold text-navy-950 text-sm">Spotify & Pandora Hub</div>
                      <div className="text-[11px] text-stone-500">Frank Sinatra, Motown soul & sleep sounds</div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleItemClick('karaoke')}
                    className="w-full text-left p-3 rounded-2xl hover:bg-emerald-50 flex items-center gap-3 transition-colors border-t border-stone-100"
                  >
                    <span className="text-2xl">🎤</span>
                    <div>
                      <div className="font-extrabold text-emerald-950 text-sm">Golden Standards Karaoke</div>
                      <div className="text-[11px] text-emerald-700">100% Royalty-Free Sing-Alongs with bouncing ball</div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleItemClick('tv-theater')}
                    className="w-full text-left p-3 rounded-2xl hover:bg-amber-50 flex items-center gap-3 transition-colors border-t border-stone-100"
                  >
                    <span className="text-2xl">🎬</span>
                    <div>
                      <div className="font-extrabold text-navy-950 text-sm">Classic TV Theater</div>
                      <div className="text-[11px] text-stone-500">Beverly Hillbillies, What’s My Line? & Audrey Hepburn</div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleItemClick('jukebox')}
                    className="w-full text-left p-3 rounded-2xl hover:bg-amber-50 flex items-center gap-3 transition-colors border-t border-stone-100"
                  >
                    <span className="text-2xl">📻</span>
                    <div>
                      <div className="font-extrabold text-navy-950 text-sm">Vintage Golden Jukebox</div>
                      <div className="text-[11px] text-stone-500">Motown soul, Glenn Miller swing & lyric memory</div>
                    </div>
                  </button>
                </div>
              )}
            </div>

            {/* Pillar 3: Heirloom Frame & Family */}
            <div className="relative">
              <button
                onClick={() => toggleDropdown('family')}
                className={`px-4 py-2 rounded-2xl font-black text-sm transition-all flex items-center gap-1.5 ${
                  ['aura-slideshow', 'scrapbook', 'family', 'aura-upload', 'wisdom-podcast'].includes(currentView)
                    ? 'bg-navy-950 text-white shadow-sm'
                    : 'text-stone-700 hover:bg-amber-100 hover:text-navy-950'
                }`}
              >
                <Heart className="w-4 h-4 text-rose-500" />
                <span>🖼️ Heirloom Frame & Family</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {openDropdown === 'family' && (
                <div className="absolute top-full left-0 mt-2 w-80 bg-white rounded-3xl border-3 border-amber-400 shadow-2xl p-3 space-y-1 z-50 animate-in zoom-in-95">
                  <button
                    onClick={() => handleItemClick('aura-slideshow')}
                    className="w-full text-left p-3 rounded-2xl hover:bg-amber-50 flex items-center gap-3 transition-colors"
                  >
                    <span className="text-2xl">🖼️</span>
                    <div>
                      <div className="font-extrabold text-navy-950 text-sm">Heirloom Living Frame™</div>
                      <div className="text-[11px] text-stone-500">Ambient photo stream with audio notes</div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleItemClick('wisdom-podcast')}
                    className="w-full text-left p-3 rounded-2xl hover:bg-rose-50 flex items-center gap-3 transition-colors border-t border-stone-100"
                  >
                    <span className="text-2xl">🎙️</span>
                    <div>
                      <div className="font-extrabold text-rose-950 text-sm">"My Life Wisdom" Podcast</div>
                      <div className="text-[11px] text-rose-700">1-click audio wisdom episodes for grandchildren</div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleItemClick('scrapbook')}
                    className="w-full text-left p-3 rounded-2xl hover:bg-amber-50 flex items-center gap-3 transition-colors border-t border-stone-100"
                  >
                    <span className="text-2xl">🎨</span>
                    <div>
                      <div className="font-extrabold text-navy-950 text-sm">Heirloom Scrapbook Studio</div>
                      <div className="text-[11px] text-stone-500">Sticker toolbox & printable PDF album</div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleItemClick('family')}
                    className="w-full text-left p-3 rounded-2xl hover:bg-amber-50 flex items-center gap-3 transition-colors border-t border-stone-100"
                  >
                    <span className="text-2xl">📖</span>
                    <div>
                      <div className="font-extrabold text-navy-950 text-sm">Our Family Story & Heritage</div>
                      <div className="text-[11px] text-stone-500">12-chapter oral history keeper</div>
                    </div>
                  </button>
                </div>
              )}
            </div>

            {/* Pillar 4: Gazette, Calming & Games */}
            <div className="relative">
              <button
                onClick={() => toggleDropdown('wellness')}
                className={`px-4 py-2 rounded-2xl font-black text-sm transition-all flex items-center gap-1.5 ${
                  ['gazette', 'exercise', 'calming', 'lounge-tv', 'games', 'bingo', 'printables', 'media-club'].includes(currentView)
                    ? 'bg-navy-950 text-white shadow-sm'
                    : 'text-stone-700 hover:bg-amber-100 hover:text-navy-950'
                }`}
              >
                <BookOpen className="w-4 h-4 text-emerald-600" />
                <span>📰 Gazette & Wellness</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {openDropdown === 'wellness' && (
                <div className="absolute top-full left-0 mt-2 w-84 bg-white rounded-3xl border-3 border-amber-400 shadow-2xl p-3 space-y-1 z-50 animate-in zoom-in-95">
                  <button
                    onClick={() => handleItemClick('gazette')}
                    className="w-full text-left p-3 rounded-2xl hover:bg-amber-50 flex items-center gap-3 transition-colors"
                  >
                    <span className="text-2xl">📰</span>
                    <div>
                      <div className="font-extrabold text-navy-950 text-sm">The Daily Gazette</div>
                      <div className="text-[11px] text-stone-500">Top positive news, weather & sports legends</div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleItemClick('exercise')}
                    className="w-full text-left p-3 rounded-2xl hover:bg-amber-50 flex items-center gap-3 transition-colors border-t border-stone-100"
                  >
                    <span className="text-2xl">🧘</span>
                    <div>
                      <div className="font-extrabold text-navy-950 text-sm">Chair Yoga & Movement</div>
                      <div className="text-[11px] text-stone-500">Seated stretches & Motown rhythm taps</div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleItemClick('calming')}
                    className="w-full text-left p-3 rounded-2xl hover:bg-amber-50 flex items-center gap-3 transition-colors border-t border-stone-100"
                  >
                    <span className="text-2xl">🪵</span>
                    <div>
                      <div className="font-extrabold text-amber-950 text-sm">Sundowning Calming Lounge</div>
                      <div className="text-[11px] text-amber-700">Dementia relief, fireplace & rhythmic breathing</div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleItemClick('bingo')}
                    className="w-full text-left p-3 rounded-2xl hover:bg-rose-50 flex items-center gap-3 transition-colors border-t border-stone-100"
                  >
                    <span className="text-2xl">🎟️</span>
                    <div>
                      <div className="font-extrabold text-rose-950 text-sm">Golden Bingo Hall</div>
                      <div className="text-[11px] text-rose-700">Voice caller & red ink dauber cards</div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleItemClick('games')}
                    className="w-full text-left p-3 rounded-2xl hover:bg-amber-50 flex items-center gap-3 transition-colors border-t border-stone-100"
                  >
                    <span className="text-2xl">♟️</span>
                    <div>
                      <div className="font-extrabold text-navy-950 text-sm">Chess, Checkers & Board Games</div>
                      <div className="text-[11px] text-stone-500">100% Public domain wooden classics</div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleItemClick('printables')}
                    className="w-full text-left p-3 rounded-2xl hover:bg-emerald-50 flex items-center gap-3 transition-colors border-t border-stone-100"
                  >
                    <span className="text-2xl">🖨️</span>
                    <div>
                      <div className="font-extrabold text-emerald-950 text-sm">Printable Word Searches & Puzzles</div>
                      <div className="text-[11px] text-emerald-700">Large-print PDF crosswords & quiz packets</div>
                    </div>
                  </button>
                </div>
              )}
            </div>

            {/* Pillar 5: Account Hubs */}
            <div className="relative">
              <button
                onClick={() => toggleDropdown('roles')}
                className={`px-4 py-2 rounded-2xl font-black text-sm transition-all flex items-center gap-1.5 ${
                  ['director', 'home-health', 'individual', 'calendar-poster'].includes(currentView)
                    ? 'bg-navy-950 text-white shadow-sm'
                    : 'text-stone-700 hover:bg-amber-100 hover:text-navy-950'
                }`}
              >
                <Users className="w-4 h-4 text-amber-600" />
                <span>🏢 Account Hubs</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {openDropdown === 'roles' && (
                <div className="absolute top-full left-0 mt-2 w-80 bg-white rounded-3xl border-3 border-amber-400 shadow-2xl p-3 space-y-1 z-50 animate-in zoom-in-95">
                  <button
                    onClick={() => handleItemClick('director')}
                    className="w-full text-left p-3 rounded-2xl hover:bg-amber-50 flex items-center gap-3 transition-colors"
                  >
                    <span className="text-2xl">🏢</span>
                    <div>
                      <div className="font-extrabold text-navy-950 text-sm">Activity Director Dashboard</div>
                      <div className="text-[11px] text-stone-500">TV presentation mode & session builder</div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleItemClick('calendar-poster')}
                    className="w-full text-left p-3 rounded-2xl hover:bg-emerald-50 flex items-center gap-3 transition-colors border-t border-stone-100"
                  >
                    <span className="text-2xl">📅</span>
                    <div>
                      <div className="font-extrabold text-emerald-950 text-sm">Monthly Calendar Wall Poster</div>
                      <div className="text-[11px] text-emerald-700">Printable 11x17 & 8.5x11 PDF schedules</div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleItemClick('home-health')}
                    className="w-full text-left p-3 rounded-2xl hover:bg-sky-50 flex items-center gap-3 transition-colors border-t border-stone-100"
                  >
                    <span className="text-2xl">🩺</span>
                    <div>
                      <div className="font-extrabold text-navy-950 text-sm">Home Healthcare & Caregivers</div>
                      <div className="text-[11px] text-stone-500">1-on-1 visits & family summary reports</div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleItemClick('individual')}
                    className="w-full text-left p-3 rounded-2xl hover:bg-emerald-50 flex items-center gap-3 transition-colors border-t border-stone-100"
                  >
                    <span className="text-2xl">👵</span>
                    <div>
                      <div className="font-extrabold text-navy-950 text-sm">Individual Senior & Family</div>
                      <div className="text-[11px] text-stone-500">Voice-first home & family mode</div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleItemClick('content-library')}
                    className="w-full text-left p-3 rounded-2xl hover:bg-amber-50 flex items-center gap-3 transition-colors border-t border-stone-100"
                  >
                    <span className="text-2xl">📚</span>
                    <div>
                      <div className="font-extrabold text-amber-950 text-sm">Content Library & Storage Studio</div>
                      <div className="text-[11px] text-amber-700">PostgreSQL DB & Bucket Media Builder</div>
                    </div>
                  </button>
                </div>
              )}
            </div>
          </div>

          <button
            onClick={() => handleItemClick('my-stuff')}
            className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all ${
              currentView === 'my-stuff' ? 'bg-amber-400 text-stone-950' : 'text-stone-600 hover:bg-stone-200'
            }`}
          >
            <FolderHeart className="w-3.5 h-3.5 text-rose-600" />
            <span>My Stuff</span>
          </button>
        </div>
      </nav>

      {/* Mobile Drawer (Accessible when Hamburger clicked) */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#FAF7F2] border-t-2 border-amber-300 p-4 space-y-4 max-h-[85vh] overflow-y-auto animate-in slide-in-from-top duration-300 shadow-2xl">
          {/* Mobile Reading Comfort & Font Size Bar */}
          <div className="bg-white p-3 rounded-2xl border border-stone-300 space-y-2">
            <span className="text-[10px] font-black uppercase text-stone-600 tracking-wider block">
              Reading Comfort & Text Size:
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                onClick={() => setFontSize('normal')}
                className={`px-3 py-1.5 rounded-xl text-xs font-black ${
                  settings.fontSize === 'normal' ? 'bg-navy-950 text-white' : 'bg-stone-100 text-stone-800 border'
                }`}
              >
                Normal (A)
              </button>
              <button
                onClick={() => setFontSize('large')}
                className={`px-3 py-1.5 rounded-xl text-xs font-black ${
                  settings.fontSize === 'large' ? 'bg-navy-950 text-white' : 'bg-stone-100 text-stone-800 border'
                }`}
              >
                Large (A+)
              </button>
              <button
                onClick={() => setFontSize('extra-large')}
                className={`px-3 py-1.5 rounded-xl text-xs font-black ${
                  settings.fontSize === 'extra-large' ? 'bg-navy-950 text-white' : 'bg-stone-100 text-stone-800 border'
                }`}
              >
                Giant (A++)
              </button>

              <button
                onClick={toggleWarmSepia}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                  settings.warmSepia ? 'bg-amber-200 text-stone-950 border-amber-400 font-black' : 'bg-stone-100 border'
                }`}
              >
                📜 Warm Sepia
              </button>

              <button
                onClick={toggleHighContrast}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                  settings.highContrast ? 'bg-amber-400 text-stone-950 font-black' : 'bg-stone-100 border'
                }`}
              >
                🌓 Contrast
              </button>

              <button
                onClick={toggleTvMode}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                  settings.isTvMode ? 'bg-amber-400 text-stone-950 font-black ring-2 ring-amber-300' : 'bg-stone-100 border'
                }`}
              >
                📺 TV Mode
              </button>
            </div>
          </div>

          {/* 3 Account Types in Mobile Drawer */}
          {onOpenAccountSetup && (
            <button
              onClick={() => {
                onOpenAccountSetup();
                setIsMobileMenuOpen(false);
              }}
              className="w-full p-3 rounded-2xl bg-amber-100 hover:bg-amber-200 border-2 border-amber-400 text-navy-950 font-extrabold text-xs flex items-center justify-between shadow-sm"
            >
              <div className="flex items-center gap-2">
                <Settings className="w-4 h-4 text-amber-800" />
                <span>Switch 3 Account Types (Director / Caregiver / Senior)</span>
              </div>
              <span>⚙️</span>
            </button>
          )}

          {/* Mobile Navigation Grid */}
          <div className="grid grid-cols-2 gap-2 text-xs font-extrabold text-navy-950">
            <button
              onClick={() => handleItemClick('home')}
              className="p-3 rounded-2xl bg-white border text-left flex items-center gap-2 hover:bg-amber-50"
            >
              <span>🏠</span> Home
            </button>
            <button
              onClick={() => handleItemClick('streaming')}
              className="p-3 rounded-2xl bg-white border text-left flex items-center gap-2 hover:bg-amber-50"
            >
              <span>📺</span> Netflix & Fubo
            </button>
            <button
              onClick={() => handleItemClick('music-services')}
              className="p-3 rounded-2xl bg-white border text-left flex items-center gap-2 hover:bg-amber-50"
            >
              <span>🎵</span> Spotify & Pandora
            </button>
            <button
              onClick={() => handleItemClick('jukebox')}
              className="p-3 rounded-2xl bg-white border text-left flex items-center gap-2 hover:bg-amber-50"
            >
              <span>📻</span> Golden Jukebox
            </button>
            <button
              onClick={() => handleItemClick('tv-theater')}
              className="p-3 rounded-2xl bg-white border text-left flex items-center gap-2 hover:bg-amber-50"
            >
              <span>🎬</span> Classic TV
            </button>
            <button
              onClick={() => handleItemClick('karaoke')}
              className="p-3 rounded-2xl bg-white border text-left flex items-center gap-2 hover:bg-amber-50"
            >
              <span>🎤</span> Sing-Along Karaoke
            </button>
            <button
              onClick={() => handleItemClick('aura-slideshow')}
              className="p-3 rounded-2xl bg-white border text-left flex items-center gap-2 hover:bg-amber-50"
            >
              <span>🖼️</span> Living Frame
            </button>
            <button
              onClick={() => handleItemClick('wisdom-podcast')}
              className="p-3 rounded-2xl bg-white border text-left flex items-center gap-2 hover:bg-amber-50"
            >
              <span>🎙️</span> Wisdom Podcast
            </button>
            <button
              onClick={() => handleItemClick('scrapbook')}
              className="p-3 rounded-2xl bg-white border text-left flex items-center gap-2 hover:bg-amber-50"
            >
              <span>🎨</span> Scrapbook Studio
            </button>
            <button
              onClick={() => handleItemClick('family')}
              className="p-3 rounded-2xl bg-white border text-left flex items-center gap-2 hover:bg-amber-50"
            >
              <span>📖</span> Family Story
            </button>
            <button
              onClick={() => handleItemClick('calming')}
              className="p-3 rounded-2xl bg-white border text-left flex items-center gap-2 hover:bg-amber-50"
            >
              <span>🪵</span> Calming Lounge
            </button>
            <button
              onClick={() => handleItemClick('bingo')}
              className="p-3 rounded-2xl bg-white border text-left flex items-center gap-2 hover:bg-amber-50"
            >
              <span>🎟️</span> Bingo Hall
            </button>
            <button
              onClick={() => handleItemClick('games')}
              className="p-3 rounded-2xl bg-white border text-left flex items-center gap-2 hover:bg-amber-50"
            >
              <span>♟️</span> Chess & Checkers
            </button>
            <button
              onClick={() => handleItemClick('printables')}
              className="p-3 rounded-2xl bg-white border text-left flex items-center gap-2 hover:bg-amber-50"
            >
              <span>🖨️</span> Printable Puzzles
            </button>
            <button
              onClick={() => handleItemClick('gazette')}
              className="p-3 rounded-2xl bg-white border text-left flex items-center gap-2 hover:bg-amber-50"
            >
              <span>📰</span> Daily Gazette
            </button>
            <button
              onClick={() => handleItemClick('exercise')}
              className="p-3 rounded-2xl bg-white border text-left flex items-center gap-2 hover:bg-amber-50"
            >
              <span>🧘</span> Chair Yoga
            </button>
            <button
              onClick={() => handleItemClick('calendar-poster')}
              className="p-3 rounded-2xl bg-white border text-left flex items-center gap-2 hover:bg-amber-50"
            >
              <span>📅</span> Calendar Poster
            </button>
            <button
              onClick={() => handleItemClick('director')}
              className="p-3 rounded-2xl bg-white border text-left flex items-center gap-2 hover:bg-amber-50"
            >
              <span>🏢</span> Director Hub
            </button>
            <button
              onClick={() => handleItemClick('home-health')}
              className="p-3 rounded-2xl bg-white border text-left flex items-center gap-2 hover:bg-amber-50"
            >
              <span>🩺</span> Home Health Hub
            </button>
            <button
              onClick={() => handleItemClick('my-stuff')}
              className="p-3 rounded-2xl bg-white border text-left flex items-center gap-2 hover:bg-amber-50"
            >
              <span>📁</span> My Stuff
            </button>
            <button
              onClick={() => handleItemClick('content-library')}
              className="p-3 rounded-2xl bg-amber-100 border-2 border-amber-400 text-left flex items-center gap-2 hover:bg-amber-200"
            >
              <span>📚</span> Content Library & DB
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
