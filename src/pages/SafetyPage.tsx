import React, { useState } from 'react';
import { ScamDetectiveTool } from '../components/safety/ScamDetectiveTool';
import { AiOrRealGame } from '../components/safety/AiOrRealGame';
import { ShieldCheck, AlertTriangle, Lock, PhoneCall, HelpCircle, ArrowRight } from 'lucide-react';

interface SafetyPageProps {
  onSelectActivitySlug: (slug: string) => void;
}

export const SafetyPage: React.FC<SafetyPageProps> = ({ onSelectActivitySlug }) => {
  const [activeTab, setActiveTab] = useState<'scam_detective' | 'ai_or_real' | 'grandchild_call' | 'rules'>('scam_detective');

  const goldenRules = [
    { title: 'Rule 1: Never Share Sensitive Secrets with AI', desc: 'Never type or speak your passwords, bank PINs, Social Security numbers, or one-time verification codes.', icon: '🔒' },
    { title: 'Rule 2: AI Can Make Mistakes (Hallucinations)', desc: 'AI is a helpful assistant, but it can get dates or facts wrong. Always consult your real doctor for medical advice.', icon: '⚠️' },
    { title: 'Rule 3: Beware of Emergency Voice & Text Scams', desc: 'Scammers can easily clone voices or spoof caller IDs. If a caller asks for money or gift cards, hang up and call family directly.', icon: '📞' },
    { title: 'Rule 4: Establish a Family Safe Word', desc: 'Pick a private family codeword with your children and grandchildren (like "Blueberry Pancakes") to verify genuine emergencies.', icon: '🛡️' }
  ];

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 space-y-10 select-none">
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 border border-amber-300 text-stone-900 font-extrabold text-xs">
          🛡️ Stay Safe with AI
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-navy-950">
          Smart, Safe & Confident AI
        </h1>
        <p className="text-stone-600 text-base sm:text-lg max-w-2xl mx-auto font-medium">
          Learn how to enjoy modern AI while keeping your privacy, family memories, and finances 100% secure.
        </p>
      </div>

      {/* Safety Sub-Navigation Tabs */}
      <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2">
        {[
          { id: 'scam_detective', label: '🛡️ Scam Detective Tool' },
          { id: 'ai_or_real', label: '🔍 AI or Real? Game' },
          { id: 'grandchild_call', label: '📞 Fake Grandchild Call Lesson' },
          { id: 'rules', label: '🔒 Golden Safety Rules' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold whitespace-nowrap transition-all ${
              activeTab === tab.id
                ? 'bg-navy-950 text-white shadow-warm-sm scale-105'
                : 'bg-white text-stone-700 border border-stone-300 hover:bg-amber-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab 1: Scam Detective Tool */}
      {activeTab === 'scam_detective' && (
        <ScamDetectiveTool />
      )}

      {/* Tab 2: AI or Real Game */}
      {activeTab === 'ai_or_real' && (
        <AiOrRealGame />
      )}

      {/* Tab 3: Fake Grandchild Call Lesson */}
      {activeTab === 'grandchild_call' && (
        <div className="card-senior border-4 border-amber-400 bg-white p-6 sm:p-10 space-y-6 max-w-3xl mx-auto shadow-warm-xl">
          <div className="flex items-center gap-3 border-b pb-4 border-amber-200">
            <span className="text-4xl">📞</span>
            <div>
              <h3 className="text-2xl font-black text-navy-950">
                The Fake Grandchild Phone Call: What to Do
              </h3>
              <p className="text-stone-600 text-xs sm:text-sm">
                How scammers use 5 seconds of audio to imitate family members.
              </p>
            </div>
          </div>

          <div className="bg-red-50 p-6 rounded-3xl border-2 border-red-300 space-y-2">
            <span className="text-xs uppercase font-black text-red-800">
              The Scenario:
            </span>
            <p className="font-serif italic text-navy-950 text-base sm:text-lg">
              “Grandpa, I’ve been arrested after a car accident. Please don’t tell Mom! I need $2,000 bail money right now via gift cards or wire transfer.”
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="font-extrabold uppercase text-xs tracking-wider text-stone-700">
              The 4 Action Steps:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
              <div className="bg-stone-50 p-4 rounded-2xl border font-bold">
                1. STOP & TAKE A DEEP BREATH <br />
                <span className="text-stone-600 font-normal">Scammers rely on panic to stop you from thinking clearly.</span>
              </div>
              <div className="bg-stone-50 p-4 rounded-2xl border font-bold">
                2. HANG UP THE PHONE <br />
                <span className="text-stone-600 font-normal">Do not worry about being polite to an emergency caller.</span>
              </div>
              <div className="bg-stone-50 p-4 rounded-2xl border font-bold">
                3. CALL YOUR FAMILY DIRECTLY <br />
                <span className="text-stone-600 font-normal">Call the number you already have saved in your contacts list.</span>
              </div>
              <div className="bg-stone-50 p-4 rounded-2xl border font-bold">
                4. USE A FAMILY SAFE WORD <br />
                <span className="text-stone-600 font-normal">Ask for your family's secret verification codeword.</span>
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-4 border-t">
            <button
              onClick={() => onSelectActivitySlug('fake-grandchild-call')}
              className="btn-senior-lg bg-emerald-700 text-white hover:bg-emerald-800"
            >
              Practice Fake Grandchild Scenario <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* Tab 4: Golden Rules Grid */}
      {activeTab === 'rules' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {goldenRules.map((r, idx) => (
            <div key={idx} className="card-senior p-6 space-y-2 bg-white">
              <span className="text-4xl">{r.icon}</span>
              <h3 className="text-xl font-extrabold text-navy-950 mt-2">
                {r.title}
              </h3>
              <p className="text-sm text-stone-600 leading-relaxed font-medium">
                {r.desc}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
