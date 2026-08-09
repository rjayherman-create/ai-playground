import React, { useState } from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { aiProvider } from '../../services/aiProvider';
import {
  Tv,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  Maximize2,
  Sparkles,
  ArrowLeft,
  MessageCircle,
  HelpCircle,
  Film,
  Award,
  CheckCircle2
} from 'lucide-react';

interface TvShowItem {
  id: string;
  title: string;
  category: 'comedy' | 'gameshow' | 'nature' | 'cinema';
  categoryLabel: string;
  year: string;
  stars: string;
  videoEmbedUrl: string;
  thumbnail: string;
  synopsis: string;
  discussionQuestion: string;
  behindTheScenesTrivia: string;
}

export const classicTvShows: TvShowItem[] = [
  {
    id: 'tv-1',
    title: 'The Beverly Hillbillies — The Clampetts Strike Oil',
    category: 'comedy',
    categoryLabel: 'Classic Comedy',
    year: '1962',
    stars: 'Buddy Ebsen, Irene Ryan & Donna Douglas',
    videoEmbedUrl: 'https://www.youtube-nocookie.com/embed/5T2oE0c-1dA?autoplay=1',
    thumbnail: 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=1000&auto=format&fit=crop&q=80',
    synopsis: 'Jed Clampett accidentally strikes crude oil while hunting, turning the humble mountain family into multi-millionaires moving to Beverly Hills.',
    discussionQuestion: 'What was your favorite character — Jed, Granny with her skillet, Jethro, or Elly May and her critters?',
    behindTheScenesTrivia: 'The Beverly Hillbillies was watched by over 60 million Americans every Wednesday night in 1963, making it the #1 show in the country.'
  },
  {
    id: 'tv-2',
    title: 'What’s My Line? — Mystery Guest Mystery',
    category: 'gameshow',
    categoryLabel: 'Classic Game Show',
    year: '1958',
    stars: 'John Daly, Bennett Cerf, Arlene Francis & Dorothy Kilgallen',
    videoEmbedUrl: 'https://www.youtube-nocookie.com/embed/q_2Qp1LwGvU?autoplay=1',
    thumbnail: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1000&auto=format&fit=crop&q=80',
    synopsis: 'Blindfolded celebrity panellists ask clever yes-or-no questions to guess the identity of secret mystery guests and unusual occupations.',
    discussionQuestion: 'Could you guess the occupation before Bennett Cerf or Arlene Francis?',
    behindTheScenesTrivia: 'What’s My Line ran for 17 consecutive years on Sunday nights and won three Emmy Awards.'
  },
  {
    id: 'tv-3',
    title: 'Scenic America — Yellowstone & Grand Teton Nature Safari',
    category: 'nature',
    categoryLabel: 'PBS & Nature Tour',
    year: 'Scenic Tour',
    stars: 'Wildlife & Glacial Lakes',
    videoEmbedUrl: 'https://www.youtube-nocookie.com/embed/7AUu_yL-98Q?autoplay=1',
    thumbnail: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1000&auto=format&fit=crop&q=80',
    synopsis: 'A relaxing, majestic journey through steam geysers, crystal blue alpine lakes, bison herds, and snowcapped mountain peaks.',
    discussionQuestion: 'Have you ever visited a national park, gone camping, or seen wild bison roaming free?',
    behindTheScenesTrivia: 'Yellowstone was established in 1872 as the world’s very first national park.'
  },
  {
    id: 'tv-4',
    title: 'Charade (1963) — Audrey Hepburn & Cary Grant',
    category: 'cinema',
    categoryLabel: 'Silver Screen Matinee',
    year: '1963',
    stars: 'Audrey Hepburn, Cary Grant & Walter Matthau',
    videoEmbedUrl: 'https://www.youtube-nocookie.com/embed/yQhTjS6sA38?autoplay=1',
    thumbnail: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1000&auto=format&fit=crop&q=80',
    synopsis: 'A glamorous, witty mystery thriller set in the picturesque streets and cafes of Paris, accompanied by Henry Mancini’s Oscar-nominated score.',
    discussionQuestion: 'Audrey Hepburn and Cary Grant made Paris look so elegant — what was your favorite scene?',
    behindTheScenesTrivia: 'Cary Grant was initially worried about the age difference, so Audrey Hepburn’s character was written to pursue him instead!'
  }
];

export const ClassicTvTheater: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { speakText } = useAccessibility();
  const [selectedShow, setSelectedShow] = useState<TvShowItem>(classicTvShows[0]);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [aiDiscussionNotes, setAiDiscussionNotes] = useState<string | null>(null);
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);

  const filteredShows = classicTvShows.filter((s) => {
    if (activeCategory === 'all') return true;
    return s.category === activeCategory;
  });

  const handleAskAiAboutShow = async () => {
    setIsGeneratingAi(true);
    try {
      const prompt = `Provide an entertaining, warm discussion companion guide for older adults watching "${selectedShow.title}". Include: 
1. Why this show made millions of Americans laugh and smile
2. 3 friendly group conversation questions for residents
3. Behind the scenes history about the actors (${selectedShow.stars})`;
      const res = await aiProvider.generateText(prompt);
      setAiDiscussionNotes(res);
      speakText(`Here are the discussion thoughts and trivia for ${selectedShow.title}!`);
    } catch (e) {
      console.error(e);
    } finally {
      setIsGeneratingAi(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 space-y-8 select-none">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-stone-300 pb-3">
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
                Living Room TV Theater
              </span>
              <span className="text-xs font-bold text-stone-500">
                Safe, commercial-free classic episodes & nature tours
              </span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-navy-950 mt-1">
              Classic Television & Nature Theater
            </h1>
          </div>
        </div>

        {/* Channel Categories */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'all', label: '📺 All Programs' },
            { id: 'comedy', label: '😂 1950s & 60s Comedy' },
            { id: 'gameshow', label: '🎯 Classic Game Shows' },
            { id: 'nature', label: '🌿 Nature & Scenic Tours' },
            { id: 'cinema', label: '🎬 Silver Screen Matinee' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveCategory(tab.id)}
              className={`px-3.5 py-1.5 rounded-2xl text-xs sm:text-sm font-extrabold transition-all ${
                activeCategory === tab.id
                  ? 'bg-navy-950 text-white shadow-md'
                  : 'bg-white text-stone-700 border hover:bg-amber-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Big Screen TV Stage */}
      <div className="card-senior border-4 border-amber-400 bg-stone-950 text-white p-6 sm:p-10 space-y-6 shadow-2xl rounded-3xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-800 pb-3">
          <div>
            <span className="text-xs font-black uppercase tracking-widest text-amber-400">
              {selectedShow.categoryLabel} • {selectedShow.year}
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-amber-100 font-serif">
              {selectedShow.title}
            </h2>
            <p className="text-xs sm:text-sm text-stone-400">
              Starring: {selectedShow.stars}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPlayingVideo(!isPlayingVideo)}
              className="btn-senior-lg bg-amber-500 hover:bg-amber-400 text-stone-950 font-black text-base px-6 shadow-lg flex items-center gap-2"
            >
              {isPlayingVideo ? <Pause className="w-5 h-5 fill-stone-950" /> : <Play className="w-5 h-5 fill-stone-950" />}
              <span>{isPlayingVideo ? 'Pause Episode' : 'Watch Full Episode'}</span>
            </button>
          </div>
        </div>

        {/* Video / TV Screen */}
        <div className="w-full aspect-video rounded-3xl overflow-hidden border-4 border-amber-400/40 bg-black flex items-center justify-center relative shadow-2xl">
          {isPlayingVideo ? (
            <iframe
              src={selectedShow.videoEmbedUrl}
              title={selectedShow.title}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div className="relative w-full h-full flex items-center justify-center group cursor-pointer" onClick={() => setIsPlayingVideo(true)}>
              <img
                src={selectedShow.thumbnail}
                alt={selectedShow.title}
                className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />
              <div className="absolute flex flex-col items-center gap-3">
                <div className="w-20 h-20 rounded-full bg-amber-500 text-stone-950 flex items-center justify-center text-4xl shadow-2xl group-hover:scale-110 transition-transform">
                  ▶
                </div>
                <span className="text-lg font-black text-white bg-black/70 px-4 py-1.5 rounded-full border border-amber-400">
                  Click to Watch Episode on TV Screen
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Story Synopsis & Interactive AI Companion */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
          <div className="lg:col-span-7 space-y-3">
            <h3 className="text-lg font-extrabold text-amber-200 font-serif">
              Episode Story:
            </h3>
            <p className="text-sm sm:text-base text-stone-300 leading-relaxed font-serif">
              {selectedShow.synopsis}
            </p>
            <div className="bg-stone-900 p-4 rounded-2xl border border-stone-800 space-y-1 text-xs text-stone-300">
              <span className="text-amber-400 font-bold block">💡 Behind-the-Scenes History:</span>
              <p>{selectedShow.behindTheScenesTrivia}</p>
            </div>
          </div>

          <div className="lg:col-span-5 bg-stone-900/90 p-5 rounded-3xl border border-amber-400/40 space-y-3 flex flex-col justify-between">
            <div className="space-y-2">
              <span className="text-xs font-black uppercase text-amber-300 flex items-center gap-1.5">
                <MessageCircle className="w-4 h-4 text-amber-400" /> Room Conversation Starter:
              </span>
              <p className="text-sm sm:text-base font-serif italic text-white font-bold leading-snug">
                “{selectedShow.discussionQuestion}”
              </p>
            </div>

            <div className="pt-2 flex flex-col gap-2">
              <button
                onClick={handleAskAiAboutShow}
                disabled={isGeneratingAi}
                className="btn-senior bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs shadow-md flex items-center justify-center gap-1.5"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                {isGeneratingAi ? 'AI Generating Notes...' : 'AI TV Discussion Guide'}
              </button>
              <button
                onClick={() => speakText(`${selectedShow.title}. ${selectedShow.synopsis}. Question: ${selectedShow.discussionQuestion}`)}
                className="btn-senior bg-white/10 hover:bg-white/20 text-stone-200 text-xs font-bold"
              >
                <Volume2 className="w-4 h-4 text-amber-300" /> Read Synopsis Aloud
              </button>
            </div>
          </div>
        </div>

        {/* AI Companion Output */}
        {aiDiscussionNotes && (
          <div className="bg-amber-950/70 p-6 rounded-3xl border-2 border-amber-400 text-amber-100 space-y-3 animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-amber-400/40 pb-2">
              <span className="text-xs font-black uppercase text-amber-300">
                ✨ AI Television Discussion Companion:
              </span>
              <button
                onClick={() => speakText(aiDiscussionNotes)}
                className="text-xs font-bold text-amber-300 hover:underline flex items-center gap-1"
              >
                <Volume2 className="w-3.5 h-3.5" /> Listen to Guide
              </button>
            </div>
            <div className="font-serif text-sm sm:text-base leading-relaxed whitespace-pre-line">
              {aiDiscussionNotes}
            </div>
          </div>
        )}
      </div>

      {/* Program Selector Grid */}
      <div className="space-y-3">
        <h3 className="text-xl font-black text-navy-950">
          More Classic Episodes & Nature Channels:
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredShows.map((show) => {
            const isSelected = selectedShow.id === show.id;
            return (
              <div
                key={show.id}
                onClick={() => {
                  setSelectedShow(show);
                  setIsPlayingVideo(false);
                  setAiDiscussionNotes(null);
                }}
                className={`card-senior p-4 border-3 cursor-pointer transition-all flex flex-col justify-between gap-3 shadow-sm hover:scale-105 ${
                  isSelected
                    ? 'border-amber-500 bg-white ring-4 ring-amber-200 shadow-md'
                    : 'border-stone-200 bg-white hover:border-amber-400'
                }`}
              >
                <div className="space-y-2">
                  <div className="rounded-2xl overflow-hidden h-32 bg-stone-900 relative">
                    <img src={show.thumbnail} alt={show.title} className="w-full h-full object-cover" />
                    <span className="absolute bottom-2 left-2 text-[10px] font-black uppercase text-white bg-black/80 px-2 py-0.5 rounded-md">
                      {show.year}
                    </span>
                  </div>
                  <h4 className="font-extrabold text-navy-950 text-sm line-clamp-2">
                    {show.title}
                  </h4>
                  <p className="text-xs text-stone-500">
                    {show.stars}
                  </p>
                </div>

                <div className="text-xs font-bold text-amber-900 pt-1 border-t">
                  <span>{isSelected ? '● Now on Big Screen' : 'Select Program →'}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
