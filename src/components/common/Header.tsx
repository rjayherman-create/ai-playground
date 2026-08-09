import React, { useState } from 'react';
import {
  Sparkles,
  Mic,
  Users,
  Heart,
  ShieldCheck,
  Video,
  FolderHeart,
  Calendar,
  HelpCircle,
  BookOpen,
  Stethoscope,
  Settings,
  Newspaper,
  Music,
  Tv,
  ChevronDown,
  Menu,
  X,
  Compass,
  Film,
  Radio,
  Image,
  Award
} from 'lucide-react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { storage } from '../../services/storage';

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
  const { speakText, settings, setFontSize, toggleHighContrast, toggleWarmSepia } = useAccessibility();
  const profile = storage.getProfile();

  // Dropdown states
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleDropdown = (id: string) => {
    setOpenDropdown(openDropdown === id ? null : id);
  };

  const handleItemClick = (viewId: string) => {
    onNavigate(viewId);
    setOpenDropdown(null);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="bg-white/95 backdrop-blur-md border-b-2 border-[#E8DFC8] sticky top-0 z-40 shadow-warm-sm select-none">
      {/* Top Main Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-4">
        {/* Brand Logo & Tagline */}
        <div
          onClick={() => handleItemClick('home')}
          className="flex items-center gap-3.5 cursor-pointer group"
          title="AI Playground Home"
        >
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-400 text-stone-950 flex items-center justify-center font-extrabold text-2xl shadow-warm-md group-hover:scale-105 transition-transform">
            ✨
          </div>
          <div>
            <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-navy-950 font-sans">
              AI PLAYGROUND
            </span>
            <p className="text-xs sm:text-sm font-serif italic text-stone-600 font-semibold tracking-wide">
              “Discover. Create. Remember. Play.”
            </p>
          </div>
        </div>

        {/* Right: Quick Accessibility + 3 Account Types Switcher + JUST TALK TO ME */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Quick Font Size Switcher */}
          <div className="hidden sm:flex items-center gap-1 bg-stone-100 p-1 rounded-2xl border border-stone-300">
            <button
              onClick={() => setFontSize('normal')}
              className={`px-2.5 py-1 rounded-xl text-xs font-black transition-all ${
                settings.fontSize === 'normal' ? 'bg-navy-950 text-white shadow-sm' : 'text-stone-700 hover:bg-stone-200'
              }`}
              title="Standard Font Size"
            >
              A
            </button>
            <button
              onClick={() => setFontSize('large')}
              className={`px-2.5 py-1 rounded-xl text-xs font-black transition-all ${
                settings.fontSize === 'large' ? 'bg-navy-950 text-white shadow-sm' : 'text-stone-700 hover:bg-stone-200'
              }`}
              title="Large Senior-Friendly Font Size"
            >
              A+
            </button>
            <button
              onClick={() => setFontSize('extra-large')}
              className={`px-2.5 py-1 rounded-xl text-xs font-black transition-all ${
                settings.fontSize === 'extra-large' ? 'bg-navy-950 text-white shadow-sm' : 'text-stone-700 hover:bg-stone-200'
              }`}
              title="Extra-Large Magnified Font Size"
            >
              A++
            </button>
          </div>

          {/* Quick Reading Comfort Mode */}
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

          {/* Quick High Contrast Toggle */}
          <button
            onClick={toggleHighContrast}
            className={`btn-senior text-xs font-black px-3 py-1.5 border-2 transition-all ${
              settings.highContrast
                ? 'bg-amber-400 text-stone-950 border-amber-500 shadow-md ring-2 ring-amber-300'
                : 'bg-stone-100 text-stone-800 border-stone-300 hover:bg-stone-200'
            }`}
            title="Toggle High-Contrast Yellow on Dark/Gold mode"
          >
            <span>🌓 Contrast</span>
          </button>

          {onOpenAccountSetup && (
            <button
              onClick={onOpenAccountSetup}
              className="btn-senior bg-stone-100 text-navy-950 border-2 border-stone-300 hover:bg-amber-100 text-xs sm:text-sm font-black flex items-center gap-1.5 shadow-sm"
              title="Switch between Activity Director, Home Healthcare, and Individual Senior"
            >
              <Settings className="w-4 h-4 text-amber-700" />
              <span className="hidden lg:inline">3 Account Types</span>
              <span className="lg:hidden">Accounts</span>
            </button>
          )}

          {/* Persistent JUST TALK TO ME Button */}
          <button
            onClick={onOpenVoiceModal}
            className="btn-senior-lg bg-gradient-to-r from-emerald-600 to-emerald-700 text-white hover:from-emerald-700 hover:to-emerald-800 shadow-warm-md hover:shadow-warm-lg ring-4 ring-emerald-200/60"
            title="Click to speak your thoughts or questions naturally"
          >
            <span className="text-2xl">🎤</span>
            <span className="text-base sm:text-xl font-extrabold tracking-wider">
              JUST TALK TO ME
            </span>
          </button>
        </div>
      </div>

      {/* Clean 5-Pillar Navigation Bar */}
      <nav className="border-t border-[#E8DFC8] bg-stone-50/80 px-4 sm:px-6 py-2">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Desktop 5 Pillars */}
          <div className="hidden md:flex items-center gap-2">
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

            {/* Pillar 2: TV & Music Lounge (Dropdown) */}
            <div className="relative">
              <button
                onClick={() => toggleDropdown('media')}
                className={`px-4 py-2 rounded-2xl font-black text-sm transition-all flex items-center gap-1.5 ${
                  ['tv-theater', 'jukebox', 'streaming', 'music-services'].includes(currentView)
                    ? 'bg-navy-950 text-white shadow-sm'
                    : 'text-stone-700 hover:bg-amber-100 hover:text-navy-950'
                }`}
              >
                <Tv className="w-4 h-4 text-amber-600" />
                <span>📺 TV & Music Lounge</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {openDropdown === 'media' && (
                <div className="absolute top-full left-0 mt-2 w-72 bg-white rounded-3xl border-3 border-amber-400 shadow-2xl p-3 space-y-1 z-50 animate-in zoom-in-95">
                  <button
                    onClick={() => handleItemClick('streaming')}
                    className="w-full text-left p-3 rounded-2xl hover:bg-amber-50 flex items-center gap-3 transition-colors"
                  >
                    <span className="text-2xl">📺</span>
                    <div>
                      <div className="font-extrabold text-navy-950 text-sm">Netflix & Fubo TV Hub</div>
                      <div className="text-[11px] text-stone-500">Live sports, British dramas & PBS</div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleItemClick('music-services')}
                    className="w-full text-left p-3 rounded-2xl hover:bg-amber-50 flex items-center gap-3 transition-colors"
                  >
                    <span className="text-2xl">🎵</span>
                    <div>
                      <div className="font-extrabold text-navy-950 text-sm">Spotify & Pandora Hub</div>
                      <div className="text-[11px] text-stone-500">Sinatra, Big Band & sleep sounds</div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleItemClick('tv-theater')}
                    className="w-full text-left p-3 rounded-2xl hover:bg-amber-50 flex items-center gap-3 transition-colors"
                  >
                    <span className="text-2xl">🎬</span>
                    <div>
                      <div className="font-extrabold text-navy-950 text-sm">Classic TV Theater</div>
                      <div className="text-[11px] text-stone-500">Beverly Hillbillies, Yellowstone & Audrey Hepburn</div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleItemClick('jukebox')}
                    className="w-full text-left p-3 rounded-2xl hover:bg-amber-50 flex items-center gap-3 transition-colors"
                  >
                    <span className="text-2xl">📻</span>
                    <div>
                      <div className="font-extrabold text-navy-950 text-sm">Vintage Golden Jukebox</div>
                      <div className="text-[11px] text-stone-500">Motown soul & lyric memory games</div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleItemClick('karaoke')}
                    className="w-full text-left p-3 rounded-2xl hover:bg-emerald-50 flex items-center gap-3 transition-colors border-t border-stone-100"
                  >
                    <span className="text-2xl">🎤</span>
                    <div>
                      <div className="font-extrabold text-emerald-950 text-sm">Golden Standards Karaoke</div>
                      <div className="text-[11px] text-emerald-700">100% Royalty-Free sing-alongs (Take Me Out to the Ball Game)</div>
                    </div>
                  </button>
                </div>
              )}
            </div>

            {/* Pillar 3: Heirloom Frame & Family (Dropdown) */}
            <div className="relative">
              <button
                onClick={() => toggleDropdown('family')}
                className={`px-4 py-2 rounded-2xl font-black text-sm transition-all flex items-center gap-1.5 ${
                  ['aura-slideshow', 'scrapbook', 'family', 'aura-upload'].includes(currentView)
                    ? 'bg-navy-950 text-white shadow-sm'
                    : 'text-stone-700 hover:bg-amber-100 hover:text-navy-950'
                }`}
              >
                <Heart className="w-4 h-4 text-rose-500" />
                <span>🖼️ Heirloom Frame & Family</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {openDropdown === 'family' && (
                <div className="absolute top-full left-0 mt-2 w-72 bg-white rounded-3xl border-3 border-amber-400 shadow-2xl p-3 space-y-1 z-50 animate-in zoom-in-95">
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
                    onClick={() => handleItemClick('scrapbook')}
                    className="w-full text-left p-3 rounded-2xl hover:bg-amber-50 flex items-center gap-3 transition-colors"
                  >
                    <span className="text-2xl">🎨</span>
                    <div>
                      <div className="font-extrabold text-navy-950 text-sm">Heirloom Scrapbook Studio</div>
                      <div className="text-[11px] text-stone-500">Sticker toolbox & printable PDF album</div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleItemClick('family')}
                    className="w-full text-left p-3 rounded-2xl hover:bg-amber-50 flex items-center gap-3 transition-colors"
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

            {/* Pillar 4: Morning Gazette & Wellness */}
            <div className="relative">
              <button
                onClick={() => toggleDropdown('wellness')}
                className={`px-4 py-2 rounded-2xl font-black text-sm transition-all flex items-center gap-1.5 ${
                  ['gazette', 'exercise', 'media-club'].includes(currentView)
                    ? 'bg-navy-950 text-white shadow-sm'
                    : 'text-stone-700 hover:bg-amber-100 hover:text-navy-950'
                }`}
              >
                <Newspaper className="w-4 h-4 text-emerald-600" />
                <span>📰 Gazette & Movement</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {openDropdown === 'wellness' && (
                <div className="absolute top-full left-0 mt-2 w-72 bg-white rounded-3xl border-3 border-amber-400 shadow-2xl p-3 space-y-1 z-50 animate-in zoom-in-95">
                  <button
                    onClick={() => handleItemClick('gazette')}
                    className="w-full text-left p-3 rounded-2xl hover:bg-amber-50 flex items-center gap-3 transition-colors"
                  >
                    <span className="text-2xl">📰</span>
                    <div>
                      <div className="font-extrabold text-navy-950 text-sm">The Daily Gazette</div>
                      <div className="text-[11px] text-stone-500">Top headlines, local weather & sports</div>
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
                    onClick={() => handleItemClick('lounge-tv')}
                    className="w-full text-left p-3 rounded-2xl hover:bg-purple-50 flex items-center gap-3 transition-colors border-t border-stone-100"
                  >
                    <span className="text-2xl">📺</span>
                    <div>
                      <div className="font-extrabold text-purple-950 text-sm">Day Room TV Auto-Pilot</div>
                      <div className="text-[11px] text-purple-700">Hands-free ambient community channel</div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleItemClick('media-club')}
                    className="w-full text-left p-3 rounded-2xl hover:bg-amber-50 flex items-center gap-3 transition-colors"
                  >
                    <span className="text-2xl">📚</span>
                    <div>
                      <div className="font-extrabold text-navy-950 text-sm">Books & TV Discussion Club</div>
                      <div className="text-[11px] text-stone-500">To Kill a Mockingbird & PBS shows</div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleItemClick('games')}
                    className="w-full text-left p-3 rounded-2xl hover:bg-amber-50 flex items-center gap-3 transition-colors border-t border-stone-100"
                  >
                    <span className="text-2xl">♟️</span>
                    <div>
                      <div className="font-extrabold text-navy-950 text-sm">Chess, Checkers & Games</div>
                      <div className="text-[11px] text-stone-500">100% Public domain board games</div>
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
                    onClick={() => handleItemClick('printables')}
                    className="w-full text-left p-3 rounded-2xl hover:bg-emerald-50 flex items-center gap-3 transition-colors border-t border-stone-100"
                  >
                    <span className="text-2xl">🖨️</span>
                    <div>
                      <div className="font-extrabold text-emerald-950 text-sm">Printable Word Searches & Puzzles</div>
                      <div className="text-[11px] text-emerald-700">Large-print crosswords, quizzes & coloring sheets</div>
                    </div>
                  </button>
                </div>
              )}
            </div>

            {/* Pillar 5: 3 Account Roles (Director / Home Health / Individual) */}
            <div className="relative">
              <button
                onClick={() => toggleDropdown('roles')}
                className={`px-4 py-2 rounded-2xl font-black text-sm transition-all flex items-center gap-1.5 ${
                  ['director', 'home-health', 'individual'].includes(currentView)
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
                    onClick={() => handleItemClick('home-health')}
                    className="w-full text-left p-3 rounded-2xl hover:bg-sky-50 flex items-center gap-3 transition-colors"
                  >
                    <span className="text-2xl">🩺</span>
                    <div>
                      <div className="font-extrabold text-navy-950 text-sm">Home Healthcare & Caregivers</div>
                      <div className="text-[11px] text-stone-500">1-on-1 visits & family summary emails</div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleItemClick('individual')}
                    className="w-full text-left p-3 rounded-2xl hover:bg-emerald-50 flex items-center gap-3 transition-colors"
                  >
                    <span className="text-2xl">🏡</span>
                    <div>
                      <div className="font-extrabold text-navy-950 text-sm">Individual Senior Experience</div>
                      <div className="text-[11px] text-stone-500">Voice hub & daily fun picker</div>
                    </div>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Quick Right Shortcuts: Safety & My Stuff */}
          <div className="hidden md:flex items-center gap-2">
            <button
              onClick={() => handleItemClick('safety')}
              className={`px-3 py-1.5 rounded-xl font-bold text-xs transition-all flex items-center gap-1 ${
                currentView === 'safety' ? 'bg-amber-400 text-stone-950' : 'text-stone-600 hover:bg-stone-200'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
              <span>Stay Safe</span>
            </button>

            <button
              onClick={() => handleItemClick('my-stuff')}
              className={`px-3 py-1.5 rounded-xl font-bold text-xs transition-all flex items-center gap-1 ${
                currentView === 'my-stuff' ? 'bg-amber-400 text-stone-950' : 'text-stone-600 hover:bg-stone-200'
              }`}
            >
              <FolderHeart className="w-3.5 h-3.5 text-rose-600" />
              <span>My Stuff</span>
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="md:hidden flex items-center justify-between w-full">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="btn-senior bg-white text-stone-950 border-2 border-stone-300 font-extrabold text-xs flex items-center gap-2"
            >
              {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              <span>{isMobileMenuOpen ? 'Close Menu' : '☰ Explore All Areas'}</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                onClick={() => handleItemClick('my-stuff')}
                className="text-xs font-bold text-stone-700 bg-stone-100 px-3 py-1.5 rounded-xl border"
              >
                My Stuff
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {isMobileMenuOpen && (
          <div className="md:hidden pt-3 pb-2 space-y-2 border-t border-stone-200 mt-2 animate-in slide-in-from-top duration-200">
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => handleItemClick('home')}
                className="p-3 rounded-2xl bg-white border text-left font-extrabold text-xs text-navy-950 flex items-center gap-2"
              >
                <span>🏠</span> Home
              </button>
              <button
                onClick={() => handleItemClick('streaming')}
                className="p-3 rounded-2xl bg-white border text-left font-extrabold text-xs text-navy-950 flex items-center gap-2"
              >
                <span>📺</span> Netflix & Fubo
              </button>
              <button
                onClick={() => handleItemClick('music-services')}
                className="p-3 rounded-2xl bg-white border text-left font-extrabold text-xs text-navy-950 flex items-center gap-2"
              >
                <span>🎵</span> Spotify & Pandora
              </button>
              <button
                onClick={() => handleItemClick('tv-theater')}
                className="p-3 rounded-2xl bg-white border text-left font-extrabold text-xs text-navy-950 flex items-center gap-2"
              >
                <span>🎬</span> Classic TV
              </button>
              <button
                onClick={() => handleItemClick('jukebox')}
                className="p-3 rounded-2xl bg-white border text-left font-extrabold text-xs text-navy-950 flex items-center gap-2"
              >
                <span>📻</span> Vintage Jukebox
              </button>
              <button
                onClick={() => handleItemClick('aura-slideshow')}
                className="p-3 rounded-2xl bg-white border text-left font-extrabold text-xs text-navy-950 flex items-center gap-2"
              >
                <span>🖼️</span> Living Frame
              </button>
              <button
                onClick={() => handleItemClick('scrapbook')}
                className="p-3 rounded-2xl bg-white border text-left font-extrabold text-xs text-navy-950 flex items-center gap-2"
              >
                <span>🎨</span> Scrapbook
              </button>
              <button
                onClick={() => handleItemClick('gazette')}
                className="p-3 rounded-2xl bg-white border text-left font-extrabold text-xs text-navy-950 flex items-center gap-2"
              >
                <span>📰</span> Gazette
              </button>
              <button
                onClick={() => handleItemClick('exercise')}
                className="p-3 rounded-2xl bg-white border text-left font-extrabold text-xs text-navy-950 flex items-center gap-2"
              >
                <span>🧘</span> Movement
              </button>
              <button
                onClick={() => handleItemClick('director')}
                className="p-3 rounded-2xl bg-amber-50 border border-amber-300 text-left font-extrabold text-xs text-navy-950 flex items-center gap-2"
              >
                <span>🏢</span> Director Hub
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
