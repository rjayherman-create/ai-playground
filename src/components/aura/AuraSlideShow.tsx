import React, { useState, useEffect } from 'react';
import { AuraPhoto } from '../../types';
import { storage } from '../../services/storage';
import { useAccessibility } from '../../context/AccessibilityContext';
import {
  Play,
  Pause,
  ArrowLeft,
  ArrowRight,
  Heart,
  Volume2,
  BookmarkPlus,
  QrCode,
  Sparkles,
  Maximize2,
  Send,
  MessageCircle,
  Plus
} from 'lucide-react';

interface AuraSlideShowProps {
  onOpenScrapbook: () => void;
  onOpenUploadPortal: () => void;
  onBack: () => void;
}

export const AuraSlideShow: React.FC<AuraSlideShowProps> = ({
  onOpenScrapbook,
  onOpenUploadPortal,
  onBack
}) => {
  const { speakText, isSpeaking, stopSpeaking } = useAccessibility();
  const [photos, setPhotos] = useState<AuraPhoto[]>(() => storage.getAuraPhotos());
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [sentLoveMessage, setSentLoveMessage] = useState<string | null>(null);

  const currentPhoto = photos[currentIndex] || photos[0];

  // Auto-play slideshow timer (10 seconds per photo)
  useEffect(() => {
    if (!isPlaying || photos.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % photos.length);
    }, 9000);
    return () => clearInterval(interval);
  }, [isPlaying, photos.length]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % photos.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const handleToggleFavorite = () => {
    if (!currentPhoto) return;
    storage.toggleAuraFavorite(currentPhoto.id);
    setPhotos(storage.getAuraPhotos());
  };

  const handlePlayVoiceNote = () => {
    if (!currentPhoto) return;
    const voiceMsg = currentPhoto.audioTranscription || currentPhoto.caption;
    speakText(`Message from your ${currentPhoto.senderRelation}, ${currentPhoto.senderName}: "${voiceMsg}"`);
  };

  const handleSendLoveBack = () => {
    if (!currentPhoto) return;
    const loveText = `Grandpa just saw your photo from ${currentPhoto.location} and sent a giant warm hug back to you, ${currentPhoto.senderName}! ❤️`;
    setSentLoveMessage(loveText);
    speakText(loveText);
    setTimeout(() => setSentLoveMessage(null), 5000);
  };

  if (!currentPhoto) {
    return (
      <div className="card-senior text-center py-20 space-y-4">
        <h3 className="text-2xl font-bold text-navy-950">No Photos in Living Frame Yet</h3>
        <p className="text-stone-600">Your family can send pictures using the upload portal!</p>
        <button onClick={onOpenUploadPortal} className="btn-senior-lg bg-emerald-700 text-white mx-auto">
          Open Family Upload Portal
        </button>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-[#0A0F18] text-white flex flex-col justify-between overflow-hidden select-none">
      {/* Top Header Bar */}
      <header className="p-4 sm:p-6 flex flex-wrap items-center justify-between gap-4 z-20 bg-gradient-to-b from-black/80 to-transparent">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="btn-senior bg-white/10 hover:bg-white/20 text-white backdrop-blur-md text-xs sm:text-sm font-bold border border-white/20"
          >
            <ArrowLeft className="w-4 h-4" /> Exit Frame
          </button>

          <div className="hidden sm:flex items-center gap-2">
            <span className="text-xs uppercase font-extrabold tracking-widest text-amber-400">
              Heirloom Living Frame™
            </span>
            <span className="text-[10px] font-black uppercase text-emerald-300 bg-emerald-950/80 px-2.5 py-0.5 rounded-full border border-emerald-500/60 flex items-center gap-1">
              🔒 Private Family Vault
            </span>
            <div className="text-xs text-stone-300">
              Photo {currentIndex + 1} of {photos.length}
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <button
            onClick={onOpenScrapbook}
            className="btn-senior bg-amber-500 hover:bg-amber-400 text-stone-950 font-black text-xs sm:text-sm shadow-lg"
            title="Design a digital scrapbook keepsake page with this photo"
          >
            <BookmarkPlus className="w-4 h-4" /> Scrapbook Studio
          </button>

          <button
            onClick={onOpenUploadPortal}
            className="btn-senior bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs sm:text-sm shadow-md"
            title="Invite children and grandchildren to send new photos"
          >
            <QrCode className="w-4 h-4" /> Family Upload Portal
          </button>
        </div>
      </header>

      {/* Main Living Photo Screen */}
      <main className="relative flex-1 flex items-center justify-center p-4 sm:p-8">
        <div className="relative w-full max-w-5xl h-[62vh] sm:h-[68vh] rounded-3xl overflow-hidden shadow-2xl border-4 border-amber-400/40 bg-stone-950 flex items-center justify-center">
          {/* Main Photo with Ken Burns Motion Effect */}
          <img
            key={currentPhoto.id}
            src={currentPhoto.imageUrl}
            alt={currentPhoto.caption}
            className="w-full h-full object-contain animate-in fade-in zoom-in-105 duration-1000"
          />

          {/* Sender Badge Overlay */}
          <div className="absolute top-6 left-6 bg-stone-950/80 backdrop-blur-md border border-amber-400/60 text-white px-4 py-2 rounded-2xl flex items-center gap-2.5 shadow-xl">
            <span className="text-2xl">💌</span>
            <div>
              <div className="text-xs uppercase font-extrabold text-amber-300">
                Sent by {currentPhoto.senderName} ({currentPhoto.senderRelation})
              </div>
              <div className="text-[11px] text-stone-300">
                {currentPhoto.location} • {currentPhoto.dateSent}
              </div>
            </div>
          </div>

          {/* Sent Love Notification Banner */}
          {sentLoveMessage && (
            <div className="absolute top-20 left-1/2 -translate-x-1/2 bg-rose-600 text-white px-6 py-3 rounded-2xl font-black text-lg shadow-2xl animate-bounce border-2 border-white">
              {sentLoveMessage}
            </div>
          )}
        </div>
      </main>

      {/* Bottom Caption & Interactive Shelf */}
      <footer className="p-4 sm:p-8 bg-gradient-to-t from-black/95 via-black/80 to-transparent z-20 space-y-4">
        <div className="max-w-4xl mx-auto text-center space-y-3">
          {/* Large Senior-Readable Caption */}
          <h2 className="text-xl sm:text-3xl font-extrabold text-amber-100 font-serif leading-snug drop-shadow-md">
            {currentPhoto.caption}
          </h2>

          {/* Senior Voice & Interaction Actions */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={handlePlayVoiceNote}
              className="btn-senior-lg bg-emerald-600 hover:bg-emerald-500 text-white text-base sm:text-lg font-black px-6 shadow-xl"
            >
              <Volume2 className="w-5 h-5" />
              {isSpeaking ? 'Playing Voice...' : 'Listen to Family Message'}
            </button>

            <button
              onClick={handleSendLoveBack}
              className="btn-senior-lg bg-rose-700 hover:bg-rose-600 text-white text-base sm:text-lg font-black px-6 shadow-xl"
            >
              <Heart className="w-5 h-5 fill-white" />
              Send Love Back to {currentPhoto.senderName}
            </button>

            <button
              onClick={handleToggleFavorite}
              className={`btn-senior text-sm border ${
                currentPhoto.isFavorite
                  ? 'bg-amber-400 text-stone-950 border-amber-300'
                  : 'bg-white/10 text-white border-white/20'
              }`}
            >
              <Heart className={`w-4 h-4 ${currentPhoto.isFavorite ? 'fill-stone-950' : ''}`} />
              {currentPhoto.isFavorite ? 'In Favorites' : 'Favorite'}
            </button>
          </div>
        </div>

        {/* Frame Nav Controls */}
        <div className="flex items-center justify-between max-w-5xl mx-auto pt-2 border-t border-stone-800 text-xs sm:text-sm">
          <button
            onClick={handlePrev}
            className="btn-senior bg-stone-800 hover:bg-stone-700 text-white font-bold"
          >
            <ArrowLeft className="w-4 h-4" /> Previous Photo
          </button>

          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="btn-senior bg-amber-500 hover:bg-amber-400 text-stone-950 font-black px-6"
          >
            {isPlaying ? (
              <>
                <Pause className="w-4 h-4 fill-stone-950" /> Pause Slideshow
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-stone-950" /> Play Slideshow
              </>
            )}
          </button>

          <button
            onClick={handleNext}
            className="btn-senior bg-stone-800 hover:bg-stone-700 text-white font-bold"
          >
            Next Photo <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </footer>
    </div>
  );
};
