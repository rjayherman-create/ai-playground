import React, { useState, useEffect } from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { soundscapeSynthesizer, SoundscapeType } from '../../services/soundscapeSynthesizer';
import {
  Moon,
  Volume2,
  VolumeX,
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
  CheckCircle2,
  Sliders
} from 'lucide-react';

interface Soundscape {
  id: string;
  synthType: SoundscapeType;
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
    synthType: 'fireplace',
    title: 'Crackling Hearth & Soft Rain on the Window',
    subtitle: 'Warm golden embers and gentle autumn raindrops',
    icon: '🪵',
    visualBg: 'from-amber-950/90 via-stone-900 to-black',
    ambientSound: 'Gentle crackle of pine logs and rhythmic raindrops',
    sensoryPrompt: 'Close your eyes and feel the warmth of the fireplace wrapped in your favorite wool blanket.'
  },
  {
    id: 'calm-2',
    synthType: 'ocean',
    title: 'Dusk Ocean Surf & Purple Sunset',
    subtitle: 'Calm rhythmic tide rolling over smooth sand',
    icon: '🌊',
    visualBg: 'from-purple-950/90 via-indigo-950 to-stone-950',
    ambientSound: 'Soft ocean waves washing up and receding slowly',
    sensoryPrompt: 'Listen to the gentle rhythm of the ocean tide. Breathe in peace, and exhale all worry.'
  },
  {
    id: 'calm-3',
    synthType: 'piano_lullaby',
    title: '432Hz Acoustic Piano Lullaby (Nat King Cole & Brahms)',
    subtitle: 'Soft acoustic grand piano chords in a quiet parlor',
    icon: '🎹',
    visualBg: 'from-blue-950/90 via-slate-900 to-stone-950',
    ambientSound: 'Soft, slow classical piano melody with gentle resonance',
    sensoryPrompt: 'Let the sweet, familiar piano notes carry you into peaceful tranquility and quiet comfort.'
  },
  {
    id: 'calm-4',
    synthType: 'purr',
    title: 'Purring Kitten on a Velvet Pillow',
    subtitle: 'Soothing rhythmic cat purr and warmth',
    icon: '🐱',
    visualBg: 'from-rose-950/80 via-stone-900 to-black',
    ambientSound: 'Deep, comforting rhythmic purring vibration',
    sensoryPrompt: 'Picture a gentle, friendly kitten curled up asleep on your lap, purring softly and steadily.'
  },
  {
    id: 'calm-5',
    synthType: 'rain',
    title: 'Gentle Summer Rain & Window Breeze',
    subtitle: 'Delicate rain patter on garden leaves',
    icon: '🌧️',
    visualBg: 'from-teal-950/90 via-slate-900 to-stone-950',
    ambientSound: 'Rhythmic rainfall and soft wind chimes',
    sensoryPrompt: 'Listen to the gentle rain nourishing the green garden outside your cozy room.'
  }
];

export const SundowningCalmingStudio: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { speakText, stopSpeaking } = useAccessibility();
  const [selectedSoundscape, setSelectedSoundscape] = useState<Soundscape>(calmingSoundscapes[0]);
  const [isPlayingAudio, setIsPlayingAudio] = useState(true);
  const [volume, setVolume] = useState(0.6);
  const [isMuted, setIsMuted] = useState(false);
  const [breathingPhase, setBreathingPhase] = useState<'breathe-in' | 'hold' | 'breathe-out'>('breathe-in');

  // Start synthesizer on soundscape change
  useEffect(() => {
    if (isPlayingAudio && !isMuted) {
      soundscapeSynthesizer.play(selectedSoundscape.synthType);
      soundscapeSynthesizer.setVolume(volume);
    } else {
      soundscapeSynthesizer.stop();
    }

    return () => {
      soundscapeSynthesizer.stop();
    };
  }, [selectedSoundscape, isPlayingAudio, isMuted]);

  // Breathing pacer cycle: 4s inhale, 3s hold, 5s exhale (12-second relaxing cycle)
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

  const handleSelectSoundscape = (soundscape: Soundscape) => {
    setSelectedSoundscape(soundscape);
    setIsPlayingAudio(true);
    soundscapeSynthesizer.play(soundscape.synthType);
    speakText(`Now playing ${soundscape.title}. ${soundscape.sensoryPrompt}`);
  };

  const handleTogglePlay = () => {
    if (isPlayingAudio) {
      soundscapeSynthesizer.stop();
      setIsPlayingAudio(false);
    } else {
      soundscapeSynthesizer.play(selectedSoundscape.synthType);
      setIsPlayingAudio(true);
      speakText(`Resumed ${selectedSoundscape.title}.`);
    }
  };

  const handleToggleMute = () => {
    const muted = soundscapeSynthesizer.toggleMute();
    setIsMuted(muted);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    soundscapeSynthesizer.setVolume(val);
  };

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 space-y-8 select-none text-amber-100">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-amber-900/60 pb-3">
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              soundscapeSynthesizer.stop();
              onBack();
            }}
            className="btn-senior bg-stone-800 text-stone-200 hover:bg-stone-700 font-bold border border-stone-600 text-xs"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase font-extrabold text-amber-300 bg-amber-950/80 px-3 py-0.5 rounded-full border border-amber-700">
                Dementia & Memory Care Calming Lounge
              </span>
              <span className="hidden sm:inline text-xs font-bold text-stone-400">
                Sundowning relief (4:00 PM – 7:00 PM)
              </span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-amber-200 mt-1 font-serif">
              Sundowning & Sensory Relaxation Sanctuary
            </h1>
          </div>
        </div>

        {/* Live Audio Controls (Volume & Mute) */}
        <div className="flex items-center gap-3 bg-stone-900/90 p-2 sm:px-4 sm:py-2 rounded-2xl border border-amber-500/40 shadow-md">
          <button
            onClick={handleTogglePlay}
            className="btn-senior bg-amber-500 hover:bg-amber-400 text-stone-950 px-3 py-1.5 rounded-xl font-black text-xs flex items-center gap-1.5"
          >
            {isPlayingAudio ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
            <span>{isPlayingAudio ? 'Pause Sound' : 'Play Sound'}</span>
          </button>

          <button
            onClick={handleToggleMute}
            className="text-stone-300 hover:text-white p-1.5 rounded-lg border border-stone-700 bg-stone-800"
            title={isMuted ? 'Unmute' : 'Mute'}
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
          </button>

          <div className="hidden sm:flex items-center gap-1.5">
            <span className="text-[10px] uppercase font-bold text-stone-400">Vol:</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={handleVolumeChange}
              className="w-20 accent-amber-400 cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Main Sensory Immersion Stage */}
      <div className={`card-senior border-4 border-amber-500/80 bg-gradient-to-br ${selectedSoundscape.visualBg} p-6 sm:p-12 rounded-3xl shadow-2xl space-y-8 transition-all duration-1000`}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Golden Rhythmic Breathing Pacer */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center space-y-6 text-center">
            <div className="relative flex items-center justify-center w-64 h-64 sm:w-80 sm:h-80">
              {/* Outer Golden Glow Circle */}
              <div
                className={`absolute rounded-full border-4 border-amber-400/40 bg-amber-400/10 transition-all duration-1000 ${
                  breathingPhase === 'breathe-in'
                    ? 'w-64 h-64 sm:w-80 sm:h-80 scale-100 opacity-100 shadow-[0_0_60px_rgba(251,191,36,0.5)]'
                    : breathingPhase === 'hold'
                    ? 'w-64 h-64 sm:w-80 sm:h-80 scale-105 opacity-90 shadow-[0_0_80px_rgba(251,191,36,0.7)]'
                    : 'w-44 h-44 sm:w-56 sm:h-56 scale-75 opacity-40 shadow-none'
                }`}
              />

              {/* Inner Pulsing Core */}
              <div
                className={`relative w-40 h-40 sm:w-52 sm:h-52 rounded-full bg-gradient-to-tr from-amber-500 via-amber-400 to-yellow-200 text-stone-950 font-serif flex flex-col items-center justify-center p-4 shadow-2xl transition-all duration-1000 ${
                  breathingPhase === 'breathe-in' ? 'scale-100' : breathingPhase === 'hold' ? 'scale-105' : 'scale-90'
                }`}
              >
                <span className="text-4xl mb-1">{selectedSoundscape.icon}</span>
                <span className="text-xl sm:text-2xl font-black uppercase tracking-wider text-stone-950">
                  {breathingPhase === 'breathe-in' && 'Breathe In...'}
                  {breathingPhase === 'hold' && 'Gently Hold...'}
                  {breathingPhase === 'breathe-out' && 'Breathe Out...'}
                </span>
                <span className="text-[10px] sm:text-xs font-extrabold text-stone-800 tracking-widest mt-1">
                  {breathingPhase === 'breathe-in' && '4 Seconds In'}
                  {breathingPhase === 'hold' && '3 Seconds Rest'}
                  {breathingPhase === 'breathe-out' && '5 Seconds Slow'}
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-amber-200/80 font-serif italic max-w-md">
              “Follow the gentle golden circle. Inhale peace, exhale tension. You are calm and safe.”
            </p>
          </div>

          {/* Right: Soundscape Story & Sensory Prompts */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-black uppercase tracking-widest text-amber-400 bg-amber-950/80 px-3 py-1 rounded-full border border-amber-600 inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" /> Active Ambient Soundscape
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-amber-100 font-serif leading-tight">
                {selectedSoundscape.title}
              </h2>
              <p className="text-amber-200/90 text-sm sm:text-base font-serif">
                {selectedSoundscape.subtitle}
              </p>
            </div>

            {/* Guided Sensory Meditation Box */}
            <div className="bg-black/60 backdrop-blur-md p-6 rounded-2xl border-2 border-amber-500/40 space-y-3">
              <span className="text-xs font-extrabold uppercase text-amber-400 flex items-center gap-1.5">
                <Heart className="w-4 h-4 text-rose-400" /> Guided Memory & Sensory Calm:
              </span>
              <p className="text-base sm:text-lg font-serif italic text-stone-100 leading-relaxed">
                “{selectedSoundscape.sensoryPrompt}”
              </p>
            </div>

            {/* Live Status Indicator */}
            <div className="bg-stone-900/80 p-4 rounded-xl border border-stone-700 flex items-center justify-between text-xs text-stone-300">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                <span className="text-emerald-300 font-bold">Web Audio Synthesizer Live:</span>
                <span>{selectedSoundscape.ambientSound}</span>
              </div>
              <span className="text-amber-300 font-mono">432Hz Harmonic</span>
            </div>
          </div>
        </div>
      </div>

      {/* Soundscape Selector Cards */}
      <div className="space-y-4">
        <h3 className="text-xl font-black text-amber-200 flex items-center gap-2">
          <span>🌿</span> Choose an Ambient Soundscape:
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {calmingSoundscapes.map((item) => (
            <div
              key={item.id}
              onClick={() => handleSelectSoundscape(item)}
              className={`p-5 rounded-3xl border-3 cursor-pointer transition-all flex flex-col justify-between space-y-3 ${
                selectedSoundscape.id === item.id
                  ? 'bg-amber-950/80 border-amber-400 ring-4 ring-amber-400/40 shadow-xl scale-[1.02]'
                  : 'bg-stone-900/80 border-stone-700 hover:border-amber-500 hover:bg-stone-800'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-3xl">{item.icon}</span>
                  {selectedSoundscape.id === item.id && (
                    <span className="text-[10px] font-black uppercase bg-emerald-500 text-stone-950 px-2.5 py-0.5 rounded-full">
                      ● Active Sound
                    </span>
                  )}
                </div>
                <h4 className="font-extrabold text-amber-100 text-base font-serif">{item.title}</h4>
                <p className="text-xs text-stone-400">{item.subtitle}</p>
              </div>
              <button className="text-xs font-bold text-amber-400 flex items-center gap-1 pt-1 text-left">
                <span>Play this soundscape →</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
