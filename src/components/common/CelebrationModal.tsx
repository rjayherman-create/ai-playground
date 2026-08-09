import React, { useEffect } from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { Sparkles, Trophy, Star, Heart, CheckCircle2, Award, X } from 'lucide-react';

interface CelebrationModalProps {
  isOpen: boolean;
  title: string;
  subtitle: string;
  badgeName: string;
  onClose: () => void;
  onContinue: () => void;
}

export const CelebrationModal: React.FC<CelebrationModalProps> = ({
  isOpen,
  title,
  subtitle,
  badgeName,
  onClose,
  onContinue
}) => {
  const { speakText } = useAccessibility();

  useEffect(() => {
    if (isOpen) {
      speakText(`Congratulations! ${title}. ${subtitle}`);
    }
  }, [isOpen, title, subtitle]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-md flex items-center justify-center p-4 select-none animate-in fade-in duration-300">
      <div className="card-senior max-w-lg w-full bg-gradient-to-b from-amber-50 via-white to-amber-100 border-4 border-amber-400 p-8 sm:p-10 text-center space-y-6 shadow-2xl animate-in zoom-in-95 relative overflow-hidden">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-stone-400 hover:text-stone-700 p-1.5 rounded-full hover:bg-stone-100"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Confetti / Trophy Badge */}
        <div className="relative inline-block">
          <div className="w-24 h-24 rounded-3xl bg-gradient-to-tr from-amber-500 to-yellow-400 text-stone-950 flex items-center justify-center text-5xl font-bold shadow-xl mx-auto border-4 border-white animate-bounce">
            🏆
          </div>
          <span className="absolute -top-2 -right-2 text-3xl animate-spin">
            ✨
          </span>
          <span className="absolute -bottom-2 -left-2 text-2xl">
            🌟
          </span>
        </div>

        {/* Celebration Title */}
        <div className="space-y-2">
          <span className="text-xs font-black uppercase tracking-widest text-amber-900 bg-amber-200 px-3 py-1 rounded-full border border-amber-400">
            {badgeName}
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-navy-950 font-serif leading-tight">
            {title}
          </h2>
          <p className="text-base sm:text-lg font-serif italic text-stone-700 leading-relaxed">
            “{subtitle}”
          </p>
        </div>

        {/* Action Buttons */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={onContinue}
            className="btn-senior-lg bg-emerald-700 hover:bg-emerald-800 text-white font-black text-lg px-8 shadow-warm-md w-full sm:w-auto"
          >
            🌟 Keep Exploring!
          </button>
          <button
            onClick={onClose}
            className="btn-senior bg-stone-100 hover:bg-stone-200 text-stone-800 text-sm font-bold w-full sm:w-auto"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
