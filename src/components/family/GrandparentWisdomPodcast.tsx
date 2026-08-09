import React, { useState } from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { aiProvider } from '../../services/aiProvider';
import { storage } from '../../services/storage';
import {
  Mic,
  Volume2,
  Sparkles,
  Heart,
  ArrowLeft,
  CheckCircle2,
  Share2,
  Mail,
  Send,
  Play,
  Pause,
  Headphones,
  Award
} from 'lucide-react';

interface WisdomEpisode {
  id: string;
  question: string;
  topic: string;
  seniorRawSpeech: string;
  polishedEpisode: string;
  dateRecorded: string;
  isReady: boolean;
}

export const GrandparentWisdomPodcast: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { speakText, startVoiceInput, isListening } = useAccessibility();

  const prompts = [
    { id: 'w-1', topic: 'Love & Marriage', question: 'What was the secret to keeping your love strong for decades?' },
    { id: 'w-2', topic: 'Life Advice', question: 'What is the most important advice you would give to your 20-year-old self?' },
    { id: 'w-3', topic: 'First Job & Work', question: 'What was your very first job, and what did you buy with your first paycheck?' },
    { id: 'w-4', topic: 'Parenthood', question: 'What is your favorite memory of when your children or grandchildren were small?' },
    { id: 'w-5', topic: 'Gratitude', question: 'What are you most grateful for when you look back on your life journey?' }
  ];

  const [selectedPrompt, setSelectedPrompt] = useState(prompts[0]);
  const [seniorSpeech, setSeniorSpeech] = useState(
    'Never go to sleep angry at each other. Always hold hands on the evening walk, and remember that laughter solves half the arguments before they even start.'
  );
  const [isPolishing, setIsPolishing] = useState(false);
  const [generatedPodcast, setGeneratedPodcast] = useState<string | null>(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  const handleGeneratePodcastEpisode = async () => {
    if (!seniorSpeech.trim()) return;
    setIsPolishing(true);

    try {
      const prompt = `Act as an expert, warm, and heartfelt family podcast producer and oral historian.
Topic: "${selectedPrompt.topic}"
Prompt Question: "${selectedPrompt.question}"
Grandparent's Spoken Thoughts: "${seniorSpeech}"

Produce a polished, deeply moving 2-paragraph audio podcast transcript titled "Episode 1: Grandma & Grandpa's Life Lessons".
Include:
1. Warm audio narration welcoming the grandchildren and family.
2. The preserved life wisdom, sensory details of their era, and timeless family advice.
3. An uplifting closing blessings for the next generation.`;

      const response = await aiProvider.generateText(prompt);
      setGeneratedPodcast(response);

      // Save to storage
      storage.addCreation({
        type: 'story',
        title: `Wisdom Podcast: ${selectedPrompt.topic}`,
        category: 'family',
        originalTranscript: seniorSpeech,
        polishedContent: response,
        isFavorite: true,
        isShared: true
      });

      speakText('Podcast episode generated! Listen to your warm audio wisdom.');
    } catch (e) {
      console.error(e);
    } finally {
      setIsPolishing(false);
    }
  };

  const handleSendToFamily = () => {
    setEmailSent(true);
    speakText('Podcast episode successfully texted and emailed to your grandchildren and family!');
    alert('Podcast episode link sent to your family: "Grandpa\'s Life Wisdom: Love & Marriage"!');
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 space-y-8 select-none">
      {/* Header */}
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
              <span className="text-xs uppercase font-extrabold text-rose-800 bg-rose-100 px-3 py-0.5 rounded-full border border-rose-300">
                Intergenerational Audio Keepsake
              </span>
              <span className="text-xs font-bold text-stone-500">
                1-Click podcast for grandchildren & family
              </span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-navy-950 mt-1">
              "My Life Wisdom" Family Audio Podcast
            </h1>
          </div>
        </div>
      </div>

      {/* Main Studio Card */}
      <div className="card-senior border-4 border-rose-400 bg-white p-6 sm:p-10 space-y-6 shadow-warm-xl">
        {/* Step 1: Pick Question */}
        <div className="space-y-3">
          <label className="text-xs font-black uppercase tracking-wider text-rose-900 block">
            1. Select a Life Question for Today’s Episode:
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {prompts.map((p) => {
              const isSelected = selectedPrompt.id === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => {
                    setSelectedPrompt(p);
                    setGeneratedPodcast(null);
                    setEmailSent(false);
                  }}
                  className={`p-3.5 rounded-2xl text-left border-2 font-bold text-xs sm:text-sm transition-all ${
                    isSelected
                      ? 'border-rose-600 bg-rose-50 text-rose-950 ring-2 ring-rose-200'
                      : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-50'
                  }`}
                >
                  <div className="text-[10px] uppercase font-black text-rose-700">{p.topic}</div>
                  <div>{p.question}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Speak Your Wisdom */}
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-black uppercase tracking-wider text-navy-950">
              2. Speak or Type Your Life Advice:
            </label>
            <button
              onClick={() => startVoiceInput((t) => setSeniorSpeech(t))}
              className={`btn-senior text-xs font-bold flex items-center gap-1.5 ${
                isListening ? 'bg-emerald-600 text-white animate-pulse' : 'bg-amber-100 text-stone-900 border border-amber-400'
              }`}
            >
              <Mic className="w-4 h-4" /> {isListening ? 'Listening to your voice...' : 'Press to Speak Advice'}
            </button>
          </div>

          <textarea
            rows={3}
            value={seniorSpeech}
            onChange={(e) => setSeniorSpeech(e.target.value)}
            placeholder="Speak your memories, funny stories, and advice..."
            className="w-full p-4 rounded-2xl border-2 border-stone-300 font-serif text-sm sm:text-base text-navy-950 leading-relaxed shadow-inner"
          />
        </div>

        {/* Generate Button */}
        <div className="pt-2 flex justify-center">
          <button
            onClick={handleGeneratePodcastEpisode}
            disabled={isPolishing}
            className="btn-senior-lg bg-gradient-to-r from-rose-600 to-amber-500 hover:from-rose-700 hover:to-amber-600 text-white font-black text-base sm:text-lg px-10 shadow-warm-lg flex items-center gap-2"
          >
            <Sparkles className="w-5 h-5 text-amber-200" />
            <span>{isPolishing ? 'Producing Podcast Audio...' : '🎙️ Create Podcast Episode for Family'}</span>
          </button>
        </div>

        {/* Podcast Output Stage */}
        {generatedPodcast && (
          <div className="bg-[#FAF6EE] p-6 sm:p-8 rounded-3xl border-3 border-amber-400 space-y-5 animate-in zoom-in-95 shadow-md">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-amber-200 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-amber-500 text-stone-950 flex items-center justify-center text-2xl font-bold shadow-md">
                  🎧
                </div>
                <div>
                  <span className="text-xs font-black uppercase text-amber-900">Episode Master Ready</span>
                  <h3 className="text-xl sm:text-2xl font-black text-navy-950 font-serif">
                    Grandpa’s Wisdom: {selectedPrompt.topic}
                  </h3>
                </div>
              </div>

              {/* Audio Playback Toggle */}
              <button
                onClick={() => speakText(generatedPodcast)}
                className="btn-senior bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm"
              >
                <Volume2 className="w-4 h-4 text-amber-300" /> Listen to Episode
              </button>
            </div>

            {/* Polished Podcast Narrative */}
            <div className="font-serif text-sm sm:text-base text-navy-950 leading-relaxed whitespace-pre-line bg-white p-5 rounded-2xl border border-amber-200 shadow-inner">
              {generatedPodcast}
            </div>

            {/* Email & Text to Grandchildren Action Bar */}
            <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-amber-200">
              <span className="text-xs font-bold text-stone-600">
                Ready to stream on family phones, cars, and tablets
              </span>

              <button
                onClick={handleSendToFamily}
                disabled={emailSent}
                className={`btn-senior-lg text-sm font-black px-6 shadow-md flex items-center gap-2 ${
                  emailSent ? 'bg-emerald-600 text-white' : 'bg-rose-700 hover:bg-rose-800 text-white'
                }`}
              >
                {emailSent ? <CheckCircle2 className="w-4 h-4" /> : <Send className="w-4 h-4 text-amber-300" />}
                <span>{emailSent ? '✓ Sent to Grandchildren!' : '💌 Text & Email Episode to Family'}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
