import React, { useState, useEffect } from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';
import {
  Mic,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  Sparkles,
  ArrowLeft,
  CheckCircle2,
  Music,
  ShieldCheck,
  Award
} from 'lucide-react';

export interface KaraokeTrack {
  id: string;
  title: string;
  year: string;
  composer: string;
  genre: string;
  legalStatus: '100% Public Domain & Royalty-Free';
  lines: {
    text: string;
    durationSeconds: number;
    visualAction: string;
  }[];
  historyNugget: string;
}

export const publicDomainCatalog: KaraokeTrack[] = [
  {
    id: 'k-1',
    title: 'Take Me Out to the Ball Game',
    year: '1908',
    composer: 'Jack Norworth & Albert Von Tilzer',
    genre: 'Classic American Sing-Along',
    legalStatus: '100% Public Domain & Royalty-Free',
    lines: [
      { text: 'Take me out to the ball game,', durationSeconds: 4, visualAction: '⚾ Wave hand to the crowd' },
      { text: 'Take me out with the crowd;', durationSeconds: 4, visualAction: '🧢 Tip your imaginary baseball cap' },
      { text: 'Buy me some peanuts and Cracker Jack,', durationSeconds: 5, visualAction: '🥜 Pretend to snack on peanuts' },
      { text: 'I don\'t care if I never get back!', durationSeconds: 5, visualAction: '😄 Big wide smile & shrug' },
      { text: 'Let me root, root, root for the home team,', durationSeconds: 5, visualAction: '📣 Shout & cheer for your team!' },
      { text: 'If they don\'t win it\'s a shame.', durationSeconds: 4, visualAction: '👋 Clap your hands to the beat' },
      { text: 'For it\'s one, two, three strikes you\'re out,', durationSeconds: 5, visualAction: '☝️ Count 1, 2, 3 with your fingers' },
      { text: 'At the old ball game!', durationSeconds: 5, visualAction: '🎉 Grand finale cheer!' }
    ],
    historyNugget: 'Neither Jack Norworth nor Albert Von Tilzer had ever been to a major league baseball game when they wrote this song on a subway train in 1908!'
  },
  {
    id: 'k-2',
    title: 'Let Me Call You Sweetheart',
    year: '1910',
    composer: 'Leo Friedman & Beth Slater Whitson',
    genre: 'Romantic Golden Standard',
    legalStatus: '100% Public Domain & Royalty-Free',
    lines: [
      { text: 'Let me call you "Sweetheart,"', durationSeconds: 4, visualAction: '💖 Hand over your heart' },
      { text: 'I\'m in love with you.', durationSeconds: 4, visualAction: '🌹 Gentle warm smile' },
      { text: 'Let me hear you whisper', durationSeconds: 4, visualAction: '👂 Cup your ear gently' },
      { text: 'That you love me too.', durationSeconds: 4, visualAction: '✨ Tender nod to your neighbor' },
      { text: 'Keep the love-light glowing', durationSeconds: 5, visualAction: '🕯️ Hands open like a warm candle' },
      { text: 'In your eyes so true.', durationSeconds: 4, visualAction: '🌟 Sparkle with your eyes' },
      { text: 'Let me call you "Sweetheart,"', durationSeconds: 4, visualAction: '💞 Gentle sway to the melody' },
      { text: 'I\'m in love with you.', durationSeconds: 5, visualAction: '🎶 Soft finishing harmony' }
    ],
    historyNugget: 'Sold over five million copies of sheet music in 1910 and became the most requested sweetheart song in America.'
  },
  {
    id: 'k-3',
    title: 'Ain\'t She Sweet',
    year: '1927',
    composer: 'Milton Ager & Jack Yellen',
    genre: '1920s Roaring Flapper Swing',
    legalStatus: '100% Public Domain & Royalty-Free',
    lines: [
      { text: 'Ain\'t she sweet?', durationSeconds: 3, visualAction: '👞 Snap fingers or tap right toe' },
      { text: 'See her walking down the street!', durationSeconds: 4, visualAction: '🚶 Seated strut with shoulders' },
      { text: 'Now I ask you very confidentially,', durationSeconds: 5, visualAction: '🤫 Finger to lips playfully' },
      { text: 'Ain\'t she sweet?', durationSeconds: 3, visualAction: '✨ Double finger snap!' },
      { text: 'Ain\'t she nice?', durationSeconds: 3, visualAction: '👞 Tap left toe to beat' },
      { text: 'Look her over once or twice!', durationSeconds: 4, visualAction: '👀 Look left, look right with a grin' },
      { text: 'Now I ask you very confidentially,', durationSeconds: 5, visualAction: '🎶 Lean in to the rhythm' },
      { text: 'Ain\'t she nice?', durationSeconds: 4, visualAction: '🎉 Big joyful finish!' }
    ],
    historyNugget: 'Written in 1927, this infectious tune became a universal standard recorded by everyone from Eddie Cantor to The Beatles.'
  },
  {
    id: 'k-4',
    title: 'When the Saints Go Marching In',
    year: 'Traditional Spiritual / 1927 Standard',
    composer: 'Traditional American Gospel Standard',
    genre: 'Dixieland Brass & New Orleans Gospel',
    legalStatus: '100% Public Domain & Royalty-Free',
    lines: [
      { text: 'Oh, when the saints go marching in,', durationSeconds: 4, visualAction: '🎺 Pretend to play the brass trumpet' },
      { text: 'Oh, when the saints go marching in,', durationSeconds: 4, visualAction: '👏 Clap hands high and proud' },
      { text: 'Lord, I want to be in that number,', durationSeconds: 5, visualAction: '☝️ Point index finger up to sky' },
      { text: 'When the saints go marching in!', durationSeconds: 5, visualAction: '🥁 March feet to the big bass drum' },
      { text: 'Oh, when the sun begins to shine,', durationSeconds: 4, visualAction: '☀️ Spread arms wide for sunshine' },
      { text: 'Oh, when the sun begins to shine,', durationSeconds: 4, visualAction: '✨ Warm golden glow' },
      { text: 'Lord, I want to be in that number,', durationSeconds: 5, visualAction: '💖 Hand on heart with joy' },
      { text: 'When the saints go marching in!', durationSeconds: 5, visualAction: '🎺 Tremendous brass finale!' }
    ],
    historyNugget: 'Louis Armstrong made this New Orleans jazz standard an international anthem of resilience, faith, and celebration.'
  },
  {
    id: 'k-5',
    title: 'By the Light of the Silvery Moon',
    year: '1909',
    composer: 'Gus Edwards & Edward Madden',
    genre: 'Vaudeville & Moonlit Serenade',
    legalStatus: '100% Public Domain & Royalty-Free',
    lines: [
      { text: 'By the light of the silvery moon,', durationSeconds: 4, visualAction: '🌙 Trace a crescent moon in air' },
      { text: 'I want to spoon,', durationSeconds: 3, visualAction: '☕ Gentle laugh and smile' },
      { text: 'To my honey I\'ll croon love\'s tune,', durationSeconds: 5, visualAction: '🎶 Soft crooner head tilt' },
      { text: 'Honey moon, keep a-shining in June.', durationSeconds: 5, visualAction: '✨ Twinkle fingers like stars' },
      { text: 'Your silv\'ry beams will bring love dreams,', durationSeconds: 5, visualAction: '💭 Rest chin on hand dreamily' },
      { text: 'We\'ll be cuddling soon,', durationSeconds: 4, visualAction: '🤗 Warm self-hug' },
      { text: 'By the silvery moon!', durationSeconds: 5, visualAction: '🌟 Beautiful final moonlit reach' }
    ],
    historyNugget: 'Featured in dozens of Hollywood musicals and beloved for generations in family barbershop quartets.'
  }
];

export const PublicDomainKaraokeStudio: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { speakText, stopSpeaking } = useAccessibility();
  const [selectedTrack, setSelectedTrack] = useState<KaraokeTrack>(publicDomainCatalog[0]);
  const [activeLineIdx, setActiveLineIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [countdownSeconds, setCountdownSeconds] = useState(selectedTrack.lines[0].durationSeconds);
  const [completedSong, setCompletedSong] = useState(false);

  const currentLine = selectedTrack.lines[activeLineIdx];

  // Automatic moving lyric line progression
  useEffect(() => {
    let interval: any;
    if (isPlaying && countdownSeconds > 0) {
      interval = setInterval(() => {
        setCountdownSeconds((prev) => prev - 1);
      }, 1000);
    } else if (isPlaying && countdownSeconds === 0) {
      if (activeLineIdx < selectedTrack.lines.length - 1) {
        setActiveLineIdx((prev) => prev + 1);
        setCountdownSeconds(selectedTrack.lines[activeLineIdx + 1].durationSeconds);
        speakText(selectedTrack.lines[activeLineIdx + 1].text);
      } else {
        setIsPlaying(false);
        setCompletedSong(true);
        speakText('Wonderful singing! Give yourselves a huge round of applause!');
      }
    }
    return () => clearInterval(interval);
  }, [isPlaying, countdownSeconds, activeLineIdx, selectedTrack]);

  const handleStartKaraoke = () => {
    setIsPlaying(true);
    setCompletedSong(false);
    speakText(currentLine.text);
  };

  const handlePauseKaraoke = () => {
    setIsPlaying(false);
    stopSpeaking();
  };

  const handleResetKaraoke = () => {
    setIsPlaying(false);
    setActiveLineIdx(0);
    setCountdownSeconds(selectedTrack.lines[0].durationSeconds);
    setCompletedSong(false);
    stopSpeaking();
  };

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 space-y-8 select-none">
      {/* Masthead Header */}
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
              <span className="text-xs uppercase font-extrabold text-emerald-800 bg-emerald-100 px-3 py-0.5 rounded-full border border-emerald-300">
                100% Public Domain & Royalty-Free Sing-Along
              </span>
              <span className="text-xs font-bold text-stone-500">
                Legally unencumbered golden standards for all setups
              </span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-navy-950 mt-1">
              Golden Standard Karaoke & Sing-Along Studio
            </h1>
          </div>
        </div>
      </div>

      {/* Track Selector Carousel */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {publicDomainCatalog.map((track) => {
          const isSelected = selectedTrack.id === track.id;
          return (
            <div
              key={track.id}
              onClick={() => {
                setSelectedTrack(track);
                setActiveLineIdx(0);
                setCountdownSeconds(track.lines[0].durationSeconds);
                setIsPlaying(false);
                setCompletedSong(false);
              }}
              className={`p-4 rounded-2xl border-3 cursor-pointer transition-all flex flex-col justify-between gap-2 shadow-sm hover:scale-105 ${
                isSelected
                  ? 'border-emerald-600 bg-white ring-4 ring-emerald-200 shadow-md'
                  : 'border-stone-200 bg-white hover:border-emerald-400'
              }`}
            >
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-2xl">🎵</span>
                  <span className="text-[10px] font-black uppercase text-emerald-900 bg-emerald-100 px-2 py-0.5 rounded-full">
                    {track.year}
                  </span>
                </div>
                <h4 className="font-extrabold text-navy-950 text-sm line-clamp-2">
                  {track.title}
                </h4>
                <p className="text-[11px] text-stone-500 truncate">
                  {track.composer}
                </p>
              </div>

              <div className="text-[11px] font-bold text-emerald-800 pt-1 border-t">
                <span>{isSelected ? '● Now Playing' : 'Select Song →'}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Karaoke TV Presentation Stage */}
      <div className="card-senior border-4 border-emerald-500 bg-gradient-to-br from-stone-950 via-emerald-950 to-stone-900 text-white p-6 sm:p-12 space-y-8 shadow-2xl rounded-3xl relative overflow-hidden">
        {completedSong ? (
          <div className="text-center py-12 space-y-6 animate-in zoom-in-95">
            <span className="text-7xl block animate-bounce">🎉</span>
            <h2 className="text-3xl sm:text-5xl font-black text-amber-300 font-serif">
              Bravo! Wonderful Sing-Along!
            </h2>
            <p className="text-lg sm:text-xl text-stone-200 max-w-xl mx-auto font-serif italic">
              Singing lifts the spirit, boosts lung capacity, and floods the mind with joyful golden memories.
            </p>
            <div className="flex justify-center gap-4 pt-4">
              <button
                onClick={handleResetKaraoke}
                className="btn-senior-lg bg-emerald-600 text-white hover:bg-emerald-500 font-extrabold text-lg px-8 shadow-lg"
              >
                Sing This Song Again
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Header Stage Info */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-emerald-500/40 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-black uppercase tracking-widest text-emerald-400">
                    {selectedTrack.genre} • Published {selectedTrack.year}
                  </span>
                  <span className="text-[10px] font-black uppercase text-amber-300 bg-amber-950/80 px-2.5 py-0.5 rounded-full border border-amber-500/50">
                    {selectedTrack.legalStatus}
                  </span>
                </div>
                <h2 className="text-3xl sm:text-5xl font-black text-amber-100 font-serif mt-1">
                  {selectedTrack.title}
                </h2>
                <p className="text-xs sm:text-sm text-stone-300">
                  Composer: {selectedTrack.composer}
                </p>
              </div>

              {/* Progress Indicator */}
              <div className="text-center bg-black/60 px-6 py-3 rounded-2xl border border-emerald-400/50">
                <span className="text-[10px] uppercase font-extrabold text-stone-400 block">Verse Line</span>
                <span className="text-2xl sm:text-3xl font-black text-emerald-300">
                  {activeLineIdx + 1} of {selectedTrack.lines.length}
                </span>
              </div>
            </div>

            {/* Big 36px+ Moving Sing-Along Lyric Banner */}
            <div className="bg-black/80 p-8 sm:p-14 rounded-3xl border-3 border-emerald-400/80 text-center space-y-6 shadow-2xl">
              <div className="text-4xl sm:text-6xl font-black font-serif text-amber-300 leading-snug drop-shadow-lg animate-in fade-in duration-300">
                “{currentLine.text}”
              </div>

              <div className="inline-block bg-emerald-950/90 text-emerald-200 border border-emerald-400/60 px-5 py-2 rounded-2xl text-sm sm:text-base font-bold shadow-inner">
                {currentLine.visualAction}
              </div>
            </div>

            {/* Player Controls Bar */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              {!isPlaying ? (
                <button
                  onClick={handleStartKaraoke}
                  className="btn-senior-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xl font-black px-12 shadow-xl ring-4 ring-emerald-300/40"
                >
                  <Play className="w-7 h-7 fill-white" /> START SING-ALONG
                </button>
              ) : (
                <button
                  onClick={handlePauseKaraoke}
                  className="btn-senior-lg bg-amber-500 text-stone-950 hover:bg-amber-400 text-xl font-black px-12 shadow-xl"
                >
                  <Pause className="w-7 h-7 fill-stone-950" /> PAUSE
                </button>
              )}

              <button
                onClick={() => speakText(currentLine.text)}
                className="btn-senior bg-white/10 hover:bg-white/20 text-white text-sm font-bold border border-white/20"
              >
                <Volume2 className="w-4 h-4 text-emerald-300" /> Read Line Aloud
              </button>

              <button
                onClick={handleResetKaraoke}
                className="btn-senior bg-white/10 hover:bg-white/20 text-white text-sm font-bold border border-white/20"
              >
                <RotateCcw className="w-4 h-4" /> Restart Song
              </button>
            </div>

            {/* Historical Origin Note */}
            <div className="bg-emerald-950/60 p-4 rounded-2xl border border-emerald-500/40 text-xs text-stone-300 space-y-0.5">
              <span className="font-bold text-amber-300 block">💡 Fascinating Origin Story:</span>
              <p>{selectedTrack.historyNugget}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
