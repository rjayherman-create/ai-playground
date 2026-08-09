import React, { useState } from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { aiProvider } from '../../services/aiProvider';
import {
  Music,
  Radio,
  Play,
  ExternalLink,
  Sparkles,
  Mic,
  ArrowLeft,
  Heart,
  Volume2,
  Disc,
  Headphones,
  Moon,
  Sun
} from 'lucide-react';

export interface MusicService {
  id: string;
  name: string;
  category: 'Streaming & Playlists' | 'Custom Artist Radio' | 'Live Radio & SiriusXM' | 'Relaxation & Sleep';
  icon: string;
  badgeColor: string;
  launchUrl: string;
  connected: boolean;
  notes: string;
  topSeniorStations: string[];
}

export const defaultMusicServices: MusicService[] = [
  {
    id: 'spotify',
    name: 'Spotify Music',
    category: 'Streaming & Playlists',
    icon: '🟢',
    badgeColor: 'bg-emerald-600 text-white',
    launchUrl: 'https://open.spotify.com',
    connected: true,
    notes: 'Playlists for 1940s Big Band, 1950s Doo-Wop, Motown 60s, and Frank Sinatra.',
    topSeniorStations: ['1950s Nostalgia Hits', 'Great American Songbook', 'Motown Classics', 'Glenn Miller Big Band']
  },
  {
    id: 'pandora',
    name: 'Pandora Radio',
    category: 'Custom Artist Radio',
    icon: '📻',
    badgeColor: 'bg-blue-600 text-white',
    launchUrl: 'https://www.pandora.com',
    connected: true,
    notes: 'Zero-effort artist radio stations that automatically play similar beloved songs.',
    topSeniorStations: ['Frank Sinatra Radio', 'Nat King Cole Radio', 'The Temptations Radio', 'Elvis Presley Radio']
  },
  {
    id: 'siriusxm',
    name: 'SiriusXM & iHeartRadio',
    category: 'Live Radio & SiriusXM',
    icon: '📡',
    badgeColor: 'bg-indigo-700 text-white',
    launchUrl: 'https://www.siriusxm.com',
    connected: true,
    notes: 'Dedicated decade stations: 40s Junction, 50s on 5, 60s Gold, and Sinatra Channel.',
    topSeniorStations: ['Siriusly Sinatra', '40s Junction Swing', '60s Gold with Real DJs', 'Broadway Legends']
  },
  {
    id: 'applemusic',
    name: 'Apple Music',
    category: 'Streaming & Playlists',
    icon: '🍎',
    badgeColor: 'bg-rose-600 text-white',
    launchUrl: 'https://music.apple.com',
    connected: true,
    notes: 'High-fidelity audio for classical symphonies, opera, and golden era soundtracks.',
    topSeniorStations: ['Golden Age of Broadway', 'Classical Morning Coffee', 'Dean Martin & Friends']
  },
  {
    id: 'amazonmusic',
    name: 'Amazon Music & Echo',
    category: 'Streaming & Playlists',
    icon: '📦',
    badgeColor: 'bg-sky-600 text-white',
    launchUrl: 'https://music.amazon.com',
    connected: true,
    notes: 'Voice-controlled via Alexa: “Alexa, play 1960s Golden Oldies”.',
    topSeniorStations: ['1960s Golden Oldies', 'Relaxing Classical Piano', 'Country Legends of the 60s']
  },
  {
    id: 'calm',
    name: 'Calm & Peaceful Sleep Sounds',
    category: 'Relaxation & Sleep',
    icon: '🌊',
    badgeColor: 'bg-purple-700 text-white',
    launchUrl: 'https://www.calm.com',
    connected: true,
    notes: 'Gentle ocean waves, rainfall on tin roofs, and soothing bedtime lullabies.',
    topSeniorStations: ['Ocean Surf & Seagulls', 'Gentle Night Rainfall', 'Peaceful Harp Melodies']
  }
];

export const ConnectedMusicHubComponent: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { speakText, startVoiceInput, isListening } = useAccessibility();
  const [musicServices, setMusicServices] = useState<MusicService[]>(() => {
    const saved = localStorage.getItem('ai_playground_connected_music_services');
    return saved ? JSON.parse(saved) : defaultMusicServices;
  });

  const [aiDjQuestion, setAiDjQuestion] = useState('What station or music service should I listen to for romantic 1960s slow dance songs or morning Big Band swing?');
  const [aiDjResponse, setAiDjResponse] = useState<string | null>(null);
  const [isAiDjThinking, setIsAiDjThinking] = useState(false);

  const handleToggleService = (id: string) => {
    const updated = musicServices.map((m) => (m.id === id ? { ...m, connected: !m.connected } : m));
    setMusicServices(updated);
    localStorage.setItem('ai_playground_connected_music_services', JSON.stringify(updated));
  };

  const handleAskAiDj = async () => {
    if (!aiDjQuestion.trim()) return;
    setIsAiDjThinking(true);

    try {
      const prompt = `Act as an expert, warm, and delightful senior AI DJ and music historian.
Senior asks: "${aiDjQuestion}"
Connected Music Services: Spotify, Pandora Radio, SiriusXM, Apple Music, Amazon Music, Calm.
Provide clear, large-print, loving guidance on:
1. The exact service and station name to play (e.g. "Open Pandora and type 'Nat King Cole Radio' or click Spotify for Motown Classics")
2. 3 iconic song recommendations with the artist and year
3. A sweet historical memory about why these songs bring so much joy.`;

      const res = await aiProvider.generateText(prompt);
      setAiDjResponse(res);
      speakText(res);
    } catch (e) {
      console.error(e);
    } finally {
      setIsAiDjThinking(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 space-y-8 select-none">
      {/* Header Bar */}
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
                Connected Music & Radio Hub
              </span>
              <span className="text-xs font-bold text-stone-500">
                Spotify • Pandora • SiriusXM • Apple Music • Amazon Music
              </span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-navy-950 mt-1">
              My Music, Radio & Relaxation Services
            </h1>
          </div>
        </div>
      </div>

      {/* AI DJ & Music Recommendation Station */}
      <div className="card-senior border-4 border-amber-400 bg-gradient-to-r from-purple-500/10 via-white to-amber-500/10 p-6 sm:p-8 space-y-4 shadow-warm-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="text-3xl">🎙️</span>
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-navy-950">
                AI DJ: What Would You Love to Listen to Right Now?
              </h2>
              <p className="text-xs sm:text-sm text-stone-600">
                Ask for Big Band swing, Frank Sinatra, Motown 60s, or soothing piano lullabies for bedtime.
              </p>
            </div>
          </div>

          <button
            onClick={() => startVoiceInput((t) => setAiDjQuestion(t))}
            className={`btn-senior text-xs font-bold flex items-center gap-1.5 ${
              isListening ? 'bg-emerald-600 text-white animate-pulse' : 'bg-amber-100 text-stone-900 border border-amber-400'
            }`}
          >
            <Mic className="w-4 h-4" /> {isListening ? 'Listening...' : 'Speak to AI DJ'}
          </button>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={aiDjQuestion}
            onChange={(e) => setAiDjQuestion(e.target.value)}
            placeholder="e.g., What station plays Frank Sinatra, Glenn Miller, or soothing ocean sounds?"
            className="flex-1 p-3.5 rounded-2xl border-2 border-stone-300 font-bold text-sm text-navy-950"
          />
          <button
            onClick={handleAskAiDj}
            disabled={isAiDjThinking}
            className="btn-senior-lg bg-purple-800 hover:bg-purple-900 text-white font-black text-base px-8 shadow-md"
          >
            <Sparkles className="w-5 h-5 text-amber-300" />
            {isAiDjThinking ? 'DJ Finding Station...' : 'Ask AI DJ'}
          </button>
        </div>

        {aiDjResponse && (
          <div className="bg-[#FAF6EE] p-5 rounded-2xl border-2 border-amber-300 text-navy-950 text-sm font-serif leading-relaxed whitespace-pre-line shadow-inner animate-in zoom-in-95">
            {aiDjResponse}
          </div>
        )}
      </div>

      {/* Music Services Launchpad Grid (Big Senior-Friendly Buttons) */}
      <div className="space-y-4">
        <h3 className="text-xl font-black text-navy-950 flex items-center gap-2">
          <Music className="w-5 h-5 text-amber-600" />
          Click Any Music Service to Open & Play:
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {musicServices.map((service) => (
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

                {/* Popular Stations Chips */}
                <div className="space-y-1">
                  <span className="text-[11px] font-bold text-stone-500 uppercase block">
                    Popular Senior Stations:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {service.topSeniorStations.map((st, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-2.5 py-1 rounded-xl text-[11px] font-bold bg-amber-50 border border-amber-200 text-stone-800"
                      >
                        🎵 {st}
                      </span>
                    ))}
                  </div>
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
                  onClick={() => handleToggleService(service.id)}
                  className={`w-full py-1.5 rounded-xl text-xs font-bold border transition-all ${
                    service.connected
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                      : 'bg-stone-100 text-stone-600 border-stone-300'
                  }`}
                >
                  {service.connected ? '✓ Linked to Profile' : '+ Link This Service'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
