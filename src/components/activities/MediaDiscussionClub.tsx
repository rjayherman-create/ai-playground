import React, { useState } from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { aiProvider } from '../../services/aiProvider';
import { storage } from '../../services/storage';
import {
  BookOpen,
  Tv,
  Film,
  Sparkles,
  Mic,
  Volume2,
  BookmarkPlus,
  Printer,
  ArrowRight,
  ArrowLeft,
  Star,
  MessageSquare,
  HelpCircle,
  TrendingUp
} from 'lucide-react';

interface MediaDiscussionClubProps {
  initialType?: 'book' | 'tv' | 'movie';
  onBack: () => void;
}

export const MediaDiscussionClub: React.FC<MediaDiscussionClubProps> = ({
  initialType = 'book',
  onBack
}) => {
  const { speakText, startVoiceInput, isListening } = useAccessibility();

  const [mediaType, setMediaType] = useState<'book' | 'tv' | 'movie'>(initialType);
  const [mediaTitle, setMediaTitle] = useState('To Kill a Mockingbird by Harper Lee');
  const [favoriteDetail, setFavoriteDetail] = useState('The porch conversations with Atticus and the gentle lessons about walking in someone else\'s shoes.');
  const [discussionGoal, setDiscussionGoal] = useState<'questions' | 'trivia' | 'review' | 'recommend'>('questions');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedOutput, setGeneratedOutput] = useState<{
    headline: string;
    summary: string;
    questions: string[];
    triviaNugget: string;
    recommendation: string;
  } | null>(null);
  const [starRating, setStarRating] = useState(5);
  const [isSaved, setIsSaved] = useState(false);

  const presets = {
    book: [
      'To Kill a Mockingbird by Harper Lee',
      'And Then There Were None by Agatha Christie',
      'All Creatures Great and Small by James Herriot',
      'A Tree Grows in Brooklyn by Betty Smith',
      'The Great Gatsby by F. Scott Fitzgerald'
    ],
    tv: [
      'PBS Masterpiece: All Creatures Great and Small',
      'The Golden Girls (Rose, Blanche, Dorothy & Sophia)',
      'M*A*S*H (Hawkeye, Radar & Colonel Potter)',
      'Columbo with Peter Falk',
      'PBS Antiques Roadshow',
      'I Love Lucy (The Grape Stomping & Chocolate Factory)'
    ],
    movie: [
      'Casablanca (Humphrey Bogart & Ingrid Bergman)',
      'The Sound of Music (Julie Andrews in the Austrian Alps)',
      'Roman Holiday (Audrey Hepburn & Gregory Peck)',
      'Singin\' in the Rain (Gene Kelly & Debbie Reynolds)',
      'It\'s a Wonderful Life (James Stewart & Donna Reed)'
    ]
  };

  const handleGenerateDiscussion = async () => {
    setIsGenerating(true);

    try {
      const typeLabel = mediaType === 'book' ? 'book' : mediaType === 'tv' ? 'television show' : 'classic movie';
      const prompt = `Act as an expert, warm, and delightful senior living discussion host.
Media Type: ${typeLabel}
Title: "${mediaTitle}"
Resident Notes & Favorite Scene: "${favoriteDetail}"
Star Rating: ${starRating} Stars.
Generate a structured discussion packet containing:
1. Headline
2. A warm 2-paragraph reflection on why this ${typeLabel} touches people's hearts.
3. 3 engaging, open-ended group conversation questions (no spoilers, no wrong answers).
4. Behind-the-scenes historical trivia about the author/actors.
5. A recommended next read or watch.`;

      const response = await aiProvider.generateText(prompt);
      
      setGeneratedOutput({
        headline: `Discussion Guide: ${mediaTitle}`,
        summary: response,
        questions: [
          `What character from ${mediaTitle} did you identify with or admire the most?`,
          `If you could sit down and have coffee with the author or star, what question would you ask?`,
          `How did the setting and atmosphere influence the story's emotional impact?`
        ],
        triviaNugget: `Did you know? During production, the creators focused on genuine human warmth, creating a timeless masterpiece that spans generations.`,
        recommendation: mediaType === 'book' ? 'If you loved this, try "All Creatures Great and Small" or "A Tree Grows in Brooklyn".' : mediaType === 'tv' ? 'Next, enjoy PBS Masterpiece "Victoria" or classic episodes of "The Mary Tyler Moore Show".' : 'Next, watch "Roman Holiday" or "Singin\' in the Rain".'
      });

      speakText(`Here is your ${typeLabel} discussion guide for ${mediaTitle}!`);
    } catch (e) {
      console.error(e);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSaveToMyStuff = () => {
    if (!generatedOutput) return;
    storage.addCreation({
      type: 'story',
      title: `${mediaType.toUpperCase()} Discussion: ${mediaTitle}`,
      category: 'learning',
      originalTranscript: favoriteDetail,
      polishedContent: generatedOutput.summary,
      isFavorite: true,
      isShared: true
    });
    setIsSaved(true);
    speakText('Saved into your My Stuff library!');
  };

  return (
    <div className="max-w-5xl mx-auto py-8 px-4 sm:px-6 space-y-8 select-none">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="btn-senior bg-stone-200 text-stone-800 hover:bg-stone-300 font-bold"
          >
            <ArrowLeft className="w-5 h-5" /> Back
          </button>
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-navy-950">
              The Books, TV & Movie Discussion Club
            </h1>
            <p className="text-stone-600 text-xs sm:text-sm">
              Explore what you are reading and watching — with character debates, trivia, and room questions.
            </p>
          </div>
        </div>
      </div>

      {/* Media Type Switcher: Books / TV / Movies */}
      <div className="flex items-center justify-center gap-3">
        {[
          { id: 'book', label: '📖 Book Club & Stories', icon: BookOpen },
          { id: 'tv', label: '📺 TV Lounge & PBS Masterpiece', icon: Tv },
          { id: 'movie', label: '🎬 Silver Screen Movie Matinee', icon: Film },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = mediaType === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                setMediaType(tab.id as any);
                setMediaTitle(presets[tab.id as keyof typeof presets][0]);
                setGeneratedOutput(null);
              }}
              className={`px-5 py-3 rounded-2xl font-extrabold text-sm sm:text-base flex items-center gap-2 transition-all ${
                isActive
                  ? 'bg-navy-950 text-white shadow-warm-md scale-105'
                  : 'bg-white text-stone-700 border-2 border-stone-200 hover:bg-amber-100'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-amber-300' : 'text-amber-600'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Interactive Builder Form */}
      <div className="card-senior border-4 border-amber-400 bg-white p-6 sm:p-10 space-y-6 shadow-warm-xl">
        {/* Title Input & Quick Presets */}
        <div className="space-y-3">
          <label className="text-xs font-extrabold uppercase tracking-wider text-navy-950 block">
            1. Name the {mediaType === 'book' ? 'Book' : mediaType === 'tv' ? 'TV Program' : 'Movie'}:
          </label>

          <input
            type="text"
            value={mediaTitle}
            onChange={(e) => setMediaTitle(e.target.value)}
            className="w-full p-4 rounded-2xl border-2 border-stone-300 text-lg font-bold text-navy-950 font-sans"
            placeholder="e.g., To Kill a Mockingbird or All Creatures Great and Small..."
          />

          {/* Quick Choice Chips */}
          <div>
            <span className="text-[11px] font-bold text-stone-500 uppercase block mb-1">
              Popular favorites:
            </span>
            <div className="flex flex-wrap gap-2">
              {presets[mediaType].map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => setMediaTitle(item)}
                  className="px-3 py-1 rounded-full text-xs font-bold bg-stone-100 text-stone-800 border hover:bg-amber-100 transition-all"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Favorite Detail / Scene */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-extrabold uppercase tracking-wider text-navy-950 block">
              2. What was your favorite scene, character, or thought?
            </label>
            <button
              onClick={() => startVoiceInput((t) => setFavoriteDetail(t))}
              className={`px-3 py-1 rounded-xl text-xs font-bold flex items-center gap-1.5 ${
                isListening
                  ? 'bg-emerald-600 text-white animate-pulse'
                  : 'bg-amber-100 text-stone-900 border border-amber-400 hover:bg-amber-200'
              }`}
            >
              <Mic className="w-3.5 h-3.5" /> Speak Your Thoughts
            </button>
          </div>

          <textarea
            rows={3}
            value={favoriteDetail}
            onChange={(e) => setFavoriteDetail(e.target.value)}
            placeholder="Speak or type what stayed with you..."
            className="w-full p-3.5 rounded-2xl border-2 border-stone-300 text-sm font-sans"
          />
        </div>

        {/* Rating Stars */}
        <div className="flex items-center gap-3">
          <span className="text-xs font-extrabold uppercase tracking-wider text-stone-600">
            Your Rating:
          </span>
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => setStarRating(star)}
                className="text-2xl hover:scale-125 transition-transform text-amber-400"
              >
                ★
              </button>
            ))}
            <span className="text-xs font-bold text-stone-600 ml-2">({starRating} of 5 Stars)</span>
          </div>
        </div>

        {/* Generate Button */}
        <div className="pt-2 flex justify-end">
          <button
            onClick={handleGenerateDiscussion}
            disabled={isGenerating || !mediaTitle.trim()}
            className="btn-senior-lg bg-emerald-700 text-white hover:bg-emerald-800 font-black px-10 text-lg shadow-warm-md"
          >
            <Sparkles className="w-5 h-5 text-amber-300" />
            {isGenerating ? 'Generating Discussion Packet...' : 'Create Discussion Guide & Questions'}
          </button>
        </div>
      </div>

      {/* Discussion Results & Printable Guide */}
      {generatedOutput && (
        <div className="card-senior border-4 border-emerald-400 bg-white p-6 sm:p-10 space-y-8 printable-activity-sheet shadow-warm-xl">
          {/* Header */}
          <div className="border-b-2 border-stone-300 pb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-xs uppercase font-extrabold text-amber-800 bg-amber-100 px-3 py-1 rounded-full">
                {mediaType === 'book' ? '📖 Book Discussion' : mediaType === 'tv' ? '📺 TV Lounge Guide' : '🎬 Movie Matinee'}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-950 mt-1">
                {generatedOutput.headline}
              </h2>
              <div className="flex items-center gap-1 text-amber-500 text-lg mt-1">
                {'★'.repeat(starRating)}
                <span className="text-xs font-bold text-stone-600 ml-2">Community Rating</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 no-print">
              <button
                onClick={() => speakText(generatedOutput.summary)}
                className="btn-senior bg-amber-100 text-stone-900 border border-amber-400 hover:bg-amber-200 text-xs"
              >
                <Volume2 className="w-3.5 h-3.5 text-emerald-700" /> Read Aloud
              </button>
              <button
                onClick={handleSaveToMyStuff}
                disabled={isSaved}
                className={`btn-senior text-xs ${isSaved ? 'bg-emerald-700 text-white' : 'bg-navy-950 text-white'}`}
              >
                <BookmarkPlus className="w-3.5 h-3.5 text-amber-300" /> {isSaved ? 'Saved in My Stuff' : 'Save'}
              </button>
              <button
                onClick={() => window.print()}
                className="btn-senior bg-stone-100 text-stone-800 border hover:bg-stone-200 text-xs print-keep"
              >
                <Printer className="w-3.5 h-3.5" /> Print Guide
              </button>
            </div>
          </div>

          {/* Core Reflection */}
          <div className="bg-[#FAF6EE] p-6 sm:p-8 rounded-3xl border-2 border-amber-300 font-serif leading-relaxed text-base sm:text-lg text-navy-950 whitespace-pre-line shadow-inner">
            {generatedOutput.summary}
          </div>

          {/* 3 Room Conversation Questions */}
          <div className="space-y-4">
            <h3 className="text-xl font-extrabold text-navy-950 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-amber-600" />
              Conversation Questions for the Room:
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {generatedOutput.questions.map((q, idx) => (
                <div
                  key={idx}
                  className="bg-stone-50 p-4 rounded-2xl border-2 border-stone-200 text-sm font-serif italic text-stone-800 space-y-1 shadow-sm"
                >
                  <span className="text-xs uppercase font-sans font-bold text-amber-800 block">
                    Question {idx + 1}
                  </span>
                  “{q}”
                </div>
              ))}
            </div>
          </div>

          {/* Behind the Scenes Trivia & Next Recommendation */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="bg-amber-50 p-5 rounded-2xl border border-amber-200 space-y-1 text-xs sm:text-sm">
              <h4 className="font-extrabold text-amber-900 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-600" /> Behind-the-Scenes Trivia:
              </h4>
              <p className="text-stone-700">{generatedOutput.triviaNugget}</p>
            </div>

            <div className="bg-emerald-50 p-5 rounded-2xl border border-emerald-200 space-y-1 text-xs sm:text-sm">
              <h4 className="font-extrabold text-emerald-900 flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4 text-emerald-600" /> Recommended Next Pick:
              </h4>
              <p className="text-stone-700">{generatedOutput.recommendation}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
