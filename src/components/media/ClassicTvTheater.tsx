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
  category: 'comedy' | 'gameshow' | 'nature' | 'cinema' | 'western';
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
    thumbnail: 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=1200&auto=format&fit=crop&q=80',
    synopsis: 'Jed Clampett accidentally strikes crude oil while hunting, turning the humble mountain family into multi-millionaires moving to Beverly Hills.',
    discussionQuestion: 'Who was your favorite character — Jed, Granny with her skillet, Jethro, or Elly May and her critters?',
    behindTheScenesTrivia: 'The Beverly Hillbillies was watched by over 60 million Americans every Wednesday night in 1963, making it the #1 show in the country.'
  },
  {
    id: 'tv-2',
    title: 'What’s My Line? — Celebrity Mystery Guest',
    category: 'gameshow',
    categoryLabel: 'Classic Game Show',
    year: '1958',
    stars: 'John Daly, Bennett Cerf, Arlene Francis & Dorothy Kilgallen',
    videoEmbedUrl: 'https://www.youtube-nocookie.com/embed/q_2Qp1LwGvU?autoplay=1',
    thumbnail: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1200&auto=format&fit=crop&q=80',
    synopsis: 'Blindfolded celebrity panellists ask clever yes-or-no questions to guess the identity of secret mystery guests and unusual occupations.',
    discussionQuestion: 'Could you guess the occupation before Bennett Cerf or Arlene Francis?',
    behindTheScenesTrivia: 'What’s My Line ran for 17 consecutive years on Sunday nights and won three Emmy Awards.'
  },
  {
    id: 'tv-3',
    title: 'The Jack Benny Program — The Maxwell & The Violin',
    category: 'comedy',
    categoryLabel: 'Classic Comedy',
    year: '1954',
    stars: 'Jack Benny, Eddie "Rochester" Anderson & Mary Livingstone',
    videoEmbedUrl: 'https://www.youtube-nocookie.com/embed/Zz_pP9zUf_c?autoplay=1',
    thumbnail: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&auto=format&fit=crop&q=80',
    synopsis: 'Jack Benny tries to save a nickel while getting his beloved Maxwell automobile repaired and practicing his violin "Love in Bloom".',
    discussionQuestion: 'Do you remember Jack Benny’s famous long pause and his trademark expression "Well!"?',
    behindTheScenesTrivia: 'Jack Benny’s famous 1916 Maxwell car sound effects were provided by legendary voice actor Mel Blanc.'
  },
  {
    id: 'tv-4',
    title: 'Charade (1963) — Audrey Hepburn & Cary Grant',
    category: 'cinema',
    categoryLabel: 'Silver Screen Matinee',
    year: '1963',
    stars: 'Audrey Hepburn, Cary Grant & Walter Matthau',
    videoEmbedUrl: 'https://www.youtube-nocookie.com/embed/yQhTjS6sA38?autoplay=1',
    thumbnail: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1200&auto=format&fit=crop&q=80',
    synopsis: 'A glamorous, witty mystery thriller set in the picturesque streets and cafes of Paris, accompanied by Henry Mancini’s Oscar-nominated score.',
    discussionQuestion: 'Audrey Hepburn and Cary Grant made Paris look so elegant — what was your favorite scene?',
    behindTheScenesTrivia: 'Cary Grant was initially worried about the age difference, so Audrey Hepburn’s character was written to pursue him instead!'
  },
  {
    id: 'tv-5',
    title: 'Bonanza — The Cartwrights of the Ponderosa',
    category: 'western',
    categoryLabel: 'Classic Western',
    year: '1960',
    stars: 'Lorne Greene, Michael Landon, Dan Blocker & Pernell Roberts',
    videoEmbedUrl: 'https://www.youtube-nocookie.com/embed/HqDkxW6a_jQ?autoplay=1',
    thumbnail: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1200&auto=format&fit=crop&q=80',
    synopsis: 'Ben Cartwright and his sons Adam, Hoss, and Little Joe defend the sprawling Ponderosa ranch near Lake Tahoe, Nevada.',
    discussionQuestion: 'Who was your favorite Cartwright brother — thoughtful Adam, gentle giant Hoss, or energetic Little Joe?',
    behindTheScenesTrivia: 'Bonanza was the first weekly television series broadcast in full living color on NBC.'
  },
  {
    id: 'tv-6',
    title: 'Sherlock Holmes — The Hound of the Baskervilles',
    category: 'cinema',
    categoryLabel: 'Silver Screen Matinee',
    year: '1939',
    stars: 'Basil Rathbone & Nigel Bruce as Dr. Watson',
    videoEmbedUrl: 'https://www.youtube-nocookie.com/embed/N4M7E_jF6mI?autoplay=1',
    thumbnail: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=1200&auto=format&fit=crop&q=80',
    synopsis: 'The legendary detective investigates a cursed family legend and a mysterious hound prowling the foggy English moors of Dartmoor.',
    discussionQuestion: 'Did you enjoy reading Arthur Conan Doyle mysteries or watching Basil Rathbone solve cases with his pipe and deerstalker hat?',
    behindTheScenesTrivia: 'Basil Rathbone’s portrayal of Sherlock Holmes became so definitive that he starred in 14 films and over 200 radio episodes.'
  },
  {
    id: 'tv-7',
    title: 'Scenic America — Yellowstone & Grand Teton Safari',
    category: 'nature',
    categoryLabel: 'PBS & Nature Tour',
    year: 'Scenic Tour',
    stars: 'Bison, Grizzly Bears & Glacial Lakes',
    videoEmbedUrl: 'https://www.youtube-nocookie.com/embed/7AUu_yL-98Q?autoplay=1',
    thumbnail: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200&auto=format&fit=crop&q=80',
    synopsis: 'A relaxing, majestic journey through steam geysers, crystal blue alpine lakes, bison herds, and snowcapped mountain peaks.',
    discussionQuestion: 'Have you ever visited a national park, gone camping, or seen Old Faithful erupt in Yellowstone?',
    behindTheScenesTrivia: 'Yellowstone was established in 1872 as the world’s very first national park.'
  },
  {
    id: 'tv-8',
    title: 'The Roy Rogers Show — King of the Cowboys & Trigger',
    category: 'western',
    categoryLabel: 'Classic Western',
    year: '1951',
    stars: 'Roy Rogers, Dale Evans, Pat Brady & Trigger',
    videoEmbedUrl: 'https://www.youtube-nocookie.com/embed/yFjVq0U2Q78?autoplay=1',
    thumbnail: 'https://images.unsplash.com/photo-1508873696983-2df5293cb32f?w=1200&auto=format&fit=crop&q=80',
    synopsis: 'Roy Rogers, Dale Evans at the Eureka Cafe, and Pat Brady with his jeep Nellybelle solve ranch mysteries and sing "Happy Trails to You".',
    discussionQuestion: 'Did you have a Roy Rogers or Dale Evans cowboy hat, boots, or lunchbox when you were growing up?',
    behindTheScenesTrivia: 'Roy’s golden palomino horse Trigger was known as the "Smartest Horse in the Movies" and knew over 150 tricks.'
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

  const handleSelectShow = (show: TvShowItem) => {
    setSelectedShow(show);
    setIsPlayingVideo(false);
    setAiDiscussionNotes(null);
    speakText(`Selected ${show.title}, starring ${show.stars}.`);
  };

  const handleAskAiAboutShow = async () => {
    setIsGeneratingAi(true);
    speakText(`Let's explore nostalgic trivia about ${selectedShow.title}...`);
    try {
      const textResponse = await aiProvider.generateText(
        `Give 3 delightful, nostalgic trivia facts and 2 warm group conversation questions about the classic show "${selectedShow.title}" (${selectedShow.year}) starring ${selectedShow.stars}. Keep it cheerful and senior-friendly.`
      );
      setAiDiscussionNotes(textResponse);
      setIsGeneratingAi(false);
      speakText(textResponse);
    } catch (e) {
      setIsGeneratingAi(false);
      setAiDiscussionNotes(`Here is fun trivia: ${selectedShow.behindTheScenesTrivia}`);
    }
  };

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 space-y-8 select-none">
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-stone-300 pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="btn-senior bg-stone-200 text-stone-800 hover:bg-stone-300 text-xs font-black"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </button>
          <div>
            <span className="text-xs uppercase font-extrabold text-amber-800 bg-amber-100 px-3 py-0.5 rounded-full border border-amber-300">
              Classic Silver Screen & TV Theater
            </span>
            <h1 className="text-2xl sm:text-4xl font-black text-navy-950 mt-1">
              Vintage TV Shows & Matinee Movies
            </h1>
          </div>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'all', label: 'All Shows & Movies' },
            { id: 'comedy', label: '😂 Comedies' },
            { id: 'gameshow', label: '🎟️ Game Shows' },
            { id: 'western', label: '🤠 Westerns' },
            { id: 'cinema', label: '🎬 Silver Screen' },
            { id: 'nature', label: '🏔️ Scenic Nature' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveCategory(tab.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all ${
                activeCategory === tab.id
                  ? 'bg-navy-950 text-white shadow-sm'
                  : 'bg-white text-stone-700 border hover:bg-amber-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Theater Display Stage */}
      <div className="card-senior border-4 border-amber-400 bg-stone-950 text-white p-4 sm:p-8 space-y-6 shadow-2xl">
        {/* Video Player or Poster */}
        <div className="rounded-3xl overflow-hidden border-4 border-amber-400 bg-black aspect-video relative flex items-center justify-center shadow-2xl">
          {isPlayingVideo ? (
            <iframe
              src={selectedShow.videoEmbedUrl}
              title={selectedShow.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          ) : (
            <div className="relative w-full h-full group">
              <img
                src={selectedShow.thumbnail}
                alt={selectedShow.title}
                className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-6 sm:p-10 space-y-3">
                <span className="bg-amber-500 text-stone-950 px-3 py-1 rounded-full text-xs font-black uppercase w-fit">
                  {selectedShow.categoryLabel} • {selectedShow.year}
                </span>
                <h2 className="text-2xl sm:text-4xl font-black text-white font-serif">
                  {selectedShow.title}
                </h2>
                <p className="text-stone-300 text-sm sm:text-base max-w-2xl font-serif">
                  Starring: <span className="text-amber-300 font-bold">{selectedShow.stars}</span>
                </p>
                <div className="pt-2 flex items-center gap-3">
                  <button
                    onClick={() => setIsPlayingVideo(true)}
                    className="btn-senior bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white text-sm sm:text-base font-extrabold px-6 py-3 rounded-2xl shadow-xl flex items-center gap-2"
                  >
                    <Play className="w-5 h-5 fill-current" /> Watch Full Episode
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Episode Synopsis & Discussion Box */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          {/* Left Synopsis */}
          <div className="space-y-3 bg-stone-900/80 p-5 rounded-2xl border border-stone-800">
            <h3 className="font-extrabold text-amber-400 text-lg flex items-center gap-2">
              <Film className="w-5 h-5" /> Story Synopsis
            </h3>
            <p className="text-stone-200 text-sm leading-relaxed font-serif">
              {selectedShow.synopsis}
            </p>
            <div className="pt-2 text-xs text-stone-400 border-t border-stone-800">
              <span className="text-amber-300 font-bold">Behind the Scenes: </span>
              {selectedShow.behindTheScenesTrivia}
            </div>
          </div>

          {/* Right Group Discussion Starter */}
          <div className="space-y-3 bg-amber-950/40 p-5 rounded-2xl border-2 border-amber-500/60 flex flex-col justify-between">
            <div className="space-y-2">
              <h3 className="font-extrabold text-amber-300 text-lg flex items-center gap-2">
                <MessageCircle className="w-5 h-5" /> Group Conversation Starter
              </h3>
              <p className="text-amber-100 text-sm sm:text-base font-serif italic">
                “{selectedShow.discussionQuestion}”
              </p>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              <button
                onClick={handleAskAiAboutShow}
                disabled={isGeneratingAi}
                className="btn-senior bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-black shadow-md flex items-center gap-1.5"
              >
                <Sparkles className="w-4 h-4" />
                {isGeneratingAi ? 'Exploring Trivia...' : 'Ask AI for Trivia & Memories'}
              </button>

              <button
                onClick={() => speakText(`${selectedShow.title}. ${selectedShow.synopsis}. Question for the room: ${selectedShow.discussionQuestion}`)}
                className="btn-senior bg-stone-800 hover:bg-stone-700 text-white text-xs font-bold border border-stone-700"
              >
                <Volume2 className="w-4 h-4 text-emerald-400" /> Read Aloud
              </button>
            </div>
          </div>
        </div>

        {/* AI Discussion Notes Output */}
        {aiDiscussionNotes && (
          <div className="bg-navy-950 p-6 rounded-2xl border-2 border-amber-400 space-y-2 animate-in fade-in">
            <h4 className="text-amber-300 font-bold text-sm uppercase flex items-center gap-2">
              ✨ AI Storytelling & Memory Prompts:
            </h4>
            <div className="text-stone-100 text-sm font-serif leading-relaxed whitespace-pre-line">
              {aiDiscussionNotes}
            </div>
          </div>
        )}
      </div>

      {/* Episode Selection Grid */}
      <div className="space-y-4">
        <h3 className="text-xl font-black text-navy-950 flex items-center gap-2">
          <span>📺</span> Choose an Episode or Movie to Watch:
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredShows.map((show) => (
            <div
              key={show.id}
              onClick={() => handleSelectShow(show)}
              className={`card-senior-interactive p-4 flex flex-col justify-between space-y-3 cursor-pointer ${
                selectedShow.id === show.id
                  ? 'border-4 border-amber-500 ring-4 ring-amber-300 shadow-xl bg-amber-50'
                  : 'bg-white border-2 border-stone-200'
              }`}
            >
              <div className="space-y-2">
                <div className="aspect-video rounded-xl overflow-hidden bg-stone-900 relative">
                  <img src={show.thumbnail} alt={show.title} className="w-full h-full object-cover" />
                  <span className="absolute bottom-2 left-2 bg-stone-900/90 text-amber-300 px-2 py-0.5 rounded text-[10px] font-black uppercase">
                    {show.categoryLabel}
                  </span>
                </div>
                <h4 className="font-extrabold text-navy-950 text-sm line-clamp-2">
                  {show.title}
                </h4>
                <p className="text-xs text-stone-600 font-serif">
                  {show.stars} ({show.year})
                </p>
              </div>
              <button className="text-xs font-bold text-emerald-800 flex items-center gap-1 pt-1">
                <span>Select & Watch →</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
