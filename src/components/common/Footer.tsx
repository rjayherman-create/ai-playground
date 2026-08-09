import React from 'react';
import { Heart, ShieldCheck, Sparkles, Phone, Mail } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-navy-950 text-stone-300 border-t-4 border-amber-400 mt-20 select-none">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8 text-sm">
        {/* Column 1: Brand & Philosophy */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-amber-400 text-navy-950 flex items-center justify-center font-bold text-lg">
              ✨
            </div>
            <span className="text-xl font-extrabold text-white font-sans">
              AI PLAYGROUND
            </span>
          </div>
          <p className="font-serif italic text-amber-200 text-sm font-semibold">
            “Discover. Create. Remember. Play.”
          </p>
          <p className="text-stone-400 text-xs leading-relaxed">
            AI Playground empowers older adults, families, and senior living communities to enjoy, create, and safely play with modern AI without confusing technical jargon.
          </p>
        </div>

        {/* Column 2: Commercial & Communities */}
        <div className="space-y-2">
          <h4 className="text-sm font-extrabold uppercase tracking-wider text-amber-400">
            For Senior Communities
          </h4>
          <ul className="space-y-2 text-xs">
            <li>
              <button onClick={() => onNavigate('director-sales')} className="hover:text-amber-300 transition-colors text-left font-bold">
                Activity Directors Overview
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('director')} className="hover:text-amber-300 transition-colors text-left">
                Start a 30-Minute Group Session
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('director')} className="hover:text-amber-300 transition-colors text-left">
                Printable Activity Guides
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('pricing')} className="hover:text-amber-300 transition-colors text-left">
                Community & Multi-Location Plans
              </button>
            </li>
          </ul>
        </div>

        {/* Column 3: Families & Individuals */}
        <div className="space-y-2">
          <h4 className="text-sm font-extrabold uppercase tracking-wider text-amber-400">
            Experiences
          </h4>
          <ul className="space-y-2 text-xs">
            <li>
              <button onClick={() => onNavigate('individual')} className="hover:text-amber-300 transition-colors text-left">
                Individual Senior Hub
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('family')} className="hover:text-amber-300 transition-colors text-left">
                Our Family Story & Recipes
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('intro')} className="hover:text-amber-300 transition-colors text-left">
                5 Intro Lessons (Meet AI)
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('safety')} className="hover:text-amber-300 transition-colors text-left text-amber-200 font-bold">
                🛡️ Scam Detective & Safety
              </button>
            </li>
          </ul>
        </div>

        {/* Column 4: Golden Safety & Privacy */}
        <div className="space-y-3">
          <h4 className="text-sm font-extrabold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4" /> Golden Safety Rules
          </h4>
          <p className="text-xs text-stone-300 leading-relaxed">
            Never share passwords, bank accounts, or Social Security numbers with AI. We protect your privacy and preserve family memories by default.
          </p>
          <div className="pt-2 text-[11px] text-stone-400">
            © 2026 AI Playground Inc. Built with love for senior communities and families everywhere.
          </div>
        </div>
      </div>
    </footer>
  );
};
