import React, { useState, useEffect } from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { Mic, MicOff, Check, Edit3, Sparkles, Volume2, X, ArrowRight } from 'lucide-react';

interface VoiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectActivity: (slug: string, query?: string) => void;
}

export const VoiceModal: React.FC<VoiceModalProps> = ({ isOpen, onClose, onSelectActivity }) => {
  const {
    isListening,
    voiceTranscript,
    startVoiceInput,
    stopVoiceInput,
    clearVoiceTranscript,
    speakText
  } = useAccessibility();

  const [mode, setMode] = useState<'listening' | 'review' | 'typing'>('listening');
  const [customText, setCustomText] = useState('');
  const [detectedIntent, setDetectedIntent] = useState<{
    slug: string;
    title: string;
    description: string;
    icon: string;
  } | null>(null);

  useEffect(() => {
    if (isOpen) {
      setMode('listening');
      setCustomText('');
      setDetectedIntent(null);
      clearVoiceTranscript();
      startVoiceInput((transcript) => {
        setCustomText(transcript);
        processIntent(transcript);
        setMode('review');
      });
    } else {
      stopVoiceInput();
    }
  }, [isOpen]);

  useEffect(() => {
    if (voiceTranscript) {
      setCustomText(voiceTranscript);
      processIntent(voiceTranscript);
    }
  }, [voiceTranscript]);

  const processIntent = (input: string) => {
    const lower = input.toLowerCase();
    
    if (lower.includes('trivia') || lower.includes('1960') || lower.includes('sixties')) {
      setDetectedIntent({
        slug: '1960s-trivia',
        title: '1960s Television & Music Trivia',
        description: 'Groovy questions from the 1960s with friendly conversation prompts.',
        icon: '📺'
      });
    } else if (lower.includes('grandchild') || lower.includes('grandson') || lower.includes('granddaughter') || lower.includes('uri')) {
      setDetectedIntent({
        slug: 'story-for-grandchild',
        title: 'Story for My Grandchild',
        description: 'A personalized adventure or bedtime story for your grandchild.',
        icon: '🧸'
      });
    } else if (lower.includes('italy') || lower.includes('rome') || lower.includes('travel') || lower.includes('paris') || lower.includes('vacation')) {
      setDetectedIntent({
        slug: 'virtual-travel',
        title: 'Virtual Travel Club: Rome, Paris & Beyond',
        description: 'Explore the world\'s most beautiful cities with local history & treats.',
        icon: '✈️'
      });
    } else if (lower.includes('picture') || lower.includes('photo') || lower.includes('photograph')) {
      setDetectedIntent({
        slug: 'photo-story',
        title: 'Tell the Story Behind This Photograph',
        description: 'Upload an old snapshot and turn your memories into a family keepsake.',
        icon: '📷'
      });
    } else if (lower.includes('recipe') || lower.includes('cook') || lower.includes('soup') || lower.includes('grandma')) {
      setDetectedIntent({
        slug: 'family-recipe-keeper',
        title: 'Family Recipe Keeper',
        description: 'Save your family cooking secrets and heritage into Our Family Cookbook.',
        icon: '🍲'
      });
    } else if (lower.includes('scam') || lower.includes('safety') || lower.includes('suspicious') || lower.includes('fake')) {
      setDetectedIntent({
        slug: 'scam-detective',
        title: 'Is This a Scam? Safety Detective',
        description: 'Check a suspicious text or call safely without fear.',
        icon: '🛡️'
      });
    } else if (lower.includes('remember') || lower.includes('first car') || lower.includes('childhood')) {
      setDetectedIntent({
        slug: 'remember-when',
        title: 'Remember When? Signature Reminiscence',
        description: 'Warm conversations and memories by decade — no wrong answers.',
        icon: '🚗'
      });
    } else {
      // Default to "Ask AI Anything" or Daily Fun
      setDetectedIntent({
        slug: 'ask-ai-anything',
        title: 'Ask AI Anything',
        description: `We'll explore "${input}" together in simple, clear language!`,
        icon: '✨'
      });
    }
  };

  const handleConfirm = () => {
    if (detectedIntent) {
      onSelectActivity(detectedIntent.slug, customText);
      onClose();
    } else {
      onSelectActivity('ask-ai-anything', customText);
      onClose();
    }
  };

  const examplePhrases = [
    "I want 1960s trivia.",
    "Tell me about Italy.",
    "I'd like to make a story for my grandson.",
    "Help me with an old picture.",
    "I don't know what I want to do."
  ];

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="voice-modal-title"
    >
      <div className="bg-[#FAF7F2] text-[#1E293B] w-full max-w-2xl rounded-3xl border-4 border-amber-400 shadow-2xl p-6 sm:p-8 flex flex-col gap-6 relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-stone-200 text-stone-700 hover:bg-stone-300 transition-colors"
          title="Close voice helper"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-500 text-stone-950 flex items-center justify-center font-bold text-2xl shadow-sm">
            🎤
          </div>
          <div>
            <h2 id="voice-modal-title" className="text-2xl sm:text-3xl font-extrabold text-navy-900">
              Just Talk to Me
            </h2>
            <p className="text-stone-600 text-sm sm:text-base">
              Speak naturally in your normal voice. AI will guide you!
            </p>
          </div>
        </div>

        {/* Voice Waveform Animation or State */}
        {mode === 'listening' && (
          <div className="bg-amber-100/70 border-2 border-amber-300 rounded-2xl p-6 flex flex-col items-center justify-center text-center gap-4">
            <div className="relative">
              <div className="w-20 h-20 rounded-full bg-amber-500 text-stone-950 flex items-center justify-center shadow-lg animate-bounce">
                <Mic className="w-10 h-10" />
              </div>
              <div className="absolute inset-0 rounded-full bg-amber-400 animate-ping opacity-25"></div>
            </div>
            
            <div>
              <p className="text-xl font-bold text-navy-950">
                {isListening ? "I'm listening to you now..." : "Press microphone to speak"}
              </p>
              <p className="text-stone-600 text-sm mt-1">
                Say what you would like to do, explore, or remember.
              </p>
            </div>

            {/* Live partial transcription */}
            {customText && (
              <div className="bg-white p-4 rounded-xl border border-amber-200 w-full text-lg font-medium text-navy-900">
                "{customText}"
              </div>
            )}

            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  stopVoiceInput();
                  setMode('review');
                }}
                className="btn-senior bg-navy-900 text-white hover:bg-navy-800"
              >
                I'm Done Speaking
              </button>
              <button
                onClick={() => setMode('typing')}
                className="btn-senior bg-stone-200 text-stone-800 hover:bg-stone-300"
              >
                <Edit3 className="w-5 h-5" /> Type Instead
              </button>
            </div>
          </div>
        )}

        {/* Review Transcription Step: "HERE'S WHAT I HEARD" */}
        {mode === 'review' && (
          <div className="flex flex-col gap-4">
            <div className="bg-white p-5 rounded-2xl border-2 border-amber-400 shadow-sm">
              <span className="text-xs uppercase font-extrabold tracking-wider text-amber-700 block mb-1">
                HERE'S WHAT I HEARD:
              </span>
              <p className="text-xl sm:text-2xl font-bold text-navy-950 italic">
                "{customText || 'Play 1960s trivia'}"
              </p>
            </div>

            {/* Smart Suggested Activity Match */}
            {detectedIntent && (
              <div className="bg-amber-50 p-4 rounded-2xl border border-amber-300 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <span className="text-3xl">{detectedIntent.icon}</span>
                  <div>
                    <h4 className="font-extrabold text-navy-950 text-lg">
                      {detectedIntent.title}
                    </h4>
                    <p className="text-stone-600 text-xs sm:text-sm">
                      {detectedIntent.description}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Actions: THAT'S RIGHT / FIX IT */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={handleConfirm}
                className="btn-senior-lg flex-1 bg-emerald-700 text-white hover:bg-emerald-800 text-lg font-extrabold shadow-md"
              >
                <Check className="w-6 h-6 text-emerald-200" />
                THAT'S RIGHT — LET'S GO!
              </button>
              
              <button
                onClick={() => setMode('typing')}
                className="btn-senior bg-amber-100 text-stone-900 border-2 border-amber-400 hover:bg-amber-200"
              >
                <Edit3 className="w-5 h-5" />
                FIX IT
              </button>
              
              <button
                onClick={() => {
                  setCustomText('');
                  clearVoiceTranscript();
                  setMode('listening');
                  startVoiceInput((t) => {
                    setCustomText(t);
                    processIntent(t);
                    setMode('review');
                  });
                }}
                className="btn-senior bg-stone-200 text-stone-800 hover:bg-stone-300"
              >
                <Mic className="w-5 h-5" />
                SPEAK AGAIN
              </button>
            </div>
          </div>
        )}

        {/* Typing Fallback */}
        {mode === 'typing' && (
          <div className="flex flex-col gap-4">
            <label className="text-base font-bold text-navy-950">
              Type what you'd like to do in plain words:
            </label>
            <textarea
              rows={3}
              value={customText}
              onChange={(e) => {
                setCustomText(e.target.value);
                processIntent(e.target.value);
              }}
              placeholder="e.g., I want 1960s trivia, or tell me about Rome..."
              className="w-full p-4 text-lg rounded-2xl border-2 border-amber-400 focus:outline-none focus:ring-4 focus:ring-amber-200 font-sans"
              autoFocus
            />

            <div className="flex items-center justify-between gap-3">
              <button
                onClick={() => {
                  setMode('listening');
                  startVoiceInput((t) => {
                    setCustomText(t);
                    processIntent(t);
                    setMode('review');
                  });
                }}
                className="btn-senior bg-stone-200 text-stone-800 hover:bg-stone-300"
              >
                <Mic className="w-5 h-5" /> Switch to Speaking
              </button>

              <button
                onClick={handleConfirm}
                disabled={!customText.trim()}
                className="btn-senior bg-emerald-700 text-white hover:bg-emerald-800 font-bold px-8 disabled:opacity-50"
              >
                Let's Try It <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {/* Helpful speech examples */}
        <div className="border-t border-stone-200 pt-4">
          <p className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">
            Try saying anything like:
          </p>
          <div className="flex flex-wrap gap-2">
            {examplePhrases.map((phrase, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setCustomText(phrase);
                  processIntent(phrase);
                  setMode('review');
                  speakText(phrase);
                }}
                className="text-xs bg-white text-navy-900 border border-stone-300 px-3 py-1.5 rounded-full hover:border-amber-500 hover:bg-amber-50 font-medium transition-all"
              >
                “{phrase}”
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
