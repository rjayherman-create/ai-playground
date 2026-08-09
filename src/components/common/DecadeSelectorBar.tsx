import React, { useState } from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { Sparkles, Disc, Radio, Music, Award } from 'lucide-react';

export type GoldenDecade = '1940s' | '1950s' | '1960s' | '1970s';

export const DecadeSelectorBar: React.FC<{
  onSelectDecade?: (decade: GoldenDecade) => void;
}> = ({ onSelectDecade }) => {
  const { speakText } = useAccessibility();
  const [selectedDecade, setSelectedDecade] = useState<GoldenDecade>(() => {
    const saved = localStorage.getItem('ai_playground_selected_decade');
    return (saved as GoldenDecade) || '1960s';
  });

  const decades: { id: GoldenDecade; label: string; icon: string; subtitle: string; bgClass: string }[] = [
    { id: '1940s', label: '1940s Swing & Big Band', icon: '🎷', subtitle: 'Glenn Miller, Casablanca & Sinatra', bgClass: 'from-amber-600 to-amber-700' },
    { id: '1950s', label: '1950s Rock & Chevy Fins', icon: '📻', subtitle: 'Elvis, I Love Lucy & 15¢ Milkshakes', bgClass: 'from-rose-600 to-rose-700' },
    { id: '1960s', label: '1960s Motown & Beatles', icon: '🎸', subtitle: 'The Supremes, Apollo 11 & Woodstock', bgClass: 'from-indigo-600 to-purple-700' },
    { id: '1970s', label: '1970s Golden Vinyl & Folk', icon: '🪩', subtitle: 'Simon & Garfunkel, M*A*S*H & Disco', bgClass: 'from-emerald-600 to-teal-700' }
  ];

  const handlePickDecade = (d: GoldenDecade) => {
    setSelectedDecade(d);
    localStorage.setItem('ai_playground_selected_decade', d);
    speakText(`Switched your era to the ${d}! All music, trivia, and stories are now tailored to your favorite youth memories.`);
    if (onSelectDecade) onSelectDecade(d);
  };

  return (
    <div className="card-senior border-2 border-amber-300 bg-[#FAF6EE] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 shadow-sm select-none">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-amber-500 text-stone-950 flex items-center justify-center text-xl font-bold">
          ⏳
        </div>
        <div>
          <span className="text-[10px] font-black uppercase text-amber-900 tracking-wider">
            Choose Your Nostalgia Era:
          </span>
          <div className="font-extrabold text-navy-950 text-sm sm:text-base">
            Currently Set to: {selectedDecade} Memories
          </div>
        </div>
      </div>

      {/* 4 Decade Chips */}
      <div className="flex flex-wrap gap-2">
        {decades.map((tab) => {
          const isSelected = selectedDecade === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => handlePickDecade(tab.id)}
              className={`px-3.5 py-1.5 rounded-2xl text-xs sm:text-sm font-black transition-all flex items-center gap-1.5 ${
                isSelected
                  ? 'bg-navy-950 text-white shadow-md scale-105 ring-2 ring-amber-400'
                  : 'bg-white text-stone-700 border hover:bg-amber-100'
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.id}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
