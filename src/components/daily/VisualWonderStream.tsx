import React, { useState, useEffect } from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { aiProvider } from '../../services/aiProvider';
import { storage } from '../../services/storage';
import {
  Sparkles,
  RefreshCw,
  Heart,
  Volume2,
  BookmarkPlus,
  ArrowRight,
  Maximize2,
  Tv,
  MessageCircle,
  Wand2,
  Eye
} from 'lucide-react';

export interface WonderImage {
  id: string;
  title: string;
  category: 'nostalgia' | 'nature' | 'animals' | 'ai_art' | 'history';
  categoryLabel: string;
  imageUrl: string;
  caption: string;
  discussionPrompt: string;
  historicalNote: string;
}

export const initialWonderImages: WonderImage[] = [
  {
    id: 'w-1',
    title: '1957 Turquoise Chevrolet Bel Air on Ocean Drive',
    category: 'nostalgia',
    categoryLabel: 'Classic Nostalgia',
    imageUrl: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1000&auto=format&fit=crop&q=80',
    caption: 'Classic chrome fins gleaming in the golden summer sunset by the wooden boardwalk.',
    discussionPrompt: 'Did you or your parents have a favorite car with chrome fins or bench seats?',
    historicalNote: 'The 1957 Chevy Bel Air is considered by many to be one of the most iconic American automobiles ever built.'
  },
  {
    id: 'w-2',
    title: 'Golden Sunset over the Amalfi Coast, Italy',
    category: 'nature',
    categoryLabel: 'Scenic Wonders',
    imageUrl: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=1000&auto=format&fit=crop&q=80',
    caption: 'Pastel cliffside villas cascading down to the sparkling Mediterranean Sea.',
    discussionPrompt: 'Have you ever traveled to the Mediterranean or dreamed of sitting at an Italian cafe with lemon gelato?',
    historicalNote: 'The Amalfi Coast was designated a UNESCO World Heritage site for its breathtaking vertical topography and lemon groves.'
  },
  {
    id: 'w-3',
    title: 'Golden Retriever Puppy Enjoying the Morning Sun',
    category: 'animals',
    categoryLabel: 'Heartwarming Animals',
    imageUrl: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=1000&auto=format&fit=crop&q=80',
    caption: 'A friendly golden retriever smiling warmly in a field of green clover.',
    discussionPrompt: 'What was the name of your first family pet, and what funny tricks did they do?',
    historicalNote: 'Golden retrievers are renowned for their gentle temperament, loyalty, and expressive friendly smiles.'
  },
  {
    id: 'w-4',
    title: 'Cozy Autumn Cottage in the Vermont Maple Woods',
    category: 'ai_art',
    categoryLabel: 'AI Art Gallery',
    imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1000&auto=format&fit=crop&q=80',
    caption: 'Warm amber chimney smoke rising through crisp autumn foliage and pumpkins on the porch.',
    discussionPrompt: 'Do you love the aroma of warm apple cider and maple leaves in October?',
    historicalNote: 'New England foliage attracts millions of travelers every autumn to witness the brilliant scarlet and golden hues.'
  },
  {
    id: 'w-5',
    title: 'Vintage 1950s Jukebox & Cherry Soda Fountain',
    category: 'nostalgia',
    categoryLabel: 'Classic Nostalgia',
    imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1000&auto=format&fit=crop&q=80',
    caption: 'Neon lights bubbling as vinyl 45s drop onto the turntable for a nickel.',
    discussionPrompt: 'What was your favorite song to punch into the jukebox with your friends?',
    historicalNote: 'Wurlitzer and Seeburg jukeboxes filled diners with the sounds of Elvis Presley, Chuck Berry, and Patti Page.'
  },
  {
    id: 'w-6',
    title: 'Mount Fuji Surrounded by Spring Cherry Blossoms',
    category: 'nature',
    categoryLabel: 'Scenic Wonders',
    imageUrl: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1000&auto=format&fit=crop&q=80',
    caption: 'Snowcapped peak rising majestically above pink sakura blossoms in Japan.',
    discussionPrompt: 'What is the most magnificent mountain or nature view you have ever seen in person?',
    historicalNote: 'Cherry blossom season (Hanami) has been celebrated for over a thousand years with outdoor picnics and poetry.'
  }
];

export const VisualWonderStream: React.FC<{
  onSelectActivity: (slug: string) => void;
}> = ({ onSelectActivity }) => {
  const { speakText } = useAccessibility();
  const [images, setImages] = useState<WonderImage[]>(initialWonderImages);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeImage, setActiveImage] = useState<WonderImage>(initialWonderImages[0]);
  const [isAiGenerating, setIsAiGenerating] = useState(false);
  const [aiStory, setAiStory] = useState<string | null>(null);

  // Auto-cycle Photo of the Day every 15s if idle
  useEffect(() => {
    const timer = setInterval(() => {
      setImages((prev) => {
        const nextIdx = (prev.findIndex((img) => img.id === activeImage.id) + 1) % prev.length;
        setActiveImage(prev[nextIdx]);
        return prev;
      });
    }, 14000);
    return () => clearInterval(timer);
  }, [activeImage]);

  const filteredImages = images.filter((img) => {
    if (selectedCategory === 'all') return true;
    return img.category === selectedCategory;
  });

  const handleShuffleNewImages = async () => {
    setIsAiGenerating(true);
    try {
      const generated = await aiProvider.generateText(
        'Generate a fresh, heartwarming visual memory scene for older adults. Describe an iconic 1960s seaside boardwalk with cotton candy, vintage merry-go-round, and ocean waves.'
      );
      setAiStory(generated);
      speakText('Here is a fresh new visual memory for you to explore!');
    } catch (e) {
      console.error(e);
    } finally {
      setIsAiGenerating(false);
    }
  };

  const handleTellAiAboutPhoto = async () => {
    setIsAiGenerating(true);
    try {
      const prompt = `Write a nostalgic, heartwarming 2-paragraph story and conversation memory inspired by this photograph: "${activeImage.title}". Caption: "${activeImage.caption}". Focus on warmth, sensory details of the era, and uplifting memories for older adults.`;
      const response = await aiProvider.generateText(prompt);
      setAiStory(response);
      speakText(`Here is the story behind ${activeImage.title}!`);
    } catch (e) {
      console.error(e);
    } finally {
      setIsAiGenerating(false);
    }
  };

  const handlePushToLivingFrame = () => {
    storage.addAuraPhoto({
      imageUrl: activeImage.imageUrl,
      caption: `“${activeImage.caption}”`,
      senderName: 'Visual Wonder Stream',
      senderRelation: 'Daily Inspiration',
      location: activeImage.categoryLabel,
      audioTranscription: activeImage.discussionPrompt,
      isFavorite: true,
      inScrapbook: true
    });
    speakText(`Added ${activeImage.title} to your Living Frame and Scrapbook!`);
    alert(`Photo "${activeImage.title}" has been added to your Living Frame!`);
  };

  return (
    <div className="space-y-6 select-none">
      {/* Masthead Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-stone-300 pb-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-rose-400 text-stone-950 flex items-center justify-center text-2xl font-bold shadow-md">
            🖼️
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase font-extrabold text-amber-800 bg-amber-100 px-3 py-0.5 rounded-full border border-amber-300">
                Visual Wonder Stream
              </span>
              <span className="text-xs font-bold text-stone-500">
                Fresh daily pictures to inspire smiles & memories
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-navy-950 mt-0.5">
              Daily Visual Inspiration & Memory Gallery
            </h2>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleShuffleNewImages}
            disabled={isAiGenerating}
            className="btn-senior bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs sm:text-sm font-black shadow-md flex items-center gap-1.5"
          >
            <RefreshCw className={`w-4 h-4 ${isAiGenerating ? 'animate-spin' : ''}`} />
            <span>{isAiGenerating ? 'Generating Art...' : 'Discover Fresh Photos'}</span>
          </button>
        </div>
      </div>

      {/* Category Filter Chips */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'all', label: '🌟 All Wonders' },
          { id: 'nostalgia', label: '📻 Classic 1950s & 60s Nostalgia' },
          { id: 'nature', label: '🏔️ Scenic World Landscapes' },
          { id: 'animals', label: '🐾 Heartwarming Pets & Wildlife' },
          { id: 'ai_art', label: '🎨 AI Art Masterpieces' },
        ].map((tab) => {
          const isActive = selectedCategory === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setSelectedCategory(tab.id)}
              className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-extrabold transition-all ${
                isActive
                  ? 'bg-navy-950 text-white shadow-md scale-105'
                  : 'bg-white text-stone-700 border-2 border-stone-200 hover:bg-amber-100'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Hero Showcase Display Stage (Big Picture + Deep Discussion) */}
      <div className="card-senior border-4 border-amber-400 bg-white p-6 sm:p-10 space-y-6 shadow-warm-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Large Photo Stage with Ken Burns Zoom */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden border-4 border-stone-800 shadow-2xl bg-stone-950 relative group h-72 sm:h-[420px] flex items-center justify-center">
            <img
              src={activeImage.imageUrl}
              alt={activeImage.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
            />

            {/* Category Tag Overlay */}
            <div className="absolute top-4 left-4 bg-stone-950/80 backdrop-blur-md border border-amber-400 text-white px-3.5 py-1 rounded-full text-xs font-black">
              {activeImage.categoryLabel}
            </div>

            {/* Living Frame Push Button */}
            <button
              onClick={handlePushToLivingFrame}
              className="absolute bottom-4 right-4 bg-amber-500 hover:bg-amber-400 text-stone-950 px-4 py-2 rounded-2xl text-xs font-black shadow-xl flex items-center gap-1.5 border border-white"
              title="Add this photo to your permanent Living Frame stream"
            >
              <Tv className="w-4 h-4" /> Stream on Living Frame
            </button>
          </div>

          {/* Right Story & Conversation Stimulator */}
          <div className="lg:col-span-5 space-y-4">
            <div>
              <span className="text-[10px] font-black uppercase text-amber-800 tracking-wider">
                Photo of the Day
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-navy-950 font-serif leading-tight">
                {activeImage.title}
              </h3>
            </div>

            <p className="text-stone-700 text-sm sm:text-base font-serif italic leading-relaxed">
              “{activeImage.caption}”
            </p>

            {/* Discussion Question Box */}
            <div className="bg-[#FAF6EE] p-5 rounded-2xl border-2 border-amber-300 space-y-1.5 shadow-inner">
              <span className="text-xs font-extrabold uppercase tracking-wider text-amber-900 flex items-center gap-1.5">
                <MessageCircle className="w-4 h-4 text-amber-700" /> Room Conversation Starter:
              </span>
              <p className="text-sm sm:text-base font-serif font-bold text-navy-950">
                “{activeImage.discussionPrompt}”
              </p>
            </div>

            {/* Historical Nugget */}
            <div className="text-xs text-stone-600 space-y-1">
              <span className="font-bold text-stone-800 block">💡 Historical Fact:</span>
              <p>{activeImage.historicalNote}</p>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-wrap gap-2.5">
              <button
                onClick={handleTellAiAboutPhoto}
                disabled={isAiGenerating}
                className="btn-senior bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold shadow-sm flex items-center gap-1.5"
              >
                <Wand2 className="w-3.5 h-3.5 text-amber-300" />
                {isAiGenerating ? 'AI Crafting Story...' : 'Ask AI to Tell the Story'}
              </button>

              <button
                onClick={() => speakText(`${activeImage.title}. ${activeImage.caption}. Question: ${activeImage.discussionPrompt}`)}
                className="btn-senior bg-stone-100 hover:bg-stone-200 text-navy-950 text-xs font-bold border border-stone-300"
              >
                <Volume2 className="w-3.5 h-3.5 text-emerald-700" /> Read Aloud
              </button>
            </div>
          </div>
        </div>

        {/* AI Generated Memory Story Expansion */}
        {aiStory && (
          <div className="bg-[#FAF6EE] p-6 sm:p-8 rounded-3xl border-2 border-amber-400 space-y-3 animate-in zoom-in-95 shadow-md">
            <div className="flex items-center justify-between border-b border-amber-200 pb-2">
              <span className="text-xs font-black uppercase text-amber-900 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-600" /> AI Memory Story:
              </span>
              <button
                onClick={() => speakText(aiStory)}
                className="text-xs font-bold text-emerald-800 flex items-center gap-1 hover:underline"
              >
                <Volume2 className="w-3.5 h-3.5" /> Listen to Story
              </button>
            </div>
            <div className="font-serif text-sm sm:text-base text-navy-950 leading-relaxed whitespace-pre-line">
              {aiStory}
            </div>
          </div>
        )}
      </div>

      {/* Grid of Other Wonder Images to Click & Explore */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-extrabold text-navy-950 text-lg">
            Tap Any Image to Explore & Discuss:
          </h3>
          <span className="text-xs text-stone-500 font-bold">
            {filteredImages.length} Curated Images
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {filteredImages.map((img) => {
            const isSelected = activeImage.id === img.id;
            return (
              <div
                key={img.id}
                onClick={() => {
                  setActiveImage(img);
                  setAiStory(null);
                }}
                className={`group cursor-pointer rounded-2xl overflow-hidden border-3 transition-all relative ${
                  isSelected
                    ? 'border-amber-500 ring-4 ring-amber-200 scale-105 shadow-md'
                    : 'border-stone-200 hover:border-amber-400 opacity-80 hover:opacity-100'
                }`}
              >
                <div className="h-28 overflow-hidden bg-stone-900">
                  <img
                    src={img.imageUrl}
                    alt={img.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-2 bg-white text-[11px] font-bold text-navy-950 truncate">
                  {img.title}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
