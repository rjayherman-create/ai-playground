import React, { useState } from 'react';
import { introVideoLessons } from '../data/introVideos';
import { useAccessibility } from '../context/AccessibilityContext';
import { Play, Pause, RotateCcw, Volume2, FastForward, Sparkles, Subtitles, ArrowRight } from 'lucide-react';

interface IntroVideosPageProps {
  onSelectActivitySlug: (slug: string) => void;
}

export const IntroVideosPage: React.FC<IntroVideosPageProps> = ({ onSelectActivitySlug }) => {
  const { speakText, stopSpeaking, isSpeaking, settings, toggleCaptions } = useAccessibility();
  const [selectedLessonIndex, setSelectedLessonIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const lesson = introVideoLessons[selectedLessonIndex];

  const handlePlayLesson = () => {
    setIsPlaying(true);
    const fullTranscript = lesson.transcript.join(' ');
    speakText(fullTranscript, () => {
      setIsPlaying(false);
    });
  };

  const handlePauseLesson = () => {
    stopSpeaking();
    setIsPlaying(false);
  };

  const handleReplay = () => {
    handlePlayLesson();
  };

  return (
    <div className="max-w-5xl mx-auto py-8 px-4 sm:px-6 space-y-10">
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 border border-amber-300 text-stone-900 font-extrabold text-xs">
          🎥 Start Here — Meet AI
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-navy-950">
          Meet AI in 5 Short Friendly Lessons
        </h1>
        <p className="text-stone-600 text-base sm:text-lg max-w-2xl mx-auto font-medium">
          No tests or technical words. Watch a short 2-minute video and jump straight into a fun activity!
        </p>
      </div>

      {/* Lesson Selector Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {introVideoLessons.map((l, idx) => (
          <button
            key={l.id}
            onClick={() => {
              stopSpeaking();
              setIsPlaying(false);
              setSelectedLessonIndex(idx);
            }}
            className={`px-4 py-3 rounded-2xl text-xs sm:text-sm font-extrabold whitespace-nowrap transition-all flex items-center gap-2 ${
              idx === selectedLessonIndex
                ? 'bg-navy-950 text-white shadow-warm-md scale-105'
                : 'bg-white text-stone-700 border border-stone-300 hover:bg-amber-100'
            }`}
          >
            <span>{l.videoThumb}</span>
            <span>Video {l.number}: {l.title}</span>
          </button>
        ))}
      </div>

      {/* Main Video & Narration Player Card */}
      <div className="card-senior border-4 border-amber-400 bg-white p-6 sm:p-10 space-y-8 shadow-warm-xl">
        {/* Video Player Display Screen */}
        <div className="bg-[#0B1D2E] text-white rounded-3xl p-8 sm:p-12 text-center space-y-6 shadow-inner relative overflow-hidden border-2 border-amber-300/40">
          <div className="w-20 h-20 rounded-full bg-amber-400 text-navy-950 flex items-center justify-center text-4xl mx-auto shadow-2xl animate-pulse">
            {lesson.videoThumb}
          </div>

          <div className="space-y-2 max-w-2xl mx-auto">
            <span className="text-xs uppercase font-extrabold tracking-widest text-amber-300">
              Lesson {lesson.number} • {lesson.duration}
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
              {lesson.title}
            </h2>
            <p className="text-stone-300 text-sm sm:text-base font-serif italic">
              “{lesson.subtitle}”
            </p>
          </div>

          {/* Player Controls Bar */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-4 border-t border-stone-800">
            {!isPlaying ? (
              <button
                onClick={handlePlayLesson}
                className="btn-senior-lg bg-amber-400 text-stone-950 hover:bg-amber-300 text-lg font-black px-8 shadow-xl"
                title="Play lesson video and audio"
              >
                <Play className="w-6 h-6 fill-stone-950" /> PLAY
              </button>
            ) : (
              <button
                onClick={handlePauseLesson}
                className="btn-senior-lg bg-amber-500 text-stone-950 hover:bg-amber-400 text-lg font-black px-8"
                title="Pause lesson"
              >
                <Pause className="w-6 h-6 fill-stone-950" /> PAUSE
              </button>
            )}

            <button
              onClick={handleReplay}
              className="btn-senior bg-stone-800 text-stone-200 hover:bg-stone-700 text-sm"
              title="Replay lesson from start"
            >
              <RotateCcw className="w-4 h-4" /> REPLAY
            </button>

            <button
              onClick={toggleCaptions}
              className={`btn-senior text-sm ${
                settings.captions ? 'bg-amber-400 text-stone-950' : 'bg-stone-800 text-stone-200'
              }`}
              title="Toggle Subtitle Captions"
            >
              <Subtitles className="w-4 h-4" /> CAPTIONS
            </button>

            <button
              onClick={() => {
                if (selectedLessonIndex < introVideoLessons.length - 1) {
                  setSelectedLessonIndex(selectedLessonIndex + 1);
                } else {
                  setSelectedLessonIndex(0);
                }
              }}
              className="btn-senior bg-stone-800 text-stone-200 hover:bg-stone-700 text-sm"
              title="Skip to next video"
            >
              <FastForward className="w-4 h-4" /> SKIP
            </button>
          </div>
        </div>

        {/* Key Takeaways */}
        <div className="bg-amber-50 p-6 rounded-2xl border border-amber-200 space-y-3">
          <h3 className="font-extrabold text-navy-950 uppercase tracking-wider text-xs">
            Key Lessons to Remember:
          </h3>
          <ul className="space-y-2 text-stone-800 text-sm sm:text-base">
            {lesson.takeaways.map((takeaway, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="text-emerald-700 font-bold text-lg">✓</span>
                <span>{takeaway}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Immediate Activity Launcher: "LET ME TRY IT" */}
        <div className="bg-gradient-to-r from-emerald-800 to-emerald-950 text-white p-8 rounded-3xl flex flex-wrap items-center justify-between gap-6 shadow-warm-lg">
          <div className="space-y-1">
            <span className="text-xs uppercase font-extrabold tracking-widest text-amber-300">
              Immediate Practice Activity:
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-white">
              {lesson.immediateActivityTitle}
            </h3>
            <p className="text-emerald-100 text-xs sm:text-sm">
              Don’t just watch videos — jump right into playing and having fun!
            </p>
          </div>

          <button
            onClick={() => onSelectActivitySlug(lesson.immediateActivitySlug)}
            className="btn-senior-lg bg-amber-400 text-stone-950 hover:bg-amber-300 text-xl font-black px-10 shadow-2xl"
          >
            <Sparkles className="w-6 h-6" />
            LET ME TRY IT <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
};
