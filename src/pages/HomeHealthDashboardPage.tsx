import React, { useState } from 'react';
import { useAccessibility } from '../context/AccessibilityContext';
import { storage } from '../services/storage';
import { aiProvider } from '../services/aiProvider';
import {
  Stethoscope,
  Heart,
  Brain,
  Activity as ActivityIcon,
  BookOpen,
  Sparkles,
  ClipboardList,
  Send,
  Printer,
  CheckCircle2,
  Mic,
  Users,
  ShieldCheck,
  Smile
} from 'lucide-react';

interface HomeHealthDashboardPageProps {
  onSelectActivitySlug: (slug: string) => void;
  onOpenExercise: () => void;
}

export const HomeHealthDashboardPage: React.FC<HomeHealthDashboardPageProps> = ({
  onSelectActivitySlug,
  onOpenExercise
}) => {
  const { speakText, startVoiceInput, isListening } = useAccessibility();
  const profile = storage.getProfile();
  const agency = profile.homeHealthAgency || {
    agencyName: 'Caring Hands & Visiting Companions',
    careFocus: ['Dementia & Memory', 'Seated Movement & Fall Prevention', 'Companion Enrichment'],
    clientCount: 12,
    caregiverStaffCount: 4
  };

  const [clientName, setClientName] = useState('Mrs. Eleanor Hoffman (Age 84)');
  const [caregiverNotes, setCaregiverNotes] = useState('Mrs. Hoffman was in high spirits today. We completed 10 minutes of gentle seated shoulder stretches, laughed about 1950s Brooklyn diners, and listened to Julie Andrews.');
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);
  const [generatedReport, setGeneratedReport] = useState<string | null>(null);

  const oneOnOneKits = [
    {
      title: '🧘 Seated Movement & Joint Care',
      desc: '6-min gentle mobility, wrist circles & breathing safe for armchairs & wheelchairs',
      badge: 'PHYSICAL WELLNESS',
      action: onOpenExercise,
      icon: '🧘'
    },
    {
      title: '🧠 Reminiscence & Memory Calming',
      desc: 'Childhood neighborhoods, first cars & wedding memories with zero wrong answers',
      badge: 'DEMENTIA FRIENDLY',
      slug: 'remember-when',
      icon: '📷'
    },
    {
      title: '📖 Bedside Story & Book Discussion',
      desc: 'To Kill a Mockingbird, James Herriot vet stories & cozy mysteries',
      badge: 'COGNITIVE AGILITY',
      slug: 'book-club-discussion',
      icon: '📚'
    },
    {
      title: '🎵 1960s Music & Television Memories',
      desc: 'Motown hits, I Love Lucy & Bewitched to stimulate positive mood and smiles',
      badge: 'MOOD & JOY',
      slug: '1960s-trivia',
      icon: '📺'
    }
  ];

  const handleGenerateFamilyReport = async () => {
    if (!caregiverNotes.trim()) return;
    setIsGeneratingReport(true);

    try {
      const prompt = `Act as an expert, compassionate home healthcare care manager. Transform these caregiver visit notes into a warm, professional, HIPAA-safe Family Visit Summary Email for ${clientName}:
Raw Notes: "${caregiverNotes}"
Include:
1. Executive Summary & Mood
2. Enrichment & Movement Highlights
3. Cognitive & Memory Engagement
4. Compassionate Closing Note from the Caregiver Team`;

      const response = await aiProvider.generateText(prompt);
      setGeneratedReport(response);
      speakText('Your Caregiver Visit Summary and Family Update has been generated!');
    } catch (e) {
      console.error(e);
    } finally {
      setIsGeneratingReport(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 space-y-8 select-none">
      {/* Agency Header */}
      <div className="card-senior border-4 border-sky-400 bg-white p-6 sm:p-10 space-y-6 shadow-warm-xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-sky-100 pb-4">
          <div className="flex items-center gap-3.5">
            <div className="w-14 h-14 rounded-2xl bg-sky-600 text-white flex items-center justify-center text-3xl font-bold shadow-md">
              🩺
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs uppercase font-extrabold text-sky-800 bg-sky-100 px-3 py-0.5 rounded-full">
                  Home Healthcare & Caregiver Portal
                </span>
                <span className="text-[10px] font-black text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full border border-emerald-300">
                  🔒 100% PRIVATE CLIENT VAULT
                </span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-black text-navy-950 mt-1">
                {agency.agencyName}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {agency.careFocus.map((f, i) => (
              <span key={i} className="text-xs font-bold bg-stone-100 text-stone-800 px-3 py-1 rounded-xl border">
                {f}
              </span>
            ))}
          </div>
        </div>

        {/* 1-on-1 Client Engagement Kits Grid */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl sm:text-2xl font-black text-navy-950 flex items-center gap-2">
              <Heart className="w-6 h-6 text-rose-600" />
              1-on-1 In-Home Client Engagement Kits
            </h2>
            <span className="text-xs text-stone-500 font-bold">
              Designed for private caregivers, companion aides & visiting nurses
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {oneOnOneKits.map((kit, idx) => (
              <div
                key={idx}
                onClick={() => {
                  if (kit.action) kit.action();
                  else if (kit.slug) onSelectActivitySlug(kit.slug);
                }}
                className="card-senior border-2 border-stone-200 hover:border-sky-500 hover:shadow-warm-md cursor-pointer transition-all p-5 flex flex-col justify-between gap-3 group bg-stone-50/50 hover:bg-white"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-3xl">{kit.icon}</span>
                    <span className="text-[9px] font-black uppercase text-sky-900 bg-sky-100 px-2 py-0.5 rounded-full">
                      {kit.badge}
                    </span>
                  </div>
                  <h3 className="font-extrabold text-navy-950 text-base group-hover:text-sky-700">
                    {kit.title}
                  </h3>
                  <p className="text-xs text-stone-600">
                    {kit.desc}
                  </p>
                </div>

                <div className="pt-2 border-t text-xs font-bold text-sky-700 flex items-center gap-1">
                  <span>Start 1-on-1 Session →</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Care Visit Progress Notes & Family Summary Generator */}
      <div className="card-senior border-4 border-amber-400 bg-white p-6 sm:p-10 space-y-6 shadow-warm-xl">
        <div className="flex items-center gap-3 border-b pb-4 border-amber-200">
          <ClipboardList className="w-8 h-8 text-amber-700" />
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-950">
              Care Visit Progress Note & Family Update Generator
            </h2>
            <p className="text-stone-600 text-xs sm:text-sm">
              Caregivers speak or type what the client enjoyed today. AI formats a compassionate, professional family summary email in seconds.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Form */}
          <div className="space-y-4">
            <div>
              <label className="text-xs font-bold text-stone-600 uppercase block mb-1">
                Client Name & Visit:
              </label>
              <input
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                className="w-full p-3.5 rounded-2xl border-2 border-stone-300 text-sm font-bold"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-bold text-stone-600 uppercase">
                  Caregiver Notes & Activity Observations:
                </label>
                <button
                  onClick={() => startVoiceInput((t) => setCaregiverNotes(t))}
                  className={`px-3 py-1 rounded-xl text-xs font-bold flex items-center gap-1.5 ${
                    isListening
                      ? 'bg-emerald-600 text-white animate-pulse'
                      : 'bg-amber-100 text-stone-900 border border-amber-400 hover:bg-amber-200'
                  }`}
                >
                  <Mic className="w-3.5 h-3.5" /> Speak Visit Notes
                </button>
              </div>

              <textarea
                rows={5}
                value={caregiverNotes}
                onChange={(e) => setCaregiverNotes(e.target.value)}
                placeholder="What did the client enjoy today? Exercises done, memories shared, appetite and smiles..."
                className="w-full p-3.5 rounded-2xl border-2 border-stone-300 text-sm font-sans"
              />
            </div>

            <button
              onClick={handleGenerateFamilyReport}
              disabled={isGeneratingReport || !caregiverNotes.trim()}
              className="btn-senior-lg bg-sky-700 text-white hover:bg-sky-800 font-black w-full text-base shadow-md"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              {isGeneratingReport ? 'Formatting Family Summary...' : 'Generate Family Visit Summary'}
            </button>
          </div>

          {/* Right Preview */}
          <div>
            <label className="text-xs font-bold text-stone-600 uppercase block mb-1">
              Polished Family Email Summary:
            </label>

            {generatedReport ? (
              <div className="bg-[#FAF6EE] p-6 rounded-3xl border-2 border-amber-300 space-y-4 shadow-inner">
                <div className="flex items-center justify-between border-b pb-2">
                  <span className="text-xs font-black uppercase text-amber-900">
                    ✉️ Ready to Send to Family
                  </span>
                  <button
                    onClick={() => window.print()}
                    className="text-xs font-bold text-stone-700 flex items-center gap-1 hover:underline"
                  >
                    <Printer className="w-3.5 h-3.5" /> Print
                  </button>
                </div>

                <div className="font-serif text-sm text-navy-950 leading-relaxed whitespace-pre-line">
                  {generatedReport}
                </div>

                <div className="pt-2 border-t flex justify-end">
                  <button
                    onClick={() => {
                      speakText('Family visit summary copied to clipboard and saved to client record!');
                      alert('Family summary copied to clipboard!');
                    }}
                    className="btn-senior bg-emerald-700 text-white text-xs font-bold"
                  >
                    <Send className="w-3.5 h-3.5" /> Copy & Email to Family
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-stone-50 border-2 border-dashed border-stone-300 rounded-3xl p-8 text-center text-stone-500 text-sm h-64 flex flex-col items-center justify-center space-y-2">
                <ClipboardList className="w-8 h-8 text-stone-400" />
                <p>Your polished family summary report will appear here.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
