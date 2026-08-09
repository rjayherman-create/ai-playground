import React from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { Volume2, X } from 'lucide-react';

export const CaptionsBar: React.FC = () => {
  const { activeCaption, settings, isSpeaking, stopSpeaking } = useAccessibility();

  if (!settings.captions || !activeCaption) return null;

  return (
    <div
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 max-w-3xl w-[92%] bg-stone-900/95 backdrop-blur-md text-amber-200 border-2 border-amber-400 p-4 rounded-2xl shadow-2xl flex items-start gap-3.5 transition-all"
      role="status"
      aria-live="polite"
    >
      <div className="bg-amber-500/20 p-2 rounded-xl text-amber-400 shrink-0 mt-0.5">
        <Volume2 className={`w-5 h-5 ${isSpeaking ? 'animate-pulse' : ''}`} />
      </div>
      <div className="flex-1">
        <span className="text-xs uppercase font-extrabold tracking-wider text-amber-400 block mb-1">
          Spoken Aloud
        </span>
        <p className="text-base sm:text-lg font-medium text-stone-100 leading-relaxed">
          {activeCaption}
        </p>
      </div>
      <button
        onClick={stopSpeaking}
        className="text-stone-400 hover:text-white p-1 rounded-lg hover:bg-stone-800 transition-colors"
        title="Dismiss Caption"
      >
        <X className="w-5 h-5" />
      </button>
    </div>
  );
};
