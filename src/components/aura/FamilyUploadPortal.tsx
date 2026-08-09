import React, { useState } from 'react';
import { storage } from '../../services/storage';
import { useAccessibility } from '../../context/AccessibilityContext';
import { QrCode, Upload, Heart, Mic, ArrowLeft, CheckCircle2, Image as ImageIcon, Send } from 'lucide-react';

interface FamilyUploadPortalProps {
  onBack: () => void;
  onPhotoAdded?: () => void;
}

export const FamilyUploadPortal: React.FC<FamilyUploadPortalProps> = ({ onBack, onPhotoAdded }) => {
  const { speakText, startVoiceInput, isListening } = useAccessibility();

  const [senderName, setSenderName] = useState('Maya');
  const [senderRelation, setSenderRelation] = useState('Granddaughter');
  const [location, setLocation] = useState('Boston, MA');
  const [caption, setCaption] = useState('“Look at what we did this weekend, Grandpa! We love you so much!”');
  const [voiceNoteText, setVoiceNoteText] = useState('Hi Grandpa! We had the best picnic and wanted to send you a giant warm smile!');
  const [uploadedImagePreview, setUploadedImagePreview] = useState<string>(
    'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=1000&auto=format&fit=crop&q=80'
  );
  const [isSuccess, setIsSuccess] = useState(false);

  const samplePhotos = [
    { label: 'Grandchildren at the Park', url: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=1000&auto=format&fit=crop&q=80' },
    { label: 'Birthday Party Celebration', url: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=1000&auto=format&fit=crop&q=80' },
    { label: 'New Family Puppy at Home', url: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=1000&auto=format&fit=crop&q=80' }
  ];

  const handleSendToFrame = () => {
    storage.addAuraPhoto({
      imageUrl: uploadedImagePreview,
      caption: caption,
      senderName: senderName || 'Family Member',
      senderRelation: senderRelation || 'Loved One',
      location: location || 'Home',
      audioTranscription: voiceNoteText,
      isFavorite: true,
      inScrapbook: false
    });

    setIsSuccess(true);
    speakText(`Photo successfully sent to Grandpa's Living Frame! It will appear on screen right now.`);
    if (onPhotoAdded) onPhotoAdded();
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 space-y-8 select-none">
      {/* Header */}
      <div className="flex items-center justify-between border-b pb-4">
        <button
          onClick={onBack}
          className="btn-senior bg-stone-200 text-stone-800 hover:bg-stone-300 font-bold"
        >
          <ArrowLeft className="w-5 h-5" /> Back
        </button>

        <div className="text-right">
          <span className="text-xs uppercase font-black text-amber-800 bg-amber-100 px-3 py-1 rounded-full">
            Family Portal • Frame Code: GRANDPA-LOVE-2026
          </span>
        </div>
      </div>

      <div className="card-senior border-4 border-amber-400 bg-white p-6 sm:p-10 space-y-8 shadow-warm-xl">
        <div className="flex items-center gap-3.5 border-b pb-4 border-amber-200">
          <div className="w-12 h-12 rounded-2xl bg-amber-500 text-stone-950 flex items-center justify-center text-2xl font-bold">
            🔒
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-950">
                Private Family Photo Vault
              </h2>
              <span className="text-[10px] font-black uppercase tracking-wider text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full border border-emerald-300">
                🔒 100% PRIVATE & SECURE
              </span>
            </div>
            <p className="text-stone-600 text-xs sm:text-sm">
              Your family photos and voice recordings are strictly confidential. They are only visible on your family's Living Frame and are never shared publicly or used for AI training.
            </p>
          </div>
        </div>

        {isSuccess ? (
          <div className="bg-emerald-50 border-4 border-emerald-500 p-8 rounded-3xl text-center space-y-4 animate-in zoom-in-95">
            <CheckCircle2 className="w-16 h-16 text-emerald-600 mx-auto" />
            <h3 className="text-2xl sm:text-3xl font-extrabold text-emerald-950">
              Photo Sent to the Living Frame!
            </h3>
            <p className="text-emerald-900 text-base max-w-md mx-auto">
              Your message and picture are now streaming in full screen for your family to enjoy.
            </p>
            <div className="pt-2 flex justify-center gap-3">
              <button
                onClick={() => setIsSuccess(false)}
                className="btn-senior bg-emerald-700 text-white font-extrabold"
              >
                Send Another Photo
              </button>
              <button
                onClick={onBack}
                className="btn-senior bg-white text-stone-800 border"
              >
                View Living Frame
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left: Image Upload & Preview */}
            <div className="space-y-4">
              <label className="text-xs font-extrabold uppercase tracking-wider text-navy-950 block">
                1. Select or Snap a Photo:
              </label>

              <div className="rounded-3xl overflow-hidden border-4 border-amber-300 shadow-md bg-stone-900 h-64 flex items-center justify-center relative group">
                <img
                  src={uploadedImagePreview}
                  alt="Upload Preview"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Sample Photo Pickers */}
              <div className="space-y-1">
                <span className="text-[11px] font-bold text-stone-500 uppercase">
                  Or pick one of these sample family moments:
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {samplePhotos.map((sp, i) => (
                    <div
                      key={i}
                      onClick={() => setUploadedImagePreview(sp.url)}
                      className={`cursor-pointer rounded-xl overflow-hidden border-2 ${
                        uploadedImagePreview === sp.url ? 'border-emerald-600 scale-105' : 'border-stone-200'
                      }`}
                    >
                      <img src={sp.url} alt={sp.label} className="w-full h-16 object-cover" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Upload from Phone / Device */}
              <label className="btn-senior bg-stone-100 text-stone-800 border-2 border-stone-300 hover:bg-stone-200 inline-flex w-full cursor-pointer justify-center">
                <Upload className="w-4 h-4" /> Pick Photo From Phone or Computer
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    if (e.target.files && e.target.files[0]) {
                      const reader = new FileReader();
                      reader.onload = (ev) => {
                        setUploadedImagePreview(ev.target?.result as string);
                      };
                      reader.readAsDataURL(e.target.files[0]);
                    }
                  }}
                />
              </label>
            </div>

            {/* Right: Sender Info & Heartfelt Voice Note */}
            <div className="space-y-4">
              <label className="text-xs font-extrabold uppercase tracking-wider text-navy-950 block">
                2. Who is Sending This?
              </label>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-bold text-stone-500">Your Name</label>
                  <input
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g., Maya"
                    className="w-full p-3 rounded-xl border border-stone-300 font-bold text-sm"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold text-stone-500">Relation</label>
                  <input
                    type="text"
                    value={senderRelation}
                    onChange={(e) => setSenderRelation(e.target.value)}
                    placeholder="e.g., Granddaughter"
                    className="w-full p-3 rounded-xl border border-stone-300 font-bold text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold text-stone-500">Your City / Location</label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g., Boston, MA"
                  className="w-full p-3 rounded-xl border border-stone-300 font-bold text-sm"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-stone-500">Heartfelt Caption on Screen</label>
                <textarea
                  rows={2}
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="What should display under the picture?"
                  className="w-full p-3 rounded-xl border border-stone-300 text-sm font-sans"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-[11px] font-bold text-stone-500">Spoken Voice Note for Grandpa</label>
                  <button
                    onClick={() => startVoiceInput((t) => setVoiceNoteText(t))}
                    className="text-xs text-emerald-800 font-bold flex items-center gap-1"
                  >
                    <Mic className="w-3.5 h-3.5" /> Record Voice
                  </button>
                </div>
                <textarea
                  rows={2}
                  value={voiceNoteText}
                  onChange={(e) => setVoiceNoteText(e.target.value)}
                  placeholder="Type or speak a message they can listen to..."
                  className="w-full p-3 rounded-xl border border-stone-300 text-sm font-sans"
                />
              </div>

              <button
                onClick={handleSendToFrame}
                className="btn-senior-lg bg-emerald-700 text-white hover:bg-emerald-800 font-black w-full text-lg shadow-warm-md"
              >
                <Send className="w-5 h-5" /> Send to Living Frame Now
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
