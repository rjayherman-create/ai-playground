import React, { useState } from 'react';
import { GroupSession, GroupSessionStep } from '../../types';
import { useAccessibility } from '../../context/AccessibilityContext';
import { storage } from '../../services/storage';
import {
  ArrowLeft,
  ArrowRight,
  Volume2,
  Sparkles,
  CheckCircle,
  HelpCircle,
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Maximize2,
  X,
  Smile,
  ThumbsUp,
  ThumbsDown,
  Printer
} from 'lucide-react';

interface SessionPresenterProps {
  session: GroupSession;
  onEndSession: () => void;
}

export const SessionPresenter: React.FC<SessionPresenterProps> = ({ session, onEndSession }) => {
  const { speakText, stopSpeaking, isSpeaking } = useAccessibility();

  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [difficultyAdjust, setDifficultyAdjust] = useState<'normal' | 'easier' | 'harder'>('normal');
  const [groupStoryFields, setGroupStoryFields] = useState({
    setting: 'Miami Beach, Florida',
    hero: 'A 92-year-old grandmother named Ruth who secretly drives a convertible',
    plot: 'She discovers a vintage suitcase full of diamonds and secret recipes'
  });
  const [generatedLiveStory, setGeneratedLiveStory] = useState<string>('');
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [rating, setRating] = useState<'great' | 'good' | 'not_for_group'>('great');
  const [directorNotes, setDirectorNotes] = useState('');

  const currentStep = session.steps[currentStepIndex] || session.steps[0];
  const isFirstStep = currentStepIndex === 0;
  const isLastStep = currentStepIndex === session.steps.length - 1;

  const handleNext = () => {
    setShowAnswer(false);
    if (isLastStep) {
      setShowRatingModal(true);
    } else {
      setCurrentStepIndex((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    setShowAnswer(false);
    if (!isFirstStep) {
      setCurrentStepIndex((prev) => prev - 1);
    }
  };

  const handleGenerateGroupStory = (modifier?: string) => {
    let story = `On a sun-drenched Tuesday morning in ${groupStoryFields.setting}, our hero, ${groupStoryFields.hero}, was out for a brisk morning walk. Suddenly, tucked behind the beach cabana, she discovered ${groupStoryFields.plot}! Within minutes, Ruth and her best friends from the activity room gathered around. Laughter erupted across the room as they realized this was going to be the most memorable Tuesday of the entire year!`;
    
    if (modifier === 'funnier') {
      story += ` To make matters even funnier, Ruth's pet talking parrot immediately squawked: "Don't spend it all on bingo, Ruth!" sending the whole building into tears of laughter.`;
    } else if (modifier === 'surprise') {
      story += ` But the biggest surprise came when they opened the secret envelope inside and discovered an all-expenses-paid trip to Rome for the entire group!`;
    }

    setGeneratedLiveStory(story);
    speakText(story);
  };

  const handleSaveFeedbackAndFinish = () => {
    storage.saveSessionFeedback(session.id, rating, directorNotes);
    storage.saveGroupSession({
      ...session,
      status: 'completed',
      rating,
      directorNotes,
      completedAt: new Date().toISOString()
    });
    setShowRatingModal(false);
    onEndSession();
  };

  return (
    <div className="min-h-screen bg-[#07131F] text-white flex flex-col justify-between p-4 sm:p-8 select-none presentation-mode">
      {/* Top Presentation Bar for Activity Director */}
      <header className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-amber-400/40 pb-4">
        <div className="flex items-center gap-4">
          <div className="bg-amber-400 text-stone-950 font-black px-4 py-2 rounded-xl text-lg sm:text-xl shadow-md">
            TV / PROJECTOR MODE
          </div>
          <div>
            <h1 className="text-xl sm:text-3xl font-extrabold text-amber-200">
              {session.title}
            </h1>
            <p className="text-stone-400 text-xs sm:text-sm font-semibold">
              Step {currentStepIndex + 1} of {session.steps.length} • {currentStep.title}
            </p>
          </div>
        </div>

        {/* Director Controls */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <button
            onClick={() => speakText(currentStep.promptText)}
            className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 font-extrabold text-sm sm:text-base flex items-center gap-2 transition-all shadow-md"
            title="Read current slide aloud over room speakers"
          >
            <Volume2 className="w-5 h-5" />
            {isSpeaking ? 'Reading Aloud...' : 'Read to Room'}
          </button>

          <button
            onClick={() => {
              if (document.fullscreenElement) {
                document.exitFullscreen();
              } else {
                document.documentElement.requestFullscreen();
              }
            }}
            className="px-4 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 font-bold text-sm sm:text-base flex items-center gap-2"
            title="Toggle Fullscreen for Projector"
          >
            <Maximize2 className="w-5 h-5" /> Fullscreen
          </button>

          <button
            onClick={() => setShowRatingModal(true)}
            className="px-4 py-2.5 rounded-xl bg-red-900/80 hover:bg-red-800 text-red-100 font-bold text-sm sm:text-base flex items-center gap-1.5"
          >
            <X className="w-5 h-5" /> End Session
          </button>
        </div>
      </header>

      {/* Main Big-Screen Interactive Stage */}
      <main className="my-8 flex-1 flex flex-col justify-center max-w-6xl mx-auto w-full">
        {/* Stage Type 1: Welcome & Warm Up */}
        {currentStep.type === 'welcome' && (
          <div className="presentation-card rounded-3xl p-8 sm:p-14 text-center space-y-8 shadow-2xl animate-in fade-in">
            <span className="text-5xl sm:text-7xl block animate-bounce">☀️</span>
            <h2 className="presentation-title text-amber-300 font-black">
              Welcome Everyone!
            </h2>
            <p className="presentation-question text-white font-serif max-w-4xl mx-auto">
              "{currentStep.promptText}"
            </p>
            <div className="text-amber-200/90 text-xl font-bold bg-amber-950/60 p-4 rounded-2xl inline-block border border-amber-500/50">
              💬 Allow discussion around the room. There are no wrong answers!
            </div>
          </div>
        )}

        {/* Stage Type 2: Remember When? (Decade Reminiscence) */}
        {currentStep.type === 'reminiscence' && (
          <div className="presentation-card rounded-3xl p-8 sm:p-14 space-y-8 shadow-2xl">
            <div className="flex items-center gap-3">
              <span className="text-4xl">📻</span>
              <span className="text-xl font-extrabold uppercase tracking-widest text-amber-400">
                Remember When? — {currentStep.reminiscencePrompt?.decade || 'Golden Era'}
              </span>
            </div>

            <h2 className="presentation-question text-white font-serif font-extrabold">
              "{currentStep.promptText}"
            </h2>

            {currentStep.reminiscencePrompt?.followUpQuestions && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                {currentStep.reminiscencePrompt.followUpQuestions.map((q, i) => (
                  <div
                    key={i}
                    className="p-6 rounded-2xl bg-sky-950/70 border-2 border-sky-400/60 text-sky-100 text-2xl font-bold"
                  >
                    ✨ {q}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Stage Type 3: Group Trivia (with discussion time & Show Answer) */}
        {(currentStep.type === 'trivia' || currentStep.type === 'trivia_question') && currentStep.triviaQuestion && (
          <div className="presentation-card rounded-3xl p-8 sm:p-12 space-y-8 shadow-2xl">
            <div className="flex items-center justify-between">
              <span className="text-lg font-black uppercase tracking-widest text-amber-400">
                📺 Television & Music Trivia
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setDifficultyAdjust('easier')}
                  className="text-xs bg-stone-800 text-stone-300 px-3 py-1.5 rounded-lg hover:bg-stone-700"
                >
                  Make It Easier
                </button>
                <button
                  onClick={() => setDifficultyAdjust('harder')}
                  className="text-xs bg-stone-800 text-stone-300 px-3 py-1.5 rounded-lg hover:bg-stone-700"
                >
                  Make It Harder
                </button>
              </div>
            </div>

            <h2 className="presentation-question text-white font-black leading-snug">
              {currentStep.triviaQuestion.question}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
              {currentStep.triviaQuestion.options.map((option, idx) => {
                const isCorrect = idx === currentStep.triviaQuestion?.correctAnswerIndex;
                return (
                  <div
                    key={idx}
                    className={`presentation-option p-6 rounded-2xl border-4 font-bold flex items-center justify-between transition-all ${
                      showAnswer && isCorrect
                        ? 'bg-emerald-600 border-emerald-300 text-white scale-105 shadow-xl'
                        : 'bg-stone-900/90 border-stone-700 text-stone-200'
                    }`}
                  >
                    <span>{option}</span>
                    {showAnswer && isCorrect && <CheckCircle className="w-8 h-8 text-emerald-200 shrink-0" />}
                  </div>
                );
              })}
            </div>

            {/* Answer Reveal Button & Fact */}
            <div className="pt-4 flex flex-col items-center justify-center gap-4">
              {!showAnswer ? (
                <button
                  onClick={() => {
                    setShowAnswer(true);
                    speakText(`The answer is: ${currentStep.triviaQuestion?.options[currentStep.triviaQuestion?.correctAnswerIndex || 0]}! ${currentStep.triviaQuestion?.explanation}`);
                  }}
                  className="btn-senior-lg bg-amber-400 text-stone-950 hover:bg-amber-300 text-2xl font-black px-12 py-5 shadow-2xl"
                >
                  SHOW ANSWER
                </button>
              ) : (
                <div className="bg-emerald-950/90 border-4 border-emerald-400 p-6 rounded-3xl w-full text-center space-y-3 animate-in zoom-in-95">
                  <h3 className="text-3xl sm:text-4xl font-black text-emerald-300">
                    {currentStep.triviaQuestion.options[currentStep.triviaQuestion.correctAnswerIndex]}!
                  </h3>
                  <p className="text-xl sm:text-2xl text-emerald-100 font-medium">
                    {currentStep.triviaQuestion.explanation}
                  </p>
                  <p className="text-base sm:text-lg text-amber-300 font-bold">
                    💡 <strong>Fun Fact:</strong> {currentStep.triviaQuestion.historicalNugget}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Stage Type 4: Music Challenge */}
        {currentStep.type === 'music_challenge' && (
          <div className="presentation-card rounded-3xl p-8 sm:p-14 space-y-8 shadow-2xl text-center">
            <span className="text-6xl block">🎵</span>
            <span className="text-lg font-black uppercase tracking-widest text-amber-400">
              Music Challenge: Finish the Song Title
            </span>
            <h2 className="presentation-title text-amber-200">
              {currentStep.promptText}
            </h2>
            <div className="text-2xl sm:text-3xl text-stone-200 font-serif italic max-w-3xl mx-auto">
              “Stop! In the Name of...”
            </div>
            {!showAnswer ? (
              <button
                onClick={() => {
                  setShowAnswer(true);
                  speakText('Stop! In the name of LOVE! By The Supremes, 1965!');
                }}
                className="btn-senior-lg bg-amber-400 text-stone-950 hover:bg-amber-300 text-2xl font-black mx-auto"
              >
                SHOW ANSWER & SING ALONG
              </button>
            ) : (
              <div className="bg-amber-400 text-stone-950 p-6 rounded-3xl max-w-2xl mx-auto font-black text-3xl sm:text-5xl shadow-2xl">
                ...LOVE! (1965)
              </div>
            )}
          </div>
        )}

        {/* Stage Type 5: AI Creates Our Group Story (Room Ideas) */}
        {currentStep.type === 'group_creation' && (
          <div className="presentation-card rounded-3xl p-6 sm:p-10 space-y-6 shadow-2xl">
            <div className="flex items-center gap-3">
              <span className="text-4xl">🎭</span>
              <div>
                <span className="text-xs uppercase font-extrabold tracking-widest text-amber-400">
                  Live AI Group Story
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Ask the Room & Create Story Live
                </h3>
              </div>
            </div>

            {/* Quick Prompts for Director to Ask Room */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-stone-900/90 p-4 rounded-2xl border border-stone-700">
                <label className="text-xs font-bold text-amber-400 block mb-1">
                  1. What city should our story happen in?
                </label>
                <input
                  type="text"
                  value={groupStoryFields.setting}
                  onChange={(e) => setGroupStoryFields({ ...groupStoryFields, setting: e.target.value })}
                  className="w-full bg-stone-800 text-white font-bold p-2.5 rounded-xl border border-stone-600 text-base"
                />
              </div>

              <div className="bg-stone-900/90 p-4 rounded-2xl border border-stone-700">
                <label className="text-xs font-bold text-amber-400 block mb-1">
                  2. Who is our star hero?
                </label>
                <input
                  type="text"
                  value={groupStoryFields.hero}
                  onChange={(e) => setGroupStoryFields({ ...groupStoryFields, hero: e.target.value })}
                  className="w-full bg-stone-800 text-white font-bold p-2.5 rounded-xl border border-stone-600 text-base"
                />
              </div>

              <div className="bg-stone-900/90 p-4 rounded-2xl border border-stone-700">
                <label className="text-xs font-bold text-amber-400 block mb-1">
                  3. What do they discover?
                </label>
                <input
                  type="text"
                  value={groupStoryFields.plot}
                  onChange={(e) => setGroupStoryFields({ ...groupStoryFields, plot: e.target.value })}
                  className="w-full bg-stone-800 text-white font-bold p-2.5 rounded-xl border border-stone-600 text-base"
                />
              </div>
            </div>

            {/* Generate & Modifiers */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                onClick={() => handleGenerateGroupStory()}
                className="btn-senior-lg bg-emerald-600 text-white hover:bg-emerald-700 text-xl font-extrabold px-8"
              >
                <Sparkles className="w-6 h-6 text-amber-300" />
                CREATE STORY LIVE FOR ROOM
              </button>

              {generatedLiveStory && (
                <>
                  <button
                    onClick={() => handleGenerateGroupStory('funnier')}
                    className="btn-senior bg-amber-400 text-stone-950 font-black hover:bg-amber-300"
                  >
                    😂 Make It Funnier
                  </button>
                  <button
                    onClick={() => handleGenerateGroupStory('surprise')}
                    className="btn-senior bg-purple-600 text-white font-bold hover:bg-purple-700"
                  >
                    🎁 Add a Surprise
                  </button>
                </>
              )}
            </div>

            {/* Story Display */}
            {generatedLiveStory && (
              <div className="bg-[#0B1A28] border-4 border-amber-400 p-8 rounded-3xl text-xl sm:text-2xl font-serif leading-relaxed text-amber-100 shadow-2xl animate-in fade-in">
                {generatedLiveStory}
              </div>
            )}
          </div>
        )}

        {/* Stage Type 6: Virtual Travel Stop */}
        {currentStep.type === 'travel_stop' && (
          <div className="presentation-card rounded-3xl p-8 sm:p-14 space-y-6 shadow-2xl">
            <span className="text-5xl block">🏛️</span>
            <h2 className="presentation-title text-amber-300">
              {currentStep.title}
            </h2>
            <p className="presentation-question text-stone-100 font-serif">
              "{currentStep.promptText}"
            </p>
          </div>
        )}

        {/* Stage Type 7: Closing */}
        {currentStep.type === 'closing' && (
          <div className="presentation-card rounded-3xl p-8 sm:p-14 text-center space-y-8 shadow-2xl">
            <span className="text-7xl block animate-bounce">👏</span>
            <h2 className="presentation-title text-amber-300 font-black">
              Thank You Everyone!
            </h2>
            <p className="presentation-question text-stone-100 font-serif max-w-3xl mx-auto">
              "{currentStep.promptText}"
            </p>
            <button
              onClick={() => setShowRatingModal(true)}
              className="btn-senior-lg bg-amber-400 text-stone-950 hover:bg-amber-300 text-2xl font-black mx-auto"
            >
              FINISH SESSION & TAKE NOTES
            </button>
          </div>
        )}
      </main>

      {/* Bottom Director Control Bar */}
      <footer className="border-t-2 border-stone-800 pt-4 flex items-center justify-between gap-4 max-w-6xl mx-auto w-full">
        <button
          onClick={handleBack}
          disabled={isFirstStep}
          className="btn-senior-lg bg-stone-800 text-stone-200 hover:bg-stone-700 disabled:opacity-30 text-xl font-bold"
        >
          <ArrowLeft className="w-6 h-6" /> BACK
        </button>

        <div className="flex items-center gap-2">
          {session.steps.map((s, idx) => (
            <div
              key={idx}
              className={`w-3.5 h-3.5 rounded-full transition-all ${
                idx === currentStepIndex
                  ? 'bg-amber-400 scale-125'
                  : idx < currentStepIndex
                  ? 'bg-emerald-500'
                  : 'bg-stone-700'
              }`}
            />
          ))}
        </div>

        <button
          onClick={handleNext}
          className="btn-senior-lg bg-amber-400 text-stone-950 hover:bg-amber-300 text-xl font-black px-10 shadow-xl"
        >
          {isLastStep ? 'FINISH SESSION' : 'NEXT'} <ArrowRight className="w-6 h-6" />
        </button>
      </footer>

      {/* After-Session Notes Modal ("HOW DID IT GO?") */}
      {showRatingModal && (
        <div className="fixed inset-0 z-50 bg-stone-950/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#FAF7F2] text-[#1E293B] w-full max-w-xl rounded-3xl border-4 border-amber-400 shadow-2xl p-6 sm:p-8 space-y-6">
            <div className="text-center space-y-1">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-navy-950">
                How Did It Go?
              </h3>
              <p className="text-stone-600 text-sm">
                Your feedback helps tailor next week's recommended activities.
              </p>
            </div>

            {/* Ratings: GREAT / GOOD / NOT FOR THIS GROUP */}
            <div className="grid grid-cols-3 gap-3">
              <button
                onClick={() => setRating('great')}
                className={`p-4 rounded-2xl border-2 text-center transition-all ${
                  rating === 'great'
                    ? 'bg-emerald-100 border-emerald-600 text-emerald-950 shadow-md font-extrabold'
                    : 'bg-white border-stone-300 text-stone-700 hover:bg-stone-50'
                }`}
              >
                <span className="text-3xl block mb-1">🌟</span>
                <span className="text-sm font-bold">GREAT</span>
              </button>

              <button
                onClick={() => setRating('good')}
                className={`p-4 rounded-2xl border-2 text-center transition-all ${
                  rating === 'good'
                    ? 'bg-amber-100 border-amber-500 text-amber-950 shadow-md font-extrabold'
                    : 'bg-white border-stone-300 text-stone-700 hover:bg-stone-50'
                }`}
              >
                <span className="text-3xl block mb-1">👍</span>
                <span className="text-sm font-bold">GOOD</span>
              </button>

              <button
                onClick={() => setRating('not_for_group')}
                className={`p-4 rounded-2xl border-2 text-center transition-all ${
                  rating === 'not_for_group'
                    ? 'bg-stone-200 border-stone-500 text-stone-900 shadow-md font-extrabold'
                    : 'bg-white border-stone-300 text-stone-700 hover:bg-stone-50'
                }`}
              >
                <span className="text-3xl block mb-1">🤔</span>
                <span className="text-sm font-bold">NOT FOR GROUP</span>
              </button>
            </div>

            {/* Optional Director Notes */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-stone-600 block">
                Quick Director Notes (e.g. “Loved the Brooklyn questions”, “More music”):
              </label>
              <textarea
                rows={3}
                value={directorNotes}
                onChange={(e) => setDirectorNotes(e.target.value)}
                placeholder="e.g., High engagement on the Bewitched trivia! Next week try Motown music..."
                className="w-full p-3.5 rounded-xl border-2 border-stone-300 text-navy-950 text-sm focus:border-amber-500 font-sans"
              />
              <p className="text-[11px] text-stone-400 italic">
                * Note: We never record resident names or sensitive medical data.
              </p>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={handleSaveFeedbackAndFinish}
                className="btn-senior-lg bg-emerald-700 text-white hover:bg-emerald-800 font-extrabold w-full"
              >
                Save Notes & Return to Dashboard
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
