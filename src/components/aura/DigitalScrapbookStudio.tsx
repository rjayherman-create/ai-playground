import React, { useState } from 'react';
import { AuraPhoto, ScrapbookPage, ScrapbookSticker, ScrapbookTheme } from '../../types';
import { storage, defaultScrapbookPages } from '../../services/storage';
import { aiProvider } from '../../services/aiProvider';
import { useAccessibility } from '../../context/AccessibilityContext';
import {
  BookmarkPlus,
  Printer,
  Sparkles,
  Volume2,
  Mic,
  Palette,
  Heart,
  Plus,
  Image as ImageIcon,
  ArrowLeft,
  Download,
  Share2,
  Trash2
} from 'lucide-react';

interface DigitalScrapbookStudioProps {
  onBack: () => void;
}

export const DigitalScrapbookStudio: React.FC<DigitalScrapbookStudioProps> = ({ onBack }) => {
  const { speakText, startVoiceInput, isListening } = useAccessibility();

  const [availablePhotos, setAvailablePhotos] = useState<AuraPhoto[]>(() => storage.getAuraPhotos());
  const [scrapbookPages, setScrapbookPages] = useState<ScrapbookPage[]>(() => storage.getScrapbooks());
  const [selectedPage, setSelectedPage] = useState<ScrapbookPage>(scrapbookPages[0] || defaultScrapbookPages[0]);
  const [currentTheme, setCurrentTheme] = useState<ScrapbookTheme>(selectedPage.theme || 'golden_heritage');
  const [seniorMemorySpeech, setSeniorMemorySpeech] = useState(selectedPage.originalVoiceNote || '');
  const [isAiPolishing, setIsAiPolishing] = useState(false);

  const themes: { id: ScrapbookTheme; label: string; bgClass: string; borderClass: string; icon: string }[] = [
    { id: 'vintage_parchment', label: 'Vintage Parchment', bgClass: 'bg-[#FDF6E2] text-stone-900', borderClass: 'border-[#C8A97E]', icon: '📜' },
    { id: 'golden_heritage', label: 'Golden Heritage', bgClass: 'bg-[#FAF6EE] text-navy-950', borderClass: 'border-amber-400', icon: '👑' },
    { id: 'spring_garden', label: 'Spring Garden', bgClass: 'bg-[#F0F7F2] text-stone-900', borderClass: 'border-emerald-400', icon: '🌸' },
    { id: 'polaroid_1960', label: '1960s Polaroid', bgClass: 'bg-[#F9F7F5] text-stone-900', borderClass: 'border-stone-400', icon: '📷' },
    { id: 'ocean_breeze', label: 'Ocean Breeze', bgClass: 'bg-[#F0F9FF] text-navy-950', borderClass: 'border-sky-400', icon: '🌊' }
  ];

  const availableStickers = [
    { type: 'badge', content: '🌟 Proud Grandparent' },
    { type: 'heart', content: '❤️ Four Generations' },
    { type: 'flower', content: '🌸 Pressed Rose' },
    { type: 'washi_tape', content: 'SUMMER 2026' },
    { type: 'stamp', content: '📮 Heirloom Keepsake' },
    { type: 'ai_quote', content: '“Love reaches across every state line.”' }
  ];

  const handleAddSticker = (sticker: typeof availableStickers[0]) => {
    const newSticker: ScrapbookSticker = {
      id: `st-${Date.now()}`,
      type: sticker.type as any,
      content: sticker.content,
      xPercent: Math.floor(Math.random() * 40) + 20,
      yPercent: Math.floor(Math.random() * 40) + 30,
      rotation: (Math.random() - 0.5) * 12
    };

    const updatedPage: ScrapbookPage = {
      ...selectedPage,
      stickers: [...selectedPage.stickers, newSticker]
    };
    setSelectedPage(updatedPage);
    storage.saveScrapbook(updatedPage);
  };

  const handleTogglePhotoInPage = (photo: AuraPhoto) => {
    let updatedPhotos = [...selectedPage.photos];
    const exists = updatedPhotos.find((p) => p.id === photo.id);
    if (exists) {
      updatedPhotos = updatedPhotos.filter((p) => p.id !== photo.id);
    } else {
      updatedPhotos.push(photo);
    }

    const updatedPage = {
      ...selectedPage,
      photos: updatedPhotos,
      photoIds: updatedPhotos.map((p) => p.id)
    };
    setSelectedPage(updatedPage);
    storage.saveScrapbook(updatedPage);
  };

  const handlePolishMemory = async () => {
    if (!seniorMemorySpeech.trim()) return;
    setIsAiPolishing(true);

    try {
      const generated = await aiProvider.generateText(
        `Transform this authentic grandparent oral memory about their family photographs into a heartwarming, poetic digital scrapbook narrative block for an heirloom family album: "${seniorMemorySpeech}". Keep it heartfelt, warm, and memorable.`
      );
      const updatedPage = {
        ...selectedPage,
        storyText: generated,
        originalVoiceNote: seniorMemorySpeech
      };
      setSelectedPage(updatedPage);
      storage.saveScrapbook(updatedPage);
      speakText('Your memory has been polished into a beautiful scrapbook story!');
    } catch (e) {
      console.error(e);
    } finally {
      setIsAiPolishing(false);
    }
  };

  const handlePrintAlbum = () => {
    window.print();
  };

  const currentThemeConfig = themes.find((t) => t.id === currentTheme) || themes[0];

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 space-y-8 select-none">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-4 no-print">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="btn-senior bg-stone-200 text-stone-800 hover:bg-stone-300 font-bold"
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </button>
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-navy-950">
              Family Scrapbook Keepsake Studio
            </h1>
            <p className="text-stone-600 text-xs sm:text-sm">
              Design heirloom scrapbook pages with incoming photos, decorative stickers, and AI stories.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handlePrintAlbum}
            className="btn-senior bg-navy-950 text-white hover:bg-navy-900 text-sm print-keep"
          >
            <Printer className="w-4 h-4 text-amber-300" />
            Print Scrapbook Page (PDF)
          </button>
        </div>
      </div>

      {/* Editor & Canvas Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Tools, Themes, Voice Memory & Stickers (hidden in print) */}
        <div className="space-y-6 no-print">
          {/* 1. Theme Picker */}
          <div className="card-senior p-5 space-y-3 bg-white">
            <span className="text-xs font-extrabold uppercase text-stone-600 block">
              1. Choose Scrapbook Theme:
            </span>
            <div className="grid grid-cols-2 gap-2">
              {themes.map((th) => (
                <button
                  key={th.id}
                  onClick={() => {
                    setCurrentTheme(th.id);
                    const updated = { ...selectedPage, theme: th.id };
                    setSelectedPage(updated);
                    storage.saveScrapbook(updated);
                  }}
                  className={`p-3 rounded-xl border text-xs font-bold transition-all flex items-center gap-2 ${
                    currentTheme === th.id
                      ? 'bg-amber-100 border-amber-500 text-navy-950 ring-2 ring-amber-300'
                      : 'bg-stone-50 border-stone-200 text-stone-700 hover:bg-stone-100'
                  }`}
                >
                  <span className="text-lg">{th.icon}</span>
                  <span>{th.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 2. Photos From Living Frame */}
          <div className="card-senior p-5 space-y-3 bg-white">
            <span className="text-xs font-extrabold uppercase text-stone-600 block">
              2. Add Photos to This Page:
            </span>
            <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto p-1">
              {availablePhotos.map((p) => {
                const isSelected = selectedPage.photos.some((sp) => sp.id === p.id);
                return (
                  <div
                    key={p.id}
                    onClick={() => handleTogglePhotoInPage(p)}
                    className={`cursor-pointer rounded-xl overflow-hidden border-3 relative group transition-all ${
                      isSelected ? 'border-emerald-600 ring-2 ring-emerald-300 scale-95' : 'border-stone-200 opacity-70'
                    }`}
                  >
                    <img src={p.imageUrl} alt={p.caption} className="w-full h-20 object-cover" />
                    <div className="p-1 bg-stone-900 text-white text-[10px] font-bold truncate">
                      {isSelected ? '✓ In Page' : '+ Add'}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 3. Speak or Polish Memory with AI */}
          <div className="card-senior p-5 space-y-3 bg-white">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase text-stone-600 block">
                3. Tell AI About This Page:
              </span>
              <button
                onClick={() => startVoiceInput((t) => setSeniorMemorySpeech(t))}
                className="text-xs text-emerald-800 font-bold flex items-center gap-1"
              >
                <Mic className="w-3.5 h-3.5" /> {isListening ? 'Listening...' : 'Speak'}
              </button>
            </div>

            <textarea
              rows={3}
              value={seniorMemorySpeech}
              onChange={(e) => setSeniorMemorySpeech(e.target.value)}
              placeholder="Speak what you remember about these photos..."
              className="w-full p-3 rounded-xl border border-stone-300 text-xs font-sans"
            />

            <button
              onClick={handlePolishMemory}
              disabled={isAiPolishing || !seniorMemorySpeech.trim()}
              className="btn-senior bg-emerald-700 text-white hover:bg-emerald-800 text-xs w-full py-2 font-bold disabled:opacity-50"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              {isAiPolishing ? 'Polishing...' : 'Create AI Scrapbook Narrative'}
            </button>
          </div>

          {/* 4. Decorative Stickers & Washi Tape */}
          <div className="card-senior p-5 space-y-3 bg-white">
            <span className="text-xs font-extrabold uppercase text-stone-600 block">
              4. Add Keepsake Stickers & Tape:
            </span>
            <div className="flex flex-wrap gap-2">
              {availableStickers.map((st, i) => (
                <button
                  key={i}
                  onClick={() => handleAddSticker(st)}
                  className="px-3 py-1.5 rounded-full text-xs font-bold bg-amber-50 border border-amber-300 text-navy-950 hover:bg-amber-100 transition-all shadow-sm"
                >
                  + {st.content}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Columns: The Live Printable Scrapbook Canvas */}
        <div className="lg:col-span-2">
          <div
            className={`printable-activity-sheet rounded-3xl p-8 sm:p-12 border-4 shadow-warm-xl space-y-8 min-h-[680px] relative transition-all ${currentThemeConfig.bgClass} ${currentThemeConfig.borderClass}`}
          >
            {/* Page Header */}
            <div className="border-b-2 border-stone-400/50 pb-4 flex items-center justify-between">
              <div>
                <span className="text-xs uppercase font-extrabold tracking-widest text-amber-800">
                  Our Family Keepsake Album
                </span>
                <h2 className="text-2xl sm:text-4xl font-extrabold font-serif">
                  {selectedPage.title}
                </h2>
              </div>
              <div className="text-right text-xs text-stone-600 font-bold">
                {new Date(selectedPage.dateCreated).toLocaleDateString()}
              </div>
            </div>

            {/* Photos Showcase Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {selectedPage.photos.map((photo, pIdx) => (
                <div
                  key={pIdx}
                  className="bg-white p-3 rounded-2xl shadow-lg border-2 border-stone-200 transform rotate-1 hover:rotate-0 transition-transform"
                >
                  <img
                    src={photo.imageUrl}
                    alt={photo.caption}
                    className="w-full h-44 object-cover rounded-xl"
                  />
                  <div className="p-2 space-y-1">
                    <p className="text-xs font-serif italic text-stone-800">
                      {photo.caption}
                    </p>
                    <span className="text-[10px] font-bold text-amber-800 block">
                      — {photo.senderName} ({photo.senderRelation}), {photo.location}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* AI Narrative Memory Block */}
            {selectedPage.storyText && (
              <div className="bg-white/80 backdrop-blur-sm p-6 rounded-3xl border-2 border-amber-300 shadow-md space-y-2">
                <span className="text-xs font-extrabold uppercase tracking-widest text-amber-800 block">
                  Family Story & Memory:
                </span>
                <p className="font-serif italic text-base sm:text-lg text-navy-950 leading-relaxed">
                  “{selectedPage.storyText}”
                </p>
                {selectedPage.originalVoiceNote && (
                  <button
                    onClick={() => speakText(selectedPage.storyText)}
                    className="btn-senior bg-amber-100 text-navy-950 text-xs py-1.5 px-3 hover:bg-amber-200 no-print"
                  >
                    <Volume2 className="w-3.5 h-3.5 text-emerald-700" /> Listen to Oral History
                  </button>
                )}
              </div>
            )}

            {/* Placed Stickers Display */}
            <div className="flex flex-wrap gap-3 pt-2">
              {selectedPage.stickers.map((st) => (
                <div
                  key={st.id}
                  style={{ transform: `rotate(${st.rotation}deg)` }}
                  className="px-4 py-2 rounded-2xl bg-amber-100 border-2 border-amber-400 text-stone-950 text-xs font-black shadow-md inline-flex items-center gap-1.5"
                >
                  <span>{st.content}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
