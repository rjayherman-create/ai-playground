import React from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { Type, Eye, Volume2, Subtitles, ZapOff, RotateCcw, Tv } from 'lucide-react';

export const AccessibilityBar: React.FC = () => {
  const {
    settings,
    setFontSize,
    toggleHighContrast,
    toggleWarmSepia,
    toggleTvMode,
    toggleReadAloud,
    toggleCaptions,
    toggleReduceMotion,
    speakText,
    stopSpeaking,
    isSpeaking
  } = useAccessibility();

  return (
    <div
      className="accessibility-toolbar bg-stone-900 text-stone-100 px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm border-b border-stone-800 flex flex-wrap items-center justify-between gap-2 select-none"
      role="region"
      aria-label="Accessibility Controls"
    >
      <div className="flex items-center gap-1.5 sm:gap-2">
        <span className="text-amber-300 font-bold flex items-center gap-1 text-[11px] sm:text-xs uppercase tracking-wider">
          <Eye className="w-3.5 h-3.5" /> Reading:
        </span>
        
        {/* Font Size Options */}
        <div className="flex items-center bg-stone-800 rounded-lg p-0.5 border border-stone-700">
          <button
            onClick={() => setFontSize('normal')}
            className={`px-2.5 py-1 rounded text-xs font-semibold transition-all ${
              settings.fontSize === 'normal'
                ? 'bg-amber-400 text-stone-950 shadow'
                : 'text-stone-300 hover:text-white'
            }`}
            title="Normal Text Size (100%)"
          >
            Normal (A)
          </button>
          <button
            onClick={() => setFontSize('large')}
            className={`px-3 py-1 rounded text-sm font-bold transition-all ${
              settings.fontSize === 'large'
                ? 'bg-amber-400 text-stone-950 shadow'
                : 'text-stone-300 hover:text-white'
            }`}
            title="Large Text Size (125% - Recommended for Seniors)"
          >
            Large (A+)
          </button>
          <button
            onClick={() => setFontSize('extra-large')}
            className={`px-3 py-1 rounded text-base font-extrabold transition-all ${
              settings.fontSize === 'extra-large'
                ? 'bg-amber-400 text-stone-950 shadow'
                : 'text-stone-300 hover:text-white'
            }`}
            title="Extra Large Text Size (150%)"
          >
            Extra Large (A++)
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {/* Warm Reading Comfort Mode */}
        <button
          onClick={toggleWarmSepia}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all border ${
            settings.warmSepia
              ? 'bg-amber-100 text-stone-950 border-amber-300 shadow-sm font-black'
              : 'bg-stone-800 text-stone-200 border-stone-700 hover:bg-stone-700'
          }`}
          title="Toggle Warm Amber / Sepia gentle background for relaxing reading"
        >
          <span>📜 {settings.warmSepia ? 'Reading Comfort: Warm Sepia ON' : 'Warm Reading Comfort'}</span>
        </button>

        {/* High Contrast */}
        <button
          onClick={toggleHighContrast}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all border ${
            settings.highContrast
              ? 'bg-yellow-400 text-black border-yellow-300 shadow-sm font-black'
              : 'bg-stone-800 text-stone-200 border-stone-700 hover:bg-stone-700'
          }`}
          title="Toggle High Contrast for maximum visibility"
        >
          <Eye className="w-3.5 h-3.5" />
          {settings.highContrast ? 'High Contrast: ON' : 'High Contrast'}
        </button>

        {/* Smart TV Mode */}
        <button
          onClick={toggleTvMode}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all border ${
            settings.isTvMode
              ? 'bg-amber-400 text-stone-950 border-amber-300 shadow-sm font-black'
              : 'bg-stone-800 text-stone-200 border-stone-700 hover:bg-stone-700'
          }`}
          title="Toggle Smart TV Mode with Remote D-Pad Navigation & Big Screen Display"
        >
          <Tv className="w-3.5 h-3.5" />
          {settings.isTvMode ? '📺 TV Mode: ON' : '📺 TV Mode'}
        </button>

        {/* Read Page Aloud */}
        <button
          onClick={() => {
            if (isSpeaking) {
              stopSpeaking();
            } else {
              speakText('Welcome to AI Playground. Discover, create, remember, and play together through guided activities, games, and memories.');
            }
          }}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all border ${
            isSpeaking
              ? 'bg-emerald-500 text-white border-emerald-400 animate-pulse'
              : 'bg-stone-800 text-stone-200 border-stone-700 hover:bg-stone-700'
          }`}
          title="Listen to this page spoken aloud in a friendly voice"
        >
          <Volume2 className="w-3.5 h-3.5" />
          {isSpeaking ? 'Stop Reading' : 'Read This Page to Me'}
        </button>

        {/* Captions */}
        <button
          onClick={toggleCaptions}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all border ${
            settings.captions
              ? 'bg-amber-500 text-stone-950 border-amber-400'
              : 'bg-stone-800 text-stone-300 border-stone-700'
          }`}
          title="Show text subtitles when listening"
        >
          <Subtitles className="w-3.5 h-3.5" />
          {settings.captions ? 'Captions: ON' : 'Captions'}
        </button>

        {/* Reduce Motion */}
        <button
          onClick={toggleReduceMotion}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all border ${
            settings.reduceMotion
              ? 'bg-blue-400 text-stone-950 border-blue-300'
              : 'bg-stone-800 text-stone-300 border-stone-700'
          }`}
          title="Reduce animations and transitions"
        >
          <ZapOff className="w-3.5 h-3.5" />
          {settings.reduceMotion ? 'Reduce Motion: ON' : 'Reduce Motion'}
        </button>
      </div>
    </div>
  );
};
