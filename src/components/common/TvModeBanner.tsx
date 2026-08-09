import React, { useState, useEffect } from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { Tv, Maximize2, Minimize2, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, CornerDownLeft, Sparkles, X } from 'lucide-react';

export const TvModeBanner: React.FC<{
  isTvMode: boolean;
  onToggleTvMode: () => void;
}> = ({ isTvMode, onToggleTvMode }) => {
  const { speakText } = useAccessibility();
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showHelperHint, setShowHelperHint] = useState(true);

  // Sync fullscreen state
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.warn('Could not enter fullscreen mode:', err);
      });
      setIsFullscreen(true);
      speakText('Full screen TV mode activated.');
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
      setIsFullscreen(false);
      speakText('Exited full screen mode.');
    }
  };

  return (
    <>
      {/* Floating On-Screen TV Remote Guide Bar when TV Mode is Active */}
      {isTvMode && showHelperHint && (
        <div className="fixed bottom-4 left-4 z-50 bg-[#090D16]/95 backdrop-blur-md border-3 border-amber-400 text-white px-4 py-2.5 rounded-2xl shadow-2xl flex items-center gap-3 text-xs sm:text-sm font-sans select-none animate-in slide-in-from-bottom duration-300">
          <div className="flex items-center gap-1.5 font-bold text-amber-300">
            <Tv className="w-4 h-4 text-amber-400" />
            <span>TV Remote Mode Active:</span>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-stone-200">
            <span className="bg-stone-800 px-2 py-0.5 rounded-md border border-stone-600 font-mono text-xs">
              ⬆️ ⬇️ ⬅️ ➡️ Arrows
            </span>
            <span>Move</span>
            <span className="bg-stone-800 px-2 py-0.5 rounded-md border border-stone-600 font-mono text-xs">
              [OK / Enter]
            </span>
            <span>Select</span>
            <span className="bg-stone-800 px-2 py-0.5 rounded-md border border-stone-600 font-mono text-xs">
              [ESC / Back]
            </span>
            <span>Go Back</span>
          </div>

          <button
            onClick={toggleFullscreen}
            className="btn-senior bg-amber-500 hover:bg-amber-400 text-stone-950 px-3 py-1 text-xs font-black rounded-xl"
            title="Toggle full screen"
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            <span>{isFullscreen ? 'Exit Fullscreen' : 'Full Screen'}</span>
          </button>

          <button
            onClick={() => setShowHelperHint(false)}
            className="text-stone-400 hover:text-white p-1"
            title="Dismiss helper"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </>
  );
};
