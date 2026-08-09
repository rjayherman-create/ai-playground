import React, { useState, useEffect } from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';
import {
  Moon,
  Volume2,
  Sparkles,
  Heart,
  ArrowLeft,
  Pause,
  Play,
  Sun,
  Flame,
  Waves,
  Feather,
  RefreshCcw,
  CheckCircle2
} from 'lucide-react';

interface Soundscape {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  visualBg: string;
  ambientSound: string;
  sensoryPrompt: string;
}

export const calmingSoundscapes: Soundscape[] = [
  {
    id: 'calm-1',
    title: 'Crackling Hearth & Soft Rain on the Window',
    subtitle: 'Warm golden embers and gentle autumn raindrops',
    icon: '🪵',
    visualBg: 'from-amber-950/90 via-stone-900 to-black',
    ambientSound: 'Gentle crackle of pine logs and rhythmic raindrops',
    sensoryPrompt: 'Close your eyes and feel the warmth of the fireplace wrapped in your favorite wool blanket.'
  },
  {
    id: 'calm-2',
    title: 'Dusk Ocean Surf & Purple Sunset',
    subtitle: 'Calm rhythmic tide rolling over smooth sand',
    icon: '🌊',
    visualBg: 'from-purple-950/90 via-indigo-950 to-stone-950',
    ambientSound: 'Soft ocean waves washing up and receding slowly',
    sensoryPrompt: 'Listen to the gentle rhythm of the ocean tide. Breathe in peace, and exhale all worry.'
  },
  {
    id: 'calm-3',
    title: 'Purring Kitten on a Velvet Pillow',
    subtitle: 'Soothing rhythmic cat purr and warmth',
    icon: '🐱',
    visualBg: 'from-rose-950/80 via-stone-900 to-black',
    ambientSound: 'Deep, comforting rhythmic purring vibration',
    sensoryPrompt: 'Picture a gentle, friendly kitten curled up asleep on your lap, purring softly and steadily.'
  },
  {
    id: 'calm-4',
    title: '1940s Piano Lullaby (Nat King Cole & Brahms)',
    subtitle: 'Soft acoustic grand piano chords in a quiet parlor',
    icon: '🎹',
    visualBg: 'from-blue-950/90 via-slate-900 to-stone-950',
    ambientSound: 'Soft, slow classical piano melody with gentle resonance',
    sensoryPrompt: 'Let the sweet, familiar piano notes carry you into peaceful tranquility and quiet comfort.'
  }
];

export const SundowningCalmingStudio: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { speakText, stopSpeaking } = useAccessibility();
  const [selectedSoundscape, setSelectedSoundscape] = useState<Soundscape>(calmingSoundscapes[0]);
  const [isPlayingAudio, setIsPlayingAudio] = useState(true);
  const [breathingPhase, setBreathingPhase] = useState<'breathe-in' | 'hold' | 'breathe-out'>('breathe-in');

  // Breathing pacer cycle: 4s inhale, 3s hold, 5s exhale
  useEffect(() => {
    const cycle = () => {
      setBreathingPhase('breathe-in');
      setTimeout(() => {
        setBreathingPhase('hold');
        setTimeout(() => {
          setBreathingPhase('breathe-out');
        }, 3000);
      }, 4000);
    };

    cycle();
    const interval = setInterval(cycle, 12000);
    return () => clearInterval(interval);
  }, []);

  const handleStartCalmingVoice = () => {
    setIsPlayingAudio(true);
    const speech = `Welcome to the Calming Lounge. You are completely safe and surrounded by love. ${selectedSoundscape.sensoryPrompt}`;
    speakText(speech);
  };

  const handleStopAudio = () => {
    setIsPlayingAudio(false);
    stopSpeaking();
  };

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 space-y-8 select-none text-amber-100">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-amber-900/60 pb-3">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="btn-senior bg-stone-800 text-stone-200 hover:bg-stone-700 font-bold border border-stone-600"
          >
            <ArrowLeft className="w-5 h-5" /> Back
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase font-extrabold text-amber-300 bg-amber-950/80 px-3 py-0.5 rounded-full border border-amber-700">
                Dementia & Memory Care Calming Lounge
              </span>
              <span className="text-xs font-bold text-stone-400">
                Sundowning relief (4:00 PM – 7:00 PM)
              </span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-amber-100 mt-1 font-serif">
              Sundowning & Sensory Calming Studio
            </h1>
          </div>
        </div>

        {/* Ambient Master Toggle */}
        <div className="flex items-center gap-2">
          <button
            onClick={isPlayingAudio ? handleStopAudio : handleStartCalmingVoice}
            className="btn-senior-lg bg-amber-600 hover:bg-amber-500 text-stone-950 font-black text-sm px-6 shadow-xl flex items-center gap-2"
          >
            {isPlayingAudio ? <Pause className="w-5 h-5 fill-stone-950" /> : <Play className="w-5 h-5 fill-stone-950" />}
            <span>{isPlayingAudio ? 'Pause Calming Voice' : 'Play Soothing Voice & Music'}</span>
          </button>
        </div>
      </div>

      {/* Main Sensory Stage with Rhythmic Breathing Pacer */}
      <div className={`card-senior border-4 border-amber-600/60 bg-gradient-to-b ${selectedSoundscape.visualBg} p-8 sm:p-14 space-y-8 rounded-3xl shadow-2xl relative overflow-hidden text-center`}>
        {/* Soft Glowing Candle / Sun Breathing Visualizer */}
        <div className="space-y-4">
          <div className="relative inline-block">
            <div
              className={`w-36 h-36 sm:w-52 sm:h-52 rounded-full bg-gradient-to-tr from-amber-600 via-amber-400 to-yellow-200 text-stone-950 flex items-center justify-center text-6xl shadow-2xl mx-auto border-4 border-amber-200/50 transition-all duration-[3000ms] ease-in-out ${
                breathingPhase === 'breathe-in'
                  ? 'scale-125 ring-8 ring-amber-400/40 opacity-100'
                  : breathingPhase === 'hold'
                  ? 'scale-120 ring-4 ring-amber-300/30'
                  : 'scale-90 ring-0 opacity-75'
              }`}
            >
              {selectedSoundscape.icon}
            </div>
            <span className="absolute -top-2 -right-2 text-3xl animate-pulse">✨</span>
          </div>

          {/* Rhythmic Breathing Text Prompts */}
          <div className="space-y-2 max-w-xl mx-auto">
            <span className="text-xs uppercase font-black tracking-widest text-amber-400">
              Gentle Rhythmic Breathing:
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif font-black text-amber-100 transition-all duration-700">
              {breathingPhase === 'breathe-in' && 'Breathe In Gentle Calm...'}
              {breathingPhase === 'hold' && 'Hold Softly & Feel Safe...'}
              {breathingPhase === 'breathe-out' && 'Gently Release & Relax...'}
            </h2>
            <p className="text-sm sm:text-base font-serif italic text-stone-300 leading-relaxed">
              “{selectedSoundscape.sensoryPrompt}”
            </p>
          </div>
        </div>

        {/* Sensory Affirmation Touchstones */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-amber-900/60 max-w-4xl mx-auto text-xs text-amber-200 font-serif">
          <div className="bg-black/50 p-4 rounded-2xl border border-amber-700/40 flex items-center gap-2.5">
            <Heart className="w-5 h-5 text-rose-400 shrink-0" />
            <span className="text-left font-bold">You are safe, warm, and deeply cared for today.</span>
          </div>
          <div className="bg-black/50 p-4 rounded-2xl border border-amber-700/40 flex items-center gap-2.5">
            <Moon className="w-5 h-5 text-amber-300 shrink-0" />
            <span className="text-left font-bold">Dusk is arriving peacefully, just like it always has.</span>
          </div>
          <div className="bg-black/50 p-4 rounded-2xl border border-amber-700/40 flex items-center gap-2.5">
            <Sparkles className="w-5 h-5 text-yellow-300 shrink-0" />
            <span className="text-left font-bold">Take your time. There is nowhere you need to rush.</span>
          </div>
        </div>
      </div>

      {/* Soundscape Selector Grid */}
      <div className="space-y-4">
        <h3 className="text-xl font-black text-amber-200">
          Choose a Soothing Sensory Soundscape:
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {calmingSoundscapes.map((sound) => {
            const isSelected = selectedSoundscape.id === sound.id;
            return (
              <div
                key={sound.id}
                onClick={() => {
                  setSelectedSoundscape(sound);
                  setIsPlayingAudio(true);
                  speakText(sound.sensoryPrompt);
                }}
                className={`card-senior p-5 border-3 cursor-pointer transition-all flex flex-col justify-between gap-3 shadow-md hover:scale-105 ${
                  isSelected
                    ? 'border-amber-400 bg-stone-900 ring-4 ring-amber-500/30'
                    : 'border-stone-800 bg-stone-950 hover:border-amber-600'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-3xl p-2 bg-stone-900 rounded-2xl border border-stone-700">
                      {sound.icon}
                    </span>
                    {isSelected && (
                      <span className="text-[10px] font-black uppercase text-amber-300 bg-amber-950 px-2.5 py-0.5 rounded-full border border-amber-500">
                        ● Calming Now
                      </span>
                    )}
                  </div>

                  <h4 className="font-extrabold text-amber-100 text-sm leading-snug">
                    {sound.title}
                  </h4>
                  <p className="text-xs text-stone-400 line-clamp-2">
                    {sound.subtitle}
                  </p>
                </div>

                <div className="text-xs font-bold text-amber-400 pt-2 border-t border-stone-800 flex items-center justify-between">
                  <span>{isSelected ? 'Playing Soundscape' : 'Listen Now →'}</span>
                  <Volume2 className="w-3.5 h-3.5" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
