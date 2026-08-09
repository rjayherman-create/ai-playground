import React, { useState } from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { storage } from '../../services/storage';
import { aiProvider } from '../../services/aiProvider';
import { Mic, Volume2, BookmarkPlus, Printer, ArrowRight, ArrowLeft, Heart, BookOpen } from 'lucide-react';

interface FamilyChapter {
  id: string;
  title: string;
  subtitle: string;
  promptQuestion: string;
  icon: string;
}

export const OurFamilyStoryBuilder: React.FC = () => {
  const { speakText, startVoiceInput, isListening } = useAccessibility();

  const chapters: FamilyChapter[] = [
    { id: 'childhood', title: 'Childhood & Growing Up', subtitle: 'Where did you grow up and what was your neighborhood like?', promptQuestion: 'Tell us about the street you lived on, your childhood friends, and games you played until the streetlights came on.', icon: '🏡' },
    { id: 'parents', title: 'My Parents', subtitle: 'What were your mother and father like?', promptQuestion: 'What did your parents do for work, what sayings did they repeat, and what lessons did they teach you?', icon: '❤️' },
    { id: 'grandparents', title: 'My Grandparents', subtitle: 'What do you remember of your grandparents?', promptQuestion: 'Did they speak another language? What foods did they cook and what stories did they tell?', icon: '👵' },
    { id: 'school', title: 'School Days', subtitle: 'Teachers, subjects, and favorite memories', promptQuestion: 'What was your school like? Who was your favorite teacher or childhood best friend?', icon: '📚' },
    { id: 'first_job', title: 'My First Job', subtitle: 'Your very first paycheck', promptQuestion: 'What was your first job, what did you earn, and what was the very first thing you bought with your money?', icon: '💼' },
    { id: 'marriage', title: 'How We Met & Marriage', subtitle: 'The love story that started our family', promptQuestion: 'Where did you meet your spouse, what was your first date like, and what was your wedding day memory?', icon: '💍' },
    { id: 'children', title: 'Our Children', subtitle: 'When our family grew', promptQuestion: 'What was it like holding your babies for the first time, and what surprises came with parenthood?', icon: '👶' },
    { id: 'holidays', title: 'Holidays & Traditions', subtitle: 'Favorite celebrations of the year', promptQuestion: 'What holidays brought the most laughter, what songs did you sing, and what meals did you share?', icon: '🕎' },
    { id: 'funny_stories', title: 'Funny Family Stories', subtitle: 'The mishaps we still laugh about', promptQuestion: 'What is that famous funny story the family always tells at Thanksgiving or gatherings?', icon: '😂' },
    { id: 'important_lessons', title: 'Important Lessons for Grandchildren', subtitle: 'Wisdom to carry into the future', promptQuestion: 'What is the most important lesson you have learned about love, kindness, hard work, and happiness?', icon: '🌟' }
  ];

  const [activeChapterIndex, setActiveChapterIndex] = useState(0);
  const [originalVoiceTranscript, setOriginalVoiceTranscript] = useState('');
  const [polishedStory, setPolishedStory] = useState('');
  const [isPolishing, setIsPolishing] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const currentChapter = chapters[activeChapterIndex];

  const handlePolishStory = async () => {
    if (!originalVoiceTranscript.trim()) return;
    setIsPolishing(true);

    try {
      const polished = await aiProvider.generateText(
        `Transform this authentic grandparent oral history transcript into a polished, warm family heirloom chapter while keeping their voice, tone, and character true:
Chapter: ${currentChapter.title}
Original Transcript: "${originalVoiceTranscript}"`
      );
      setPolishedStory(polished);
    } catch (e) {
      setPolishedStory(originalVoiceTranscript);
    } finally {
      setIsPolishing(false);
    }
  };

  const handleSaveToKeepsake = () => {
    storage.addCreation({
      type: 'story',
      title: `Our Family Story: ${currentChapter.title}`,
      category: 'family',
      originalTranscript: originalVoiceTranscript,
      polishedContent: polishedStory || originalVoiceTranscript,
      isFavorite: true,
      isShared: true
    });
    setIsSaved(true);
    speakText('Saved into Our Family Story heirloom book!');
  };

  return (
    <div className="card-senior border-4 border-amber-400 bg-white p-6 sm:p-10 space-y-8 max-w-4xl mx-auto shadow-warm-xl">
      {/* Header */}
      <div className="flex items-center justify-between border-b pb-4 border-amber-200">
        <div className="flex items-center gap-3">
          <span className="text-3xl">📖</span>
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-950">
              Our Family Story Project
            </h2>
            <p className="text-stone-600 text-sm">
              We preserve both your exact spoken words AND the polished AI keepsake story.
            </p>
          </div>
        </div>

        <span className="text-xs font-bold text-amber-800 bg-amber-100 px-3 py-1.5 rounded-full">
          Chapter {activeChapterIndex + 1} of {chapters.length}
        </span>
      </div>

      {/* Chapters Carousel Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {chapters.map((ch, idx) => (
          <button
            key={ch.id}
            onClick={() => {
              setActiveChapterIndex(idx);
              setOriginalVoiceTranscript('');
              setPolishedStory('');
              setIsSaved(false);
            }}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
              idx === activeChapterIndex
                ? 'bg-navy-950 text-white shadow-sm scale-105'
                : 'bg-stone-100 text-stone-700 hover:bg-amber-100'
            }`}
          >
            <span>{ch.icon}</span>
            <span>{ch.title}</span>
          </button>
        ))}
      </div>

      {/* Chapter Prompt */}
      <div className="bg-amber-50/80 p-6 rounded-3xl border-2 border-amber-300 space-y-3">
        <div className="flex items-center gap-2">
          <span className="text-3xl">{currentChapter.icon}</span>
          <h3 className="text-xl sm:text-2xl font-extrabold text-navy-950">
            {currentChapter.title}
          </h3>
        </div>
        <p className="text-stone-700 text-base leading-relaxed font-serif">
          “{currentChapter.promptQuestion}”
        </p>
      </div>

      {/* Input Area */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <label className="text-xs font-extrabold uppercase tracking-wider text-navy-950">
            Speak or Type Your Memory:
          </label>
          <button
            onClick={() => {
              startVoiceInput((t) => setOriginalVoiceTranscript(t));
            }}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
              isListening
                ? 'bg-emerald-600 text-white animate-pulse'
                : 'bg-amber-100 text-stone-900 border border-amber-400 hover:bg-amber-200'
            }`}
          >
            <Mic className="w-4 h-4" /> {isListening ? 'Listening...' : '🎤 Speak Your Memory'}
          </button>
        </div>

        <textarea
          rows={5}
          value={originalVoiceTranscript}
          onChange={(e) => setOriginalVoiceTranscript(e.target.value)}
          placeholder="Speak naturally or type your memories here..."
          className="w-full p-4 rounded-2xl border-2 border-stone-300 text-lg font-sans focus:border-amber-500 focus:ring-4 focus:ring-amber-200"
        />

        <div className="flex justify-end pt-2">
          <button
            onClick={handlePolishStory}
            disabled={!originalVoiceTranscript.trim() || isPolishing}
            className="btn-senior-lg bg-emerald-700 text-white hover:bg-emerald-800 font-extrabold px-8 disabled:opacity-50"
          >
            {isPolishing ? 'Polishing Story...' : 'Polish into Family Keepsake'} <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Dual Memory Display: Original Transcript + AI-Polished Story */}
      {polishedStory && (
        <div className="space-y-6 pt-6 border-t-2 border-stone-200 animate-in fade-in">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Box 1: Original Spoken Voice (Preserved Exactly) */}
            <div className="bg-stone-50 p-6 rounded-3xl border-2 border-stone-300 space-y-3">
              <span className="text-xs uppercase font-extrabold tracking-wider text-stone-600 block">
                Original Voice Recording (Never Overwritten):
              </span>
              <p className="text-sm sm:text-base font-serif italic text-navy-950 leading-relaxed">
                "{originalVoiceTranscript}"
              </p>
            </div>

            {/* Box 2: AI-Polished Keepsake Story */}
            <div className="bg-amber-50/80 p-6 rounded-3xl border-2 border-amber-400 space-y-3">
              <span className="text-xs uppercase font-extrabold tracking-wider text-amber-800 block">
                AI-Polished Family Heirloom Story:
              </span>
              <p className="text-sm sm:text-base font-serif text-navy-950 leading-relaxed">
                {polishedStory}
              </p>
            </div>
          </div>

          {/* Action Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-stone-200">
            <button
              onClick={() => speakText(polishedStory)}
              className="btn-senior bg-amber-100 text-stone-900 border border-amber-400 hover:bg-amber-200 text-sm"
            >
              <Volume2 className="w-4 h-4 text-emerald-700" /> Read Aloud
            </button>

            <div className="flex items-center gap-3">
              <button
                onClick={handleSaveToKeepsake}
                disabled={isSaved}
                className={`btn-senior text-sm ${
                  isSaved
                    ? 'bg-emerald-700 text-white'
                    : 'bg-navy-950 text-white hover:bg-navy-900'
                }`}
              >
                <BookmarkPlus className="w-4 h-4 text-amber-300" />
                {isSaved ? 'Saved in Family Book!' : 'Save Chapter'}
              </button>

              <button
                onClick={() => window.print()}
                className="btn-senior bg-stone-100 text-stone-800 border hover:bg-stone-200 text-sm"
              >
                <Printer className="w-4 h-4" /> Print Chapter
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
