import React, { useState, useEffect } from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { ArrowUp, Mic, Volume2 } from 'lucide-react';

export const FloatingSeniorHelper: React.FC<{ onOpenVoiceModal: () => void }> = ({ onOpenVoiceModal }) => {
  const { speakText } = useAccessibility();
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    speakText('Returned to the top of the page.');
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 select-none">
      {/* Floating Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="btn-senior bg-stone-900/90 backdrop-blur-md text-amber-300 hover:bg-black p-3.5 rounded-full shadow-2xl border-2 border-amber-400 flex items-center gap-2 text-xs font-black animate-in fade-in slide-in-from-bottom duration-300 hover:scale-110 transition-transform"
          title="Scroll back to top of the page"
        >
          <ArrowUp className="w-5 h-5 text-amber-300" />
          <span className="hidden sm:inline">Top of Page</span>
        </button>
      )}

      {/* Floating Quick Voice Access Pill */}
      <button
        onClick={onOpenVoiceModal}
        className="bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white p-3.5 sm:px-5 sm:py-3.5 rounded-full shadow-2xl ring-4 ring-emerald-300/60 border-2 border-white flex items-center gap-2.5 font-black text-sm sm:text-base hover:scale-105 transition-transform"
        title="Click to speak your thoughts naturally"
      >
        <span className="text-xl sm:text-2xl animate-pulse">🎤</span>
        <span className="hidden sm:inline">JUST TALK TO ME</span>
      </button>
    </div>
  );
};
