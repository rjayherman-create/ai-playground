import React, { useState } from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { storage } from '../../services/storage';
import {
  Music,
  Play,
  Pause,
  Volume2,
  Mic,
  Disc,
  Heart,
  Sparkles,
  ArrowLeft,
  CheckCircle2,
  HelpCircle,
  RotateCcw
} from 'lucide-react';

export interface JukeboxSong {
  id: string;
  title: string;
  artist: string;
  decade: '1940s' | '1950s' | '1960s' | 'Broadway';
  genre: string;
  singAlongLyrics: string[];
  lyricChallenge: {
    prompt: string;
    missingWords: string;
    funFact: string;
  };
  audioTrackPreview?: string;
}

export const vintageJukeboxTracks: JukeboxSong[] = [
  {
    id: 'song-1',
    title: 'My Girl',
    artist: 'The Temptations (1965)',
    decade: '1960s',
    genre: 'Motown & Soul',
    singAlongLyrics: [
      'I\'ve got sunshine on a cloudy day',
      'When it\'s cold outside, I\'ve got the month of May',
      'I guess you\'d say, what can make me feel this way?',
      'My girl, talking \'bout my girl!'
    ],
    lyricChallenge: {
      prompt: '“I\'ve got sunshine on a cloudy day, when it\'s cold outside...”',
      missingWords: '“I\'ve got the month of May!”',
      funFact: 'Written by Smokey Robinson and Ronald White, “My Girl” became The Temptations’ first Billboard #1 hit in 1965.'
    }
  },
  {
    id: 'song-2',
    title: 'Fly Me to the Moon',
    artist: 'Frank Sinatra with Count Basie (1964)',
    decade: '1960s',
    genre: 'The Great American Songbook',
    singAlongLyrics: [
      'Fly me to the moon, let me play among the stars',
      'Let me see what spring is like on Jupiter and Mars',
      'In other words, hold my hand',
      'In other words, baby, kiss me!'
    ],
    lyricChallenge: {
      prompt: '“Fly me to the moon, let me play among the stars, let me see what spring is like on...”',
      missingWords: '“Jupiter and Mars!”',
      funFact: 'Frank Sinatra’s version was famously played on the Apollo 10 and Apollo 11 lunar missions.'
    }
  },
  {
    id: 'song-3',
    title: 'In the Mood',
    artist: 'Glenn Miller and His Orchestra (1939)',
    decade: '1940s',
    genre: 'Big Band & Swing',
    singAlongLyrics: [
      'Mister, what you\'re playing, it\'s really quite alright',
      'You got the whole room swinging with all of your might!',
      'Da-da-da-dum, da-da-da-dum...',
      'Everybody is in the mood tonight!'
    ],
    lyricChallenge: {
      prompt: 'Which big band leader topped the charts for 13 straight weeks with “In the Mood” in 1940?',
      missingWords: 'Glenn Miller!',
      funFact: 'Glenn Miller’s trombonist brass arrangement is considered the signature anthem of the World War II era.'
    }
  },
  {
    id: 'song-4',
    title: 'Can\'t Help Falling in Love',
    artist: 'Elvis Presley (1961)',
    decade: '1960s',
    genre: 'Early Rock & Ballads',
    singAlongLyrics: [
      'Wise men say only fools rush in',
      'But I can\'t help falling in love with you',
      'Shall I stay? Would it be a sin?',
      'If I can\'t help falling in love with you'
    ],
    lyricChallenge: {
      prompt: '“Wise men say only fools rush in, but I can\'t help...”',
      missingWords: '“falling in love with you”',
      funFact: 'The melody was adapted from the classic 1784 French love song “Plaisir d\'amour”.'
    }
  },
  {
    id: 'song-5',
    title: 'The Sound of Music',
    artist: 'Julie Andrews (1965)',
    decade: 'Broadway',
    genre: 'Broadway & Musicals',
    singAlongLyrics: [
      'The hills are alive with the sound of music',
      'With songs they have sung for a thousand years',
      'The hills fill my heart with the sound of music',
      'My heart wants to sing every song it hears!'
    ],
    lyricChallenge: {
      prompt: '“The hills are alive with the sound of music, with songs they have sung for a...”',
      missingWords: '“thousand years!”',
      funFact: 'Julie Andrews filmed the famous opening scene on an actual mountaintop in Mehlweg, Bavaria.'
    }
  }
];

export const GoldenJukeboxMusic: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { speakText } = useAccessibility();
  const [selectedSong, setSelectedSong] = useState<JukeboxSong>(vintageJukeboxTracks[0]);
  const [isPlayingSong, setIsPlayingSong] = useState(false);
  const [showLyricChallengeAnswer, setShowLyricChallengeAnswer] = useState(false);
  const [seniorMemoryText, setSeniorMemoryText] = useState('I remember dancing to this at our high school senior prom in June with Harry.');
  const [isSavedMemory, setIsSavedMemory] = useState(false);

  const handlePlaySingAlong = () => {
    setIsPlayingSong(true);
    const lyricsToRead = selectedSong.singAlongLyrics.join('. ');
    speakText(`Sing along to ${selectedSong.title} by ${selectedSong.artist}! ${lyricsToRead}`);
  };

  const handleSaveMusicMemory = () => {
    storage.addCreation({
      type: 'memory',
      title: `Music Memory: ${selectedSong.title} (${selectedSong.artist})`,
      category: 'memories',
      originalTranscript: seniorMemoryText,
      polishedContent: `A cherished musical memory tied to "${selectedSong.title}". As the melody played, sweet memories of dances, friends, and romance filled the room.`,
      isFavorite: true,
      isShared: true
    });
    setIsSavedMemory(true);
    speakText(`Saved your memory of ${selectedSong.title} onto your golden record album!`);
  };

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 space-y-8 select-none">
      {/* Jukebox Masthead */}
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
              <span className="text-xs uppercase font-extrabold text-amber-800 bg-amber-100 px-3 py-0.5 rounded-full border border-amber-300">
                Golden Radio & Vintage Jukebox
              </span>
              <span className="text-xs font-bold text-stone-500">
                1940s Swing, Motown Soul, Frank Sinatra & Broadway
              </span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-navy-950 mt-1">
              Vintage Music Jukebox & Sing-Along
            </h1>
          </div>
        </div>
      </div>

      {/* Jukebox Neon Stage */}
      <div className="card-senior border-4 border-amber-400 bg-gradient-to-br from-amber-500/20 via-stone-900 to-purple-950 text-white p-6 sm:p-12 space-y-8 shadow-2xl rounded-3xl relative overflow-hidden">
        {/* Glowing Vinyl Header */}
        <div className="flex flex-wrap items-center justify-between gap-6 border-b border-amber-400/40 pb-4">
          <div className="flex items-center gap-5">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-tr from-amber-500 to-amber-300 text-stone-950 flex items-center justify-center text-4xl shadow-2xl animate-spin border-4 border-white/20">
              <Disc className="w-12 h-12 text-stone-950" />
            </div>
            <div>
              <span className="text-xs font-black uppercase tracking-widest text-amber-300">
                Now Playing in the Jukebox
              </span>
              <h2 className="text-3xl sm:text-5xl font-black text-amber-100 font-serif">
                {selectedSong.title}
              </h2>
              <p className="text-base sm:text-xl text-amber-300 font-bold">
                {selectedSong.artist} • {selectedSong.genre}
              </p>
            </div>
          </div>

          {/* Action Player Button */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handlePlaySingAlong}
              className="btn-senior-lg bg-emerald-600 hover:bg-emerald-500 text-white font-black text-lg px-8 shadow-2xl flex items-center gap-2 ring-4 ring-emerald-300/40"
            >
              <Play className="w-6 h-6 fill-white" /> Sing Along & Listen
            </button>
            <button
              onClick={() => {
                setIsPlayingSong(false);
                window.speechSynthesis.cancel();
              }}
              className="btn-senior bg-white/20 hover:bg-white/30 text-white text-xs font-bold"
            >
              <Pause className="w-4 h-4" /> Pause
            </button>
          </div>
        </div>

        {/* Sing-Along Moving Lyrics Display */}
        <div className="bg-black/70 p-6 sm:p-10 rounded-3xl border-2 border-amber-400/60 text-center space-y-4 shadow-inner">
          <span className="text-xs font-extrabold uppercase tracking-widest text-amber-400 block">
            🎤 Sing-Along Lyrics (Room Karaoke):
          </span>
          <div className="space-y-3 max-w-2xl mx-auto">
            {selectedSong.singAlongLyrics.map((line, idx) => (
              <p
                key={idx}
                className="text-xl sm:text-3xl font-serif font-black text-amber-100 leading-snug drop-shadow-md"
              >
                “{line}”
              </p>
            ))}
          </div>
        </div>

        {/* Lyric Challenge & Memory Recorder Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          {/* Left: Name That Lyric Game */}
          <div className="bg-white/10 p-6 rounded-3xl border border-amber-400/40 space-y-3">
            <span className="text-xs font-black uppercase text-amber-300 flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4" /> Finish the Song Lyric Challenge:
            </span>
            <p className="font-serif italic text-base sm:text-lg text-white font-bold">
              {selectedSong.lyricChallenge.prompt}
            </p>

            {showLyricChallengeAnswer ? (
              <div className="bg-emerald-900/90 p-4 rounded-2xl border border-emerald-400 space-y-1 text-emerald-100 animate-in zoom-in-95">
                <span className="font-black text-amber-300 block text-base">
                  Answer: {selectedSong.lyricChallenge.missingWords}
                </span>
                <p className="text-xs text-stone-200">{selectedSong.lyricChallenge.funFact}</p>
              </div>
            ) : (
              <button
                onClick={() => setShowLyricChallengeAnswer(true)}
                className="btn-senior bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-black w-full"
              >
                Reveal the Missing Words!
              </button>
            )}
          </div>

          {/* Right: Record What This Song Reminds You Of */}
          <div className="bg-white/10 p-6 rounded-3xl border border-amber-400/40 space-y-3">
            <span className="text-xs font-black uppercase text-amber-300 flex items-center gap-1.5">
              <Heart className="w-4 h-4 text-rose-400 fill-rose-400" /> What does this song remind you of?
            </span>

            <textarea
              rows={2}
              value={seniorMemoryText}
              onChange={(e) => setSeniorMemoryText(e.target.value)}
              placeholder="Speak what comes to your mind when this song plays..."
              className="w-full p-3 rounded-2xl bg-black/60 border border-stone-600 text-white text-xs font-sans"
            />

            <button
              onClick={handleSaveMusicMemory}
              disabled={isSavedMemory}
              className={`btn-senior text-xs w-full font-bold ${
                isSavedMemory ? 'bg-emerald-600 text-white' : 'bg-rose-700 hover:bg-rose-600 text-white'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              {isSavedMemory ? 'Saved on Golden Record!' : 'Save Memory on Album Sleeve'}
            </button>
          </div>
        </div>
      </div>

      {/* Song Selector Jukebox Grid */}
      <div className="space-y-4">
        <h3 className="text-xl font-black text-navy-950">
          Pick Another Song in the Jukebox:
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {vintageJukeboxTracks.map((song) => {
            const isSelected = selectedSong.id === song.id;
            return (
              <div
                key={song.id}
                onClick={() => {
                  setSelectedSong(song);
                  setShowLyricChallengeAnswer(false);
                  setIsSavedMemory(false);
                }}
                className={`card-senior p-5 border-3 cursor-pointer transition-all flex flex-col justify-between gap-3 shadow-sm hover:scale-105 ${
                  isSelected
                    ? 'border-amber-500 bg-white ring-4 ring-amber-200 shadow-md'
                    : 'border-stone-200 bg-white hover:border-amber-400'
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl">🎵</span>
                    <span className="text-[10px] font-black uppercase text-amber-900 bg-amber-100 px-2 py-0.5 rounded-full">
                      {song.decade}
                    </span>
                  </div>
                  <h4 className="font-extrabold text-navy-950 text-base">
                    {song.title}
                  </h4>
                  <p className="text-xs text-stone-600">
                    {song.artist}
                  </p>
                </div>

                <div className="text-xs font-bold text-emerald-800 pt-1 border-t">
                  <span>{isSelected ? '● In Jukebox' : 'Play Song →'}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
