import React, { useState } from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { aiProvider } from '../../services/aiProvider';
import {
  Tv,
  Film,
  Sparkles,
  ExternalLink,
  Plus,
  CheckCircle2,
  Lock,
  Volume2,
  Mic,
  ArrowLeft,
  Settings,
  HelpCircle,
  Play
} from 'lucide-react';

export interface ConnectedService {
  id: string;
  name: string;
  category: 'Live Sports & TV' | 'Movies & Shows' | 'Music & Radio' | 'Public & Documentaries';
  icon: string;
  badgeColor: string;
  launchUrl: string;
  connected: boolean;
  notes: string;
  seniorRecommendation: string;
}

export const defaultStreamingServices: ConnectedService[] = [
  {
    id: 'fubo',
    name: 'Fubo TV (Live Sports & Local Channels)',
    category: 'Live Sports & TV',
    icon: '⚽',
    badgeColor: 'bg-orange-600 text-white',
    launchUrl: 'https://www.fubo.tv',
    connected: true,
    notes: 'Configured for live baseball, football, and local regional sports networks.',
    seniorRecommendation: 'Watch live MLB games, Sunday football, and local evening news without cable box confusion.'
  },
  {
    id: 'netflix',
    name: 'Netflix',
    category: 'Movies & Shows',
    icon: '🎬',
    badgeColor: 'bg-rose-700 text-white',
    launchUrl: 'https://www.netflix.com',
    connected: true,
    notes: 'British mysteries, nature series (Our Planet), and nostalgic period dramas.',
    seniorRecommendation: 'Recommended: The Crown, All Creatures Great and Small, and nature documentaries by David Attenborough.'
  },
  {
    id: 'pbs',
    name: 'PBS Passport & Masterpiece',
    category: 'Public & Documentaries',
    icon: '🏛️',
    badgeColor: 'bg-blue-800 text-white',
    launchUrl: 'https://www.pbs.org/video',
    connected: true,
    notes: 'Free public broadcasting, Masterpiece Theatre, Nature, and Antiques Roadshow.',
    seniorRecommendation: 'Sunday night dramas, historical biographies by Ken Burns, and Finding Your Roots.'
  },
  {
    id: 'youtube',
    name: 'YouTube & YouTube TV',
    category: 'Live Sports & TV',
    icon: '🔴',
    badgeColor: 'bg-red-600 text-white',
    launchUrl: 'https://www.youtube.com',
    connected: true,
    notes: 'Sunday church services, vintage music concerts, and live broadcast channels.',
    seniorRecommendation: 'Enjoy live church streams, Frank Sinatra 1965 concerts, and classic comedy clips.'
  },
  {
    id: 'prime',
    name: 'Amazon Prime Video',
    category: 'Movies & Shows',
    icon: '📦',
    badgeColor: 'bg-sky-600 text-white',
    launchUrl: 'https://www.amazon.com/gp/video/storefront',
    connected: true,
    notes: 'Classic Hollywood westerns, Golden Age movies, and Thursday Night Football.',
    seniorRecommendation: 'John Wayne classic westerns, I Love Lucy remasters, and Sound of Music.'
  },
  {
    id: 'disney',
    name: 'Disney+ & National Geographic',
    category: 'Movies & Shows',
    icon: '🏰',
    badgeColor: 'bg-indigo-900 text-white',
    launchUrl: 'https://www.disneyplus.com',
    connected: false,
    notes: 'Grandchildren movies (Mary Poppins, Lion King) and National Geographic wildlife.',
    seniorRecommendation: 'Perfect when grandchildren and family visit on weekends!'
  },
  {
    id: 'spotify',
    name: 'Spotify & Pandora Music',
    category: 'Music & Radio',
    icon: '🎵',
    badgeColor: 'bg-emerald-600 text-white',
    launchUrl: 'https://open.spotify.com',
    connected: true,
    notes: 'Big Band 1940s radio, Motown hits, and relaxing piano sleep stations.',
    seniorRecommendation: 'Relax with uninterrupted Glenn Miller, Nat King Cole, and Broadway playlists.'
  }
];

export const StreamingHubComponent: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { speakText, startVoiceInput, isListening } = useAccessibility();
  const [services, setServices] = useState<ConnectedService[]>(() => {
    const saved = localStorage.getItem('ai_playground_connected_services');
    return saved ? JSON.parse(saved) : defaultStreamingServices;
  });

  const [aiTvQuestion, setAiTvQuestion] = useState('What channel or streaming service is playing the Yankees baseball game or a cozy British mystery tonight?');
  const [aiTvGuideResponse, setAiTvGuideResponse] = useState<string | null>(null);
  const [isAiAnswering, setIsAiAnswering] = useState(false);

  const handleToggleConnect = (id: string) => {
    const updated = services.map((s) => (s.id === id ? { ...s, connected: !s.connected } : s));
    setServices(updated);
    localStorage.setItem('ai_playground_connected_services', JSON.stringify(updated));
  };

  const handleAskTvGuide = async () => {
    if (!aiTvQuestion.trim()) return;
    setIsAiAnswering(true);

    try {
      const prompt = `Act as an expert, patient senior TV guide assistant.
Senior asks: "${aiTvQuestion}"
Connected Services available: Netflix, Fubo TV (Live Sports), PBS Passport, Prime Video, YouTube, Spotify.
Provide clear, large-print, friendly advice on:
1. Exactly which service/channel to click (e.g. "Click Fubo TV for live sports or Netflix for British mysteries")
2. 2 specific high-quality recommendations they will love tonight with zero technical jargon.`;

      const res = await aiProvider.generateText(prompt);
      setAiTvGuideResponse(res);
      speakText(res);
    } catch (e) {
      console.error(e);
    } finally {
      setIsAiAnswering(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 space-y-8 select-none">
      {/* Masthead Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-amber-300 pb-3">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="btn-senior bg-stone-200 text-stone-800 hover:bg-stone-300 font-bold"
          >
            <ArrowLeft className="w-5 h-5" /> Back
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase font-extrabold text-amber-800 bg-amber-100 px-3 py-0.5 rounded-full border border-amber-300">
                Connected TV & Streaming Hub
              </span>
              <span className="text-xs font-bold text-stone-500">
                Netflix • Fubo TV • PBS • Prime • YouTube
              </span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-navy-950 mt-1">
              My Connected Streaming & TV Channels
            </h1>
          </div>
        </div>
      </div>

      {/* AI TV Guide & "What's on Tonight?" Helper */}
      <div className="card-senior border-4 border-amber-400 bg-gradient-to-r from-amber-500/10 via-white to-sky-500/10 p-6 sm:p-8 space-y-4 shadow-warm-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="text-3xl">📺</span>
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-navy-950">
                AI TV Guide: What Would You Like to Watch Tonight?
              </h2>
              <p className="text-xs sm:text-sm text-stone-600">
                Ask about baseball games on Fubo, British dramas on Netflix, or Sunday PBS specials.
              </p>
            </div>
          </div>

          <button
            onClick={() => startVoiceInput((t) => setAiTvQuestion(t))}
            className={`btn-senior text-xs font-bold flex items-center gap-1.5 ${
              isListening ? 'bg-emerald-600 text-white animate-pulse' : 'bg-amber-100 text-stone-900 border border-amber-400'
            }`}
          >
            <Mic className="w-4 h-4" /> {isListening ? 'Listening...' : 'Speak Question'}
          </button>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={aiTvQuestion}
            onChange={(e) => setAiTvQuestion(e.target.value)}
            placeholder="e.g., Where can I watch the Yankees on Fubo or a nice mystery on Netflix?"
            className="flex-1 p-3.5 rounded-2xl border-2 border-stone-300 font-bold text-sm text-navy-950"
          />
          <button
            onClick={handleAskTvGuide}
            disabled={isAiAnswering}
            className="btn-senior-lg bg-emerald-700 hover:bg-emerald-800 text-white font-black text-base px-8 shadow-md"
          >
            <Sparkles className="w-5 h-5 text-amber-300" />
            {isAiAnswering ? 'Checking Guide...' : 'Ask AI Guide'}
          </button>
        </div>

        {aiTvGuideResponse && (
          <div className="bg-[#FAF6EE] p-5 rounded-2xl border-2 border-amber-300 text-navy-950 text-sm font-serif leading-relaxed whitespace-pre-line shadow-inner animate-in zoom-in-95">
            {aiTvGuideResponse}
          </div>
        )}
      </div>

      {/* Connected Services Launchpad Grid (Big Senior-Friendly Buttons) */}
      <div className="space-y-4">
        <h3 className="text-xl font-black text-navy-950 flex items-center gap-2">
          <Film className="w-5 h-5 text-amber-600" />
          Click Any Channel to Open in Big Screen:
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.id}
              className={`card-senior p-6 border-4 flex flex-col justify-between gap-5 transition-all shadow-md hover:scale-105 ${
                service.connected
                  ? 'border-amber-400 bg-white ring-2 ring-amber-200'
                  : 'border-stone-200 bg-stone-50 opacity-75'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-4xl p-2 bg-stone-100 rounded-2xl border">
                    {service.icon}
                  </span>
                  <span className={`text-[10px] font-black uppercase px-3 py-1 rounded-full ${service.badgeColor}`}>
                    {service.category}
                  </span>
                </div>

                <div>
                  <h4 className="text-xl font-black text-navy-950 leading-tight">
                    {service.name}
                  </h4>
                  <p className="text-xs text-stone-600 mt-1">
                    {service.notes}
                  </p>
                </div>

                <div className="bg-amber-50 p-3 rounded-xl border border-amber-200 text-xs text-amber-950 space-y-0.5">
                  <span className="font-bold block">🌟 Recommended For You:</span>
                  <p className="italic font-serif">{service.seniorRecommendation}</p>
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t">
                <a
                  href={service.launchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-senior-lg bg-navy-950 hover:bg-navy-900 text-white font-black text-sm w-full flex items-center justify-center gap-2 shadow-sm"
                >
                  <Play className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span>Launch {service.name.split(' ')[0]}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-stone-400" />
                </a>

                <button
                  onClick={() => handleToggleConnect(service.id)}
                  className={`w-full py-1.5 rounded-xl text-xs font-bold border transition-all ${
                    service.connected
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                      : 'bg-stone-100 text-stone-600 border-stone-300'
                  }`}
                >
                  {service.connected ? '✓ Linked to Account' : '+ Link This Channel'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
