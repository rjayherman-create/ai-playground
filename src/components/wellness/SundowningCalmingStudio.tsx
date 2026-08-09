import React, { useState, useEffect, useRef } from 'react';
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
  Sliders,
  Radio
} from 'lucide-react';

interface Soundscape {
  id: string;
  synthType: SoundscapeType;
  title: string;
  subtitle: string;
  icon: string;
  visualBg: string;
  audioStreamUrl: string;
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
    audioStreamUrl: 'https://cdn.pixabay.com/download/audio/2022/05/16/audio_c89a0b16f3.mp3',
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
    audioStreamUrl: 'https://cdn.pixabay.com/download/audio/2021/09/06/audio_24f4a3ad7f.mp3',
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
    audioStreamUrl: 'https://cdn.pixabay.com/download/audio/2022/01/18/audio_d0a13f69d2.mp3',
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
    audioStreamUrl: 'https://cdn.pixabay.com/download/audio/2022/03/15/audio_c8b6b0a701.mp3',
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
    audioStreamUrl: 'https://cdn.pixabay.com/download/audio/2022/05/16/audio_db6591201e.mp3',
    ambientSound: 'Rhythmic rainfall and soft garden breezes',
    sensoryPrompt: 'Listen to the gentle rain nourishing the green garden outside your cozy room.'
  }
];

export const SundowningCalmingStudio: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { speakText, stopSpeaking } = useAccessibility();
  const [selectedSoundscape, setSelectedSoundscape] = useState<Soundscape>(calmingSoundscapes[0]);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [hasStartedOnce, setHasStartedOnce] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [breathingPhase, setBreathingPhase] = useState<'breathe-in' | 'hold' | 'breathe-out'>('breathe-in');

  const audioRef = useRef<HTMLAudioElement | null>(null);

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

  // Sync audio volume
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
    soundscapeSynthesizer.setVolume(isMuted ? 0 : volume);
  }, [volume, isMuted]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      soundscapeSynthesizer.stop();
    };
  }, []);

  const startSoundscape = (soundscape: Soundscape) => {
    setIsPlayingAudio(true);
    setHasStartedOnce(true);
    setSelectedSoundscape(soundscape);

    // 1. Try HTML5 Audio Stream
    if (audioRef.current) {
      audioRef.current.src = soundscape.audioStreamUrl;
      audioRef.current.volume = isMuted ? 0 : volume;
      audioRef.current.play().catch(() => {
        // Fallback to Web Audio Synthesizer
        soundscapeSynthesizer.play(soundscape.synthType);
      });
    } else {
      soundscapeSynthesizer.play(soundscape.synthType);
    }

    // Also run synthesizer in tandem for rich organic depth
    soundscapeSynthesizer.play(soundscape.synthType);
  };

  const handleSelectSoundscape = (soundscape: Soundscape) => {
    startSoundscape(soundscape);
    speakText(`Now playing ${soundscape.title}. ${soundscape.sensoryPrompt}`);
  };

  const handleTogglePlay = () => {
    if (isPlayingAudio) {
      if (audioRef.current) audioRef.current.pause();
      soundscapeSynthesizer.stop();
      setIsPlayingAudio(false);
    } else {
      startSoundscape(selectedSoundscape);
      speakText(`Resumed ${selectedSoundscape.title}.`);
    }
  };

  const handleToggleMute = () => {
    const nextMute = !isMuted;
    setIsMuted(nextMute);
    if (audioRef.current) {
      audioRef.current.volume = nextMute ? 0 : volume;
    }
    soundscapeSynthesizer.toggleMute();
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (audioRef.current && !isMuted) {
      audioRef.current.volume = val;
    }
    soundscapeSynthesizer.setVolume(val);
  };

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 space-y-8 select-none text-amber-100">
      {/* Hidden Audio Stream Element */}
      <audio
        ref={audioRef}
        loop
        playsInline
        onError={() => {
          // Fallback seamlessly to Web Audio synthesizer
          soundscapeSynthesizer.play(selectedSoundscape.synthType);
        }}
      />

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-amber-900/60 pb-3">
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              if (audioRef.current) audioRef.current.pause();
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
            className={`btn-senior px-4 py-2 rounded-xl font-black text-xs sm:text-sm flex items-center gap-2 shadow-lg transition-transform active:scale-95 ${
              isPlayingAudio ? 'bg-amber-400 text-stone-950 ring-2 ring-amber-300' : 'bg-emerald-600 hover:bg-emerald-500 text-white'
            }`}
          >
            {isPlayingAudio ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
            <span>{isPlayingAudio ? 'Pause Sound' : 'Play Sound Now'}</span>
          </button>

          <button
            onClick={handleToggleMute}
            className="text-stone-300 hover:text-white p-2 rounded-lg border border-stone-700 bg-stone-800"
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

      {/* Prominent Play Banner when Audio is Paused */}
      {!isPlayingAudio && (
        <div
          onClick={() => startSoundscape(selectedSoundscape)}
          className="bg-gradient-to-r from-emerald-700 via-emerald-600 to-teal-700 hover:from-emerald-600 hover:to-teal-600 text-white p-4 sm:p-5 rounded-3xl border-3 border-emerald-300 shadow-2xl flex flex-wrap items-center justify-between gap-4 cursor-pointer animate-pulse select-none"
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white text-emerald-900 flex items-center justify-center font-extrabold text-2xl shadow-md">
              ▶️
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-black">
                Click Here to Start Calming Music & Soundscapes
              </h3>
              <p className="text-xs sm:text-sm text-emerald-100 font-serif">
                Currently loaded: {selectedSoundscape.title}
              </p>
            </div>
          </div>
          <button className="bg-white text-emerald-950 px-5 py-2.5 rounded-2xl font-black text-xs sm:text-sm shadow-md">
            Start Audio Now →
          </button>
        </div>
      )}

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
              <div className="flex items-center gap-2">
                <span className="text-xs font-black uppercase tracking-widest text-amber-400 bg-amber-950/80 px-3 py-1 rounded-full border border-amber-600 inline-flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" /> Active Ambient Soundscape
                </span>
                {isPlayingAudio && (
                  <span className="text-[10px] font-black uppercase bg-emerald-500 text-stone-950 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-stone-950 animate-ping" /> Live Sound Active
                  </span>
                )}
              </div>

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

            {/* Live Audio Status & Visualizer Bars */}
            <div className="bg-stone-900/80 p-4 rounded-xl border border-stone-700 flex items-center justify-between text-xs text-stone-300">
              <div className="flex items-center gap-2">
                <span className={`w-2.5 h-2.5 rounded-full ${isPlayingAudio ? 'bg-emerald-400 animate-ping' : 'bg-stone-500'}`} />
                <span className="text-emerald-300 font-bold">{isPlayingAudio ? 'Audio Playing:' : 'Audio Paused:'}</span>
                <span>{selectedSoundscape.ambientSound}</span>
              </div>

              {/* Animated visualizer bars */}
              {isPlayingAudio && (
                <div className="flex items-end gap-1 h-5">
                  <span className="w-1 bg-amber-400 animate-pulse h-3 rounded-full" />
                  <span className="w-1 bg-amber-300 animate-pulse h-5 rounded-full" style={{ animationDelay: '0.2s' }} />
                  <span className="w-1 bg-amber-500 animate-pulse h-2 rounded-full" style={{ animationDelay: '0.4s' }} />
                  <span className="w-1 bg-amber-400 animate-pulse h-4 rounded-full" style={{ animationDelay: '0.1s' }} />
                </div>
              )}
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
                selectedSoundscape.id === item.id && isPlayingAudio
                  ? 'bg-amber-950/80 border-amber-400 ring-4 ring-amber-400/40 shadow-xl scale-[1.02]'
                  : 'bg-stone-900/80 border-stone-700 hover:border-amber-500 hover:bg-stone-800'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-3xl">{item.icon}</span>
                  {selectedSoundscape.id === item.id && isPlayingAudio && (
                    <span className="text-[10px] font-black uppercase bg-emerald-500 text-stone-950 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                      <Volume2 className="w-3 h-3" /> Playing Now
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
