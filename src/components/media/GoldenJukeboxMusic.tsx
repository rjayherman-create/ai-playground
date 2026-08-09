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
  decade: '1940s' | '1950s' | '1960s' | '1970s' | 'Broadway';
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
      funFact: 'Frank Sinatra’s version was famously played by Buzz Aldrin on a portable cassette player during the Apollo 11 lunar mission.'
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
      funFact: 'Glenn Miller’s signature arrangement was recorded in Chicago and sold over one million copies during World War II.'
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
      missingWords: '“Falling in love with you!”',
      funFact: 'Elvis recorded this romantic ballad for his movie Blue Hawaii, and it became his regular concert finale song.'
    }
  },
  {
    id: 'song-5',
    title: 'What a Wonderful World',
    artist: 'Louis Armstrong (1967)',
    decade: '1960s',
    genre: 'Traditional Jazz & Standards',
    singAlongLyrics: [
      'I see trees of green, red roses too',
      'I see them bloom for me and you',
      'And I think to myself: what a wonderful world',
      'I see skies of blue and clouds of white...'
    ],
    lyricChallenge: {
      prompt: '“I see trees of green, red roses too, I see them bloom for...”',
      missingWords: '“Me and you!”',
      funFact: 'Louis Armstrong recorded this song as a message of peace and racial harmony during turbulent times in 1967.'
    }
  },
  {
    id: 'song-6',
    title: 'Take Me Home, Country Roads',
    artist: 'John Denver (1971)',
    decade: '1970s',
    genre: 'Acoustic Folk & Country',
    singAlongLyrics: [
      'Almost heaven, West Virginia',
      'Blue Ridge Mountains, Shenandoah River',
      'Life is old there, older than the trees',
      'Country roads, take me home, to the place I belong!'
    ],
    lyricChallenge: {
      prompt: '“Country roads, take me home, to the place...”',
      missingWords: '“I belong! West Virginia, mountain mama!”',
      funFact: 'John Denver co-wrote the song while driving along a rural road, and it became an official state anthem of West Virginia in 2014.'
    }
  },
  {
    id: 'song-7',
    title: 'Stand by Me',
    artist: 'Ben E. King (1961)',
    decade: '1960s',
    genre: 'R&B & Doo-Wop',
    singAlongLyrics: [
      'When the night has come, and the land is dark',
      'And the moon is the only light we\'ll see',
      'No I won\'t be afraid, no I won\'t be afraid',
      'Just as long as you stand, stand by me'
    ],
    lyricChallenge: {
      prompt: '“When the night has come, and the land is dark, and the moon is the only...”',
      missingWords: '“Light we\'ll see!”',
      funFact: 'Ben E. King was inspired by a traditional gospel hymn, and his signature bassline is one of the most recognizable in history.'
    }
  },
  {
    id: 'song-8',
    title: 'Over the Rainbow',
    artist: 'Judy Garland (1939)',
    decade: '1940s',
    genre: 'Broadway & Standards',
    singAlongLyrics: [
      'Somewhere over the rainbow, way up high',
      'There\'s a land that I heard of once in a lullaby',
      'Somewhere over the rainbow, skies are blue',
      'And the dreams that you dare to dream really do come true'
    ],
    lyricChallenge: {
      prompt: '“Somewhere over the rainbow, skies are blue, and the dreams that you dare to dream...”',
      missingWords: '“Really do come true!”',
      funFact: 'MGM studio executives initially wanted to cut the song from The Wizard of Oz because it slowed the pacing, but it won the Academy Award.'
    }
  }
];

export const GoldenJukeboxMusic: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { speakText } = useAccessibility();
  const [selectedSong, setSelectedSong] = useState<JukeboxSong>(vintageJukeboxTracks[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showChallengeAnswer, setShowChallengeAnswer] = useState(false);
  const [activeDecade, setActiveDecade] = useState<string>('all');

  const filteredSongs = vintageJukeboxTracks.filter((s) => {
    if (activeDecade === 'all') return true;
    return s.decade === activeDecade;
  });

  const handlePickSong = (song: JukeboxSong) => {
    setSelectedSong(song);
    setIsPlaying(true);
    setShowChallengeAnswer(false);
    speakText(`Now playing on the Golden Jukebox: ${song.title} by ${song.artist}. Sing along with the lyrics on screen!`);
  };

  const handleTogglePlay = () => {
    setIsPlaying(!isPlaying);
    if (!isPlaying) {
      speakText(`Sing along with ${selectedSong.title}!`);
    }
  };

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 space-y-8 select-none">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-stone-300 pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="btn-senior bg-stone-200 text-stone-800 hover:bg-stone-300 text-xs font-black"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </button>
          <div>
            <span className="text-xs uppercase font-extrabold text-amber-800 bg-amber-100 px-3 py-0.5 rounded-full border border-amber-300">
              Vintage Vinyl & Sing-Along Lounge
            </span>
            <h1 className="text-2xl sm:text-4xl font-black text-navy-950 mt-1">
              The Golden Jukebox
            </h1>
          </div>
        </div>

        {/* Decade Filter */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'all', label: 'All Decades' },
            { id: '1940s', label: '🎷 1940s Swing' },
            { id: '1950s', label: '📻 1950s Rock' },
            { id: '1960s', label: '🎸 1960s Motown' },
            { id: '1970s', label: '🪩 1970s Folk & Vinyl' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveDecade(tab.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all ${
                activeDecade === tab.id
                  ? 'bg-navy-950 text-white shadow-sm'
                  : 'bg-white text-stone-700 border hover:bg-amber-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Jukebox Stage (Retro Wurlitzer Design) */}
      <div className="card-senior border-4 border-amber-400 bg-gradient-to-br from-[#1A0B2E] via-[#2D124D] to-[#0E051C] text-white p-6 sm:p-10 rounded-3xl shadow-2xl space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Spinning Golden Record Graphic */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center space-y-4">
            <div className="relative w-56 h-56 rounded-full bg-gradient-to-tr from-stone-900 via-stone-800 to-black border-8 border-amber-400/80 shadow-2xl flex items-center justify-center group">
              {/* Spinning grooves */}
              <div className={`w-44 h-44 rounded-full border-4 border-dashed border-stone-600/50 flex items-center justify-center ${isPlaying ? 'animate-spin' : ''}`} style={{ animationDuration: '4s' }}>
                <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-rose-600 to-amber-500 flex flex-col items-center justify-center text-center p-2 shadow-inner">
                  <span className="text-[9px] font-black uppercase text-amber-200">45 RPM</span>
                  <span className="text-[10px] font-extrabold text-white leading-tight line-clamp-1">{selectedSong.title}</span>
                </div>
              </div>
              {/* Center needle hole */}
              <div className="absolute w-4 h-4 rounded-full bg-stone-950 border-2 border-white" />
            </div>

            <div className="text-center space-y-1">
              <span className="text-xs font-bold text-amber-300 uppercase tracking-widest block">
                {selectedSong.genre} • {selectedSong.decade}
              </span>
              <h2 className="text-2xl font-black text-white font-serif">{selectedSong.title}</h2>
              <p className="text-sm text-stone-300">{selectedSong.artist}</p>
            </div>

            <button
              onClick={handleTogglePlay}
              className={`btn-senior px-6 py-3 rounded-2xl font-extrabold text-sm flex items-center gap-2 shadow-xl ${
                isPlaying ? 'bg-amber-400 text-stone-950' : 'bg-emerald-600 hover:bg-emerald-700 text-white'
              }`}
            >
              {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current" />}
              <span>{isPlaying ? 'Pause Song' : 'Play & Sing Along'}</span>
            </button>
          </div>

          {/* Sing-Along Bouncing Ball Lyrics Display */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-black/60 backdrop-blur-md p-6 sm:p-8 rounded-3xl border-2 border-amber-400/60 space-y-4">
              <div className="flex items-center justify-between border-b border-stone-700 pb-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                  <Mic className="w-4 h-4" /> Sing-Along Lyrics (Large Print):
                </span>
                <span className="text-xs text-stone-400">Join in with everyone!</span>
              </div>

              <div className="space-y-3 font-serif text-lg sm:text-2xl text-stone-100 font-bold leading-relaxed">
                {selectedSong.singAlongLyrics.map((line, idx) => (
                  <p
                    key={idx}
                    className={`transition-all duration-300 ${
                      isPlaying && idx === 0 ? 'text-amber-300 scale-105 pl-2 border-l-4 border-amber-400' : 'text-stone-200'
                    }`}
                  >
                    “{line}”
                  </p>
                ))}
              </div>
            </div>

            {/* Lyric Memory Challenge Box */}
            <div className="bg-amber-950/60 p-5 rounded-2xl border-2 border-amber-400/80 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase text-amber-300 flex items-center gap-1.5">
                  <HelpCircle className="w-4 h-4" /> Finish the Lyric Challenge:
                </span>
                <span className="text-[10px] text-amber-200 bg-amber-900/60 px-2 py-0.5 rounded-full border border-amber-400">
                  Memory Spark
                </span>
              </div>

              <p className="text-sm sm:text-base font-serif font-bold text-amber-100">
                {selectedSong.lyricChallenge.prompt}
              </p>

              {showChallengeAnswer ? (
                <div className="space-y-2 bg-black/40 p-4 rounded-xl border border-amber-400/40 animate-in fade-in">
                  <div className="text-base sm:text-lg font-black text-amber-300 font-serif">
                    {selectedSong.lyricChallenge.missingWords}
                  </div>
                  <p className="text-xs text-stone-300 leading-relaxed">
                    💡 <span className="text-amber-200 font-bold">Behind the Music: </span>
                    {selectedSong.lyricChallenge.funFact}
                  </p>
                </div>
              ) : (
                <button
                  onClick={() => {
                    setShowChallengeAnswer(true);
                    speakText(`The answer is: ${selectedSong.lyricChallenge.missingWords}. ${selectedSong.lyricChallenge.funFact}`);
                  }}
                  className="btn-senior bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs font-black px-4 py-2"
                >
                  <span>Reveal Missing Words & Fun Fact →</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Song Selection Grid */}
      <div className="space-y-4">
        <h3 className="text-xl font-black text-navy-950 flex items-center gap-2">
          <span>📻</span> Choose a Song from the Golden Catalog:
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredSongs.map((song) => (
            <div
              key={song.id}
              onClick={() => handlePickSong(song)}
              className={`card-senior-interactive p-4 flex flex-col justify-between space-y-3 cursor-pointer ${
                selectedSong.id === song.id
                  ? 'border-4 border-amber-500 ring-4 ring-amber-300 shadow-xl bg-amber-50'
                  : 'bg-white border-2 border-stone-200'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-2xl">🎵</span>
                  <span className="text-[10px] font-black uppercase text-amber-900 bg-amber-100 px-2 py-0.5 rounded-full">
                    {song.decade}
                  </span>
                </div>
                <h4 className="font-extrabold text-navy-950 text-base">{song.title}</h4>
                <p className="text-xs text-stone-600 font-serif">{song.artist}</p>
              </div>
              <button className="text-xs font-bold text-emerald-800 flex items-center gap-1 pt-1">
                <span>Play Song →</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
