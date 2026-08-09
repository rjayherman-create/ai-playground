import React, { useState } from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { storage } from '../../services/storage';
import { aiProvider } from '../../services/aiProvider';
import {
  Sparkles,
  RefreshCw,
  Tv,
  Heart,
  Volume2,
  Share2,
  Wand2,
  Calendar,
  Compass,
  ArrowRight,
  Maximize2,
  MessageCircle,
  Eye,
  Camera,
  Image as ImageIcon
} from 'lucide-react';

export interface WonderImage {
  id: string;
  title: string;
  category: 'nostalgia' | 'nature' | 'animals' | 'ai_art' | 'history';
  categoryLabel: string;
  decade?: '1940s' | '1950s' | '1960s' | '1970s';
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
    categoryLabel: '1950s Classic Cars',
    decade: '1950s',
    imageUrl: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1200&auto=format&fit=crop&q=80',
    caption: 'Classic gleaming chrome fins and whitewall tires basking in the golden summer sunset by the seaside boardwalk.',
    discussionPrompt: 'Did you or your parents have a favorite car with chrome fins, push-button radios, or big bench seats?',
    historicalNote: 'The 1957 Chevy Bel Air remains one of the most celebrated American icons of post-war design and craftsmanship.'
  },
  {
    id: 'w-2',
    title: 'Golden Sunset over the Amalfi Coast, Italy',
    category: 'nature',
    categoryLabel: 'Scenic World Wonders',
    imageUrl: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=1200&auto=format&fit=crop&q=80',
    caption: 'Pastel cliffside villas cascading gracefully down to the crystal blue Mediterranean Sea surrounded by fragrant lemon groves.',
    discussionPrompt: 'Have you ever traveled to Europe or dreamed of sitting at an Italian seaside cafe with fresh lemon gelato?',
    historicalNote: 'The Amalfi Coast is a UNESCO World Heritage site celebrated for its centuries-old vertical architecture and terraced vineyards.'
  },
  {
    id: 'w-3',
    title: 'Smiling Golden Retriever in a Sunlit Clover Meadow',
    category: 'animals',
    categoryLabel: 'Heartwarming Animals',
    imageUrl: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=1200&auto=format&fit=crop&q=80',
    caption: 'A friendly golden retriever smiling happily with ears perked up in a field of morning dew and wildflowers.',
    discussionPrompt: 'What was the name of your first family pet, and what funny little quirks or tricks did they have?',
    historicalNote: 'Golden retrievers are globally renowned for their affectionate temperament, patience with children, and loyal companionship.'
  },
  {
    id: 'w-4',
    title: 'Cozy Autumn Maple Cabin in the Vermont Woods',
    category: 'ai_art',
    categoryLabel: 'AI Art Masterpiece',
    imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200&auto=format&fit=crop&q=80',
    caption: 'Gentle woodsmoke curling from a stone chimney nestled among brilliant scarlet maples and pumpkins on the porch.',
    discussionPrompt: 'Do you love the cozy aroma of warm spiced apple cider, cinnamon donuts, and crisp autumn leaves in October?',
    historicalNote: 'New England foliage attracts millions of travelers every autumn to witness sugar maple trees turn brilliant shades of crimson and gold.'
  },
  {
    id: 'w-5',
    title: 'Vintage 1950s Neon Jukebox & Corner Soda Fountain',
    category: 'nostalgia',
    categoryLabel: '1950s Diner Memories',
    decade: '1950s',
    imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&auto=format&fit=crop&q=80',
    caption: 'Bubbling glass neon tubes and polished red vinyl barstools where an ice cream float cost a single dime.',
    discussionPrompt: 'What was your favorite record to punch into the jukebox with friends after school — rockabilly, swing, or doo-wop?',
    historicalNote: 'Wurlitzer and Seeburg jukeboxes dominated American malt shops in the 1950s, spinning 45 RPM vinyl singles.'
  },
  {
    id: 'w-6',
    title: 'Steam Engine Express Crossing Glenfinnan Viaduct',
    category: 'history',
    categoryLabel: 'Golden Era Railway',
    decade: '1940s',
    imageUrl: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=1200&auto=format&fit=crop&q=80',
    caption: 'A majestic black steam locomotive blowing billowing white clouds as it glides over ancient stone mountain arches.',
    discussionPrompt: 'Do you remember the distinctive whistle of a steam train and taking long scenic train trips across the countryside?',
    historicalNote: 'Steam locomotives powered the world throughout the 19th and early 20th centuries, uniting cities with luxury dining cars.'
  },
  {
    id: 'w-7',
    title: 'Apollo 11 Saturn V Launch Pad — July 16, 1969',
    category: 'history',
    categoryLabel: '1960s Moon Landing',
    decade: '1960s',
    imageUrl: 'https://images.unsplash.com/photo-1517976487507-5b3b4a45097c?w=1200&auto=format&fit=crop&q=80',
    caption: 'The mighty 363-foot rocket thundering into the blue Florida sky on humanity’s historic voyage to walk upon the Moon.',
    discussionPrompt: 'Where were you on the night of July 20, 1969, when Neil Armstrong took “one small step for man” on the Moon?',
    historicalNote: 'Over 650 million people worldwide gathered around cathode-ray tube TVs to watch the live Apollo 11 lunar broadcast.'
  },
  {
    id: 'w-8',
    title: 'Majestic Half Dome at Sunset in Yosemite Valley',
    category: 'nature',
    categoryLabel: 'National Parks Wonder',
    imageUrl: 'https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=1200&auto=format&fit=crop&q=80',
    caption: 'Towering 4,000-foot granite cliffs glowing in rose and gold twilight reflected in the pristine Merced River.',
    discussionPrompt: 'Have you ever smelled the crisp pine trees of Yosemite, the Great Smokies, or the Rocky Mountains?',
    historicalNote: 'Naturalist John Muir and President Theodore Roosevelt camped together in Yosemite in 1903, inspiring the U.S. National Park system.'
  },
  {
    id: 'w-9',
    title: 'Vintage Record Player Spinning 1970s Golden Vinyl',
    category: 'nostalgia',
    categoryLabel: '1970s Vinyl Era',
    decade: '1970s',
    imageUrl: 'https://images.unsplash.com/photo-1539185441755-769473a23570?w=1200&auto=format&fit=crop&q=80',
    caption: 'The warm, crackling tone of a diamond stylus needle dropping into the grooves of classic acoustic folk and rock.',
    discussionPrompt: 'Who was your favorite artist to listen to on vinyl — Simon & Garfunkel, The Beatles, Carole King, or John Denver?',
    historicalNote: 'Vinyl LP record albums provided full gatefold jacket art, printed lyric sheets, and warm analog acoustic sound.'
  },
  {
    id: 'w-10',
    title: 'Big Band Swing Ballroom Dancing — 1940s Elegance',
    category: 'nostalgia',
    categoryLabel: '1940s Swing Era',
    decade: '1940s',
    imageUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1200&auto=format&fit=crop&q=80',
    caption: 'Couples dancing the Foxtrot and Lindy Hop under glittering chandeliers to Glenn Miller and Tommy Dorsey swing.',
    discussionPrompt: 'Did you enjoy going to high school dances, ballrooms, or USO events with big brass swing bands?',
    historicalNote: 'Big Band swing music united the home front during the 1940s with uplifting horn arrangements and dance halls across America.'
  },
  {
    id: 'w-11',
    title: 'Two Fluffy Kitten Best Friends Cuddling in a Basket',
    category: 'animals',
    categoryLabel: 'Heartwarming Animals',
    imageUrl: 'https://images.unsplash.com/photo-1548802673-380ab8ebc7b7?w=1200&auto=format&fit=crop&q=80',
    caption: 'Soft purring tabby and white kittens curled together peacefully in a handwoven wicker blanket basket.',
    discussionPrompt: 'Did you ever have a sweet kitten or cat that loved curling up in your lap while reading or knitting?',
    historicalNote: 'Scientific studies show that a cat’s gentle purring frequency (20-140 Hz) lowers blood pressure and promotes calm.'
  },
  {
    id: 'w-12',
    title: 'Magnificent Grand Canyon Sunrise from the South Rim',
    category: 'nature',
    categoryLabel: 'Scenic World Wonders',
    imageUrl: 'https://images.unsplash.com/photo-1474044159687-1ee9f3a51722?w=1200&auto=format&fit=crop&q=80',
    caption: 'Mile-deep layered crimson and amber canyon walls catching the first rays of morning desert sunshine.',
    discussionPrompt: 'Have you ever stood at the edge of the Grand Canyon and looked across that vast, breathtaking mile-deep view?',
    historicalNote: 'Carved over 6 million years by the Colorado River, the Grand Canyon exposes nearly 2 billion years of Earth’s geological history.'
  }
];

export const VisualWonderStream: React.FC = () => {
  const { speakText } = useAccessibility();
  const [images, setImages] = useState<WonderImage[]>(initialWonderImages);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isAiGenerating, setIsAiGenerating] = useState(false);

  const activeImage = images[activeImageIndex] || images[0];

  const filteredImages = images.filter((img) => {
    if (selectedCategory === 'all') return true;
    return img.category === selectedCategory;
  });

  const handleNext = () => {
    setActiveImageIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrev = () => {
    setActiveImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleShuffleNewImages = () => {
    setIsAiGenerating(true);
    setTimeout(() => {
      // Rotate list
      const shuffled = [...images].sort(() => Math.random() - 0.5);
      setImages(shuffled);
      setActiveImageIndex(0);
      setIsAiGenerating(false);
      speakText('Here are fresh photographs and memory inspirations for you!');
    }, 600);
  };

  const handleTellAiAboutPhoto = async () => {
    setIsAiGenerating(true);
    speakText(`Let's hear a story about ${activeImage.title}...`);
    try {
      const textResponse = await aiProvider.generateText(
        `Tell an affectionate, nostalgic, 3-paragraph memory story celebrating "${activeImage.title}". Incorporate this context: "${activeImage.caption}". Conclude with 2 heartfelt conversation questions for a senior group or family.`
      );
      setIsAiGenerating(false);
      speakText(textResponse);
      alert(`Story from AI Playground:\n\n${textResponse}`);
    } catch (e) {
      setIsAiGenerating(false);
      speakText(`Here is a wonderful memory about ${activeImage.title}. ${activeImage.caption}`);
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
    <div className="space-y-6 select-none max-w-full overflow-hidden">
      {/* Masthead Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-stone-300 pb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-rose-400 text-stone-950 flex items-center justify-center text-xl sm:text-2xl font-bold shadow-md">
            🖼️
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] sm:text-xs uppercase font-extrabold text-amber-800 bg-amber-100 px-2.5 py-0.5 rounded-full border border-amber-300">
                Visual Wonder Stream
              </span>
              <span className="hidden sm:inline text-xs font-bold text-stone-500">
                Fresh daily pictures to inspire smiles & memories
              </span>
            </div>
            <h2 className="text-xl sm:text-3xl font-black text-navy-950 mt-0.5 leading-tight">
              Daily Visual Inspiration & Memory Gallery
            </h2>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleShuffleNewImages}
            disabled={isAiGenerating}
            className="btn-senior bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-black shadow-md flex items-center gap-1.5"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isAiGenerating ? 'animate-spin' : ''}`} />
            <span>{isAiGenerating ? 'Discovering...' : 'Discover Fresh Photos'}</span>
          </button>
        </div>
      </div>

      {/* Category Filter Chips (Horizontally scrollable on mobile) */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {[
          { id: 'all', label: '🌟 All Wonders' },
          { id: 'nostalgia', label: '📻 Classic 1940s-70s Nostalgia' },
          { id: 'nature', label: '🏔️ Scenic World Landscapes' },
          { id: 'animals', label: '🐾 Heartwarming Pets & Wildlife' },
          { id: 'history', label: '🚀 Historic Milestones' },
          { id: 'ai_art', label: '🎨 AI Art Masterpieces' },
        ].map((tab) => {
          const isActive = selectedCategory === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setSelectedCategory(tab.id)}
              className={`px-3.5 py-1.5 rounded-2xl text-xs font-extrabold whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-navy-950 text-white shadow-md scale-105'
                  : 'bg-white text-stone-700 border border-stone-300 hover:bg-amber-100'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Hero Showcase Display Stage (Big Picture + Deep Discussion) */}
      <div className="card-senior border-4 border-amber-400 bg-white p-4 sm:p-8 space-y-6 shadow-warm-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Left Large Photo Stage with Ken Burns Zoom */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden border-4 border-stone-800 shadow-2xl bg-stone-950 relative group h-64 sm:h-[400px] flex items-center justify-center">
            <img
              src={activeImage.imageUrl}
              alt={activeImage.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
            />

            {/* Category Tag Overlay */}
            <div className="absolute top-3 left-3 sm:top-4 sm:left-4 bg-stone-950/80 backdrop-blur-md border border-amber-400 text-white px-3 py-0.5 sm:px-3.5 sm:py-1 rounded-full text-[11px] sm:text-xs font-black">
              {activeImage.categoryLabel}
            </div>

            {/* Living Frame Push Button */}
            <button
              onClick={handlePushToLivingFrame}
              className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 bg-amber-500 hover:bg-amber-400 text-stone-950 px-3 py-1.5 sm:px-4 sm:py-2 rounded-2xl text-xs font-black shadow-xl flex items-center gap-1.5 border border-white"
              title="Add this photo to your permanent Living Frame stream"
            >
              <Tv className="w-3.5 h-3.5" /> <span className="hidden sm:inline">Stream on</span> Living Frame
            </button>
          </div>

          {/* Right Story & Conversation Stimulator */}
          <div className="lg:col-span-5 space-y-3.5">
            <div>
              <span className="text-[10px] font-black uppercase text-amber-800 tracking-wider">
                Photo of the Day
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-navy-950 font-serif leading-tight">
                {activeImage.title}
              </h3>
            </div>

            <p className="text-stone-700 text-xs sm:text-sm font-serif italic leading-relaxed">
              “{activeImage.caption}”
            </p>

            {/* Discussion Question Box */}
            <div className="bg-[#FAF6EE] p-4 sm:p-5 rounded-2xl border-2 border-amber-300 space-y-1.5 shadow-inner">
              <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-amber-900 flex items-center gap-1.5">
                <MessageCircle className="w-4 h-4 text-amber-700" /> Room Conversation Starter:
              </span>
              <p className="text-xs sm:text-sm font-serif font-bold text-navy-950 leading-snug">
                “{activeImage.discussionPrompt}”
              </p>
            </div>

            {/* Historical Nugget */}
            <div className="text-xs text-stone-600 space-y-0.5">
              <span className="font-bold text-stone-800 block">💡 Historical Fact:</span>
              <p>{activeImage.historicalNote}</p>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-wrap gap-2">
              <button
                onClick={handleTellAiAboutPhoto}
                disabled={isAiGenerating}
                className="btn-senior bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold shadow-sm flex items-center gap-1.5"
              >
                <Wand2 className="w-3.5 h-3.5 text-amber-300" />
                {isAiGenerating ? 'AI Crafting Story...' : 'Ask AI to Tell Story'}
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

        {/* Thumbnail Carousel Picker */}
        <div className="border-t border-stone-200 pt-4">
          <span className="text-[10px] font-black uppercase text-stone-500 tracking-wider block mb-2">
            Click Any Image to Explore:
          </span>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 sm:gap-3">
            {images.slice(0, 6).map((img, idx) => (
              <div
                key={img.id}
                onClick={() => setActiveImageIndex(idx)}
                className={`cursor-pointer rounded-xl overflow-hidden border-2 transition-all aspect-video relative group ${
                  activeImageIndex === idx ? 'border-amber-500 ring-2 ring-amber-400 scale-105 shadow-md' : 'border-stone-300 hover:border-amber-400 opacity-80 hover:opacity-100'
                }`}
              >
                <img src={img.imageUrl} alt={img.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-[10px] font-bold p-1 text-center">
                  {img.title}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
