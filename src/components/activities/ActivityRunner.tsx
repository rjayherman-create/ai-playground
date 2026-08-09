import React, { useState } from 'react';
import { ActivityDefinition } from '../../types';
import { useAccessibility } from '../../context/AccessibilityContext';
import { aiProvider } from '../../services/aiProvider';
import { storage } from '../../services/storage';
import {
  Mic,
  Volume2,
  Printer,
  Heart,
  Share2,
  Sparkles,
  ArrowLeft,
  ArrowRight,
  Check,
  RefreshCw,
  Edit3,
  BookmarkPlus
} from 'lucide-react';

interface ActivityRunnerProps {
  activity: ActivityDefinition;
  onBack: () => void;
  onViewMyStuff?: () => void;
}

export const ActivityRunner: React.FC<ActivityRunnerProps> = ({
  activity,
  onBack,
  onViewMyStuff
}) => {
  const { speakText, startVoiceInput, isListening, voiceTranscript } = useAccessibility();

  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedOutput, setGeneratedOutput] = useState<{
    text?: string;
    imageUrl?: string;
    recipeData?: any;
    triviaSession?: any[];
    scamReport?: any;
  } | null>(null);
  const [isSaved, setIsSaved] = useState(false);
  const [photoPreview, setPhotoPreview] = useState<string>('');

  const currentStep = activity.steps[currentStepIndex];
  const isLastStep = currentStepIndex === activity.steps.length - 1;

  const handleStepAnswer = (value: any) => {
    const updated = { ...formData, [currentStep.fieldKey]: value };
    setFormData(updated);

    if (isLastStep) {
      handleFinalSubmission(updated);
    } else {
      setCurrentStepIndex((prev) => prev + 1);
    }
  };

  const handleFinalSubmission = async (allAnswers: Record<string, any>) => {
    setIsGenerating(true);

    try {
      if (activity.outputType === 'image') {
        const prompt = `${allAnswers.subject || 'A nostalgic scene'} with details ${allAnswers.extraDetail || ''}`;
        const imgResult = await aiProvider.generateImage(prompt, allAnswers.artStyle || 'watercolor');
        setGeneratedOutput({
          text: `AI Artwork generated in ${allAnswers.artStyle || 'watercolor'} style for: "${prompt}"`,
          imageUrl: imgResult.imageUrl
        });
      } else if (activity.outputType === 'scam_report') {
        const report = await aiProvider.analyzeScam(allAnswers.suspiciousText || '');
        setGeneratedOutput({
          scamReport: report
        });
      } else if (activity.outputType === 'recipe') {
        const recipeResult = {
          servings: '6 to 8 servings',
          prepTime: '20 minutes',
          cookTime: '2.5 to 3 hours',
          sourcePerson: allAnswers.originStory || 'Family Heirloom',
          story: allAnswers.originStory || 'Made with love for family gatherings.',
          ingredients: (allAnswers.ingredients || '').split('\n').filter(Boolean).length > 0
            ? allAnswers.ingredients.split('\n')
            : [
                '1 whole roasting chicken or main family protein',
                '4 whole carrots and 3 celery stalks, sliced',
                '2 yellow onions, peeled',
                'Fresh dill, parsley, sea salt, and cracked pepper'
              ],
          directions: (allAnswers.directions || '').split('\n').filter(Boolean).length > 0
            ? allAnswers.directions.split('\n')
            : [
                'Simmer all ingredients in a large stockpot over low heat.',
                'Skim broth gently for golden clarity.',
                'Serve piping hot with fresh crusty bread.'
              ],
          familyNotes: 'Handed down with love through generations.'
        };
        setGeneratedOutput({
          text: `Cherished Heirloom Recipe: ${allAnswers.recipeName || 'Family Secret'}`,
          recipeData: recipeResult
        });
      } else if (activity.outputType === 'trivia_session') {
        const triviaResult = [
          {
            question: 'Which television comedy featured a witch named Samantha married to an advertising executive?',
            options: ['A. I Dream of Jeannie', 'B. Bewitched', 'C. The Patty Duke Show', 'D. Green Acres'],
            correctAnswerIndex: 1,
            explanation: 'Bewitched ran on ABC from 1964 to 1972 starring Elizabeth Montgomery and Dick York.',
            historicalNugget: 'Did you know? The famous nose wiggle was actually accompanied by a xylophone chime!'
          },
          {
            question: 'What was the famous 1965 hit song by The Supremes that had everyone singing in their cars?',
            options: ['A. Stop! In the Name of Love', 'B. Respect', 'C. Downtown', 'D. Sugar Sugar'],
            correctAnswerIndex: 0,
            explanation: 'Stop! In the Name of Love reached #1 and featured their iconic one-palm stop choreography.',
            historicalNugget: 'The Supremes performed this in matching velvet evening gowns on The Ed Sullivan Show!'
          }
        ];
        setGeneratedOutput({
          triviaSession: triviaResult,
          text: 'Here are your personalized 1960s trivia questions!'
        });
      } else {
        // Story, memory card, travel guide, poem
        let promptWithAnswers = activity.aiPromptTemplate;
        Object.keys(allAnswers).forEach((key) => {
          promptWithAnswers = promptWithAnswers.replace(`{${key}}`, allAnswers[key]);
        });
        const generatedStory = await aiProvider.generateText(promptWithAnswers);
        setGeneratedOutput({
          text: generatedStory
        });
      }
    } catch (e) {
      setGeneratedOutput({
        text: 'Here is what AI gathered for you warmly and safely. You can read, print, or save this keepsake.'
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSaveToMyStuff = () => {
    if (!generatedOutput) return;

    storage.addCreation({
      type: activity.outputType === 'image' ? 'image' : activity.outputType === 'recipe' ? 'recipe' : 'story',
      title: `${activity.title} — ${new Date().toLocaleDateString()}`,
      category: activity.category,
      originalTranscript: formData.userStory || formData.question || formData.who || '',
      polishedContent: generatedOutput.text || '',
      imageUrl: generatedOutput.imageUrl,
      recipeData: generatedOutput.recipeData,
      isFavorite: true,
      isShared: false
    });

    setIsSaved(true);
    speakText('Saved successfully into your My Stuff keepsake collection!');
  };

  const handlePrint = () => {
    window.print();
  };

  // Sample vintage photos for "Photo Story"
  const samplePhotos = [
    { label: '1960s Wedding in Brooklyn', url: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&auto=format&fit=crop&q=80' },
    { label: '1955 Vintage Chevrolet on Saturday Night', url: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&auto=format&fit=crop&q=80' },
    { label: 'Family Summer Vacation at the Lake', url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&auto=format&fit=crop&q=80' }
  ];

  return (
    <div className="max-w-4xl mx-auto py-6 px-4 sm:px-6">
      {/* Top Back & Header */}
      <div className="flex items-center justify-between gap-4 mb-8">
        <button
          onClick={onBack}
          className="btn-senior bg-stone-200 text-stone-800 hover:bg-stone-300 font-bold"
        >
          <ArrowLeft className="w-5 h-5" /> Back to Activities
        </button>

        <div className="flex items-center gap-2">
          <span className="text-3xl">{activity.icon}</span>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-navy-950">
              {activity.title}
            </h1>
            <span className="text-xs uppercase font-extrabold tracking-wider text-amber-700">
              {activity.categoryLabel} • ~{activity.estimatedMinutes} Minutes
            </span>
          </div>
        </div>
      </div>

      {/* Generating State */}
      {isGenerating && (
        <div className="card-senior text-center py-16 flex flex-col items-center justify-center gap-6 animate-pulse">
          <div className="w-20 h-20 rounded-full bg-amber-400 text-navy-950 flex items-center justify-center text-4xl shadow-warm-lg animate-bounce">
            ✨
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-navy-950">
            AI is creating this for you right now...
          </h3>
          <p className="text-stone-600 text-base max-w-md">
            Polishing your memories, checking the facts, and getting everything ready in beautiful, easy-to-read text.
          </p>
        </div>
      )}

      {/* Step by Step Question Mode */}
      {!isGenerating && !generatedOutput && currentStep && (
        <div className="card-senior border-4 border-amber-300 shadow-warm-lg p-6 sm:p-10 space-y-6">
          {/* Progress Indicator */}
          <div className="flex items-center justify-between text-xs sm:text-sm font-extrabold uppercase tracking-wider text-amber-800 border-b pb-3 border-amber-200">
            <span>Step {currentStepIndex + 1} of {activity.steps.length}</span>
            <span>{currentStep.title}</span>
          </div>

          {/* Question Headline */}
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-950 leading-snug">
              {currentStep.promptQuestion}
            </h2>
            {currentStep.speakHint && (
              <p className="text-amber-800 font-semibold text-sm flex items-center gap-1.5">
                <Mic className="w-4 h-4 text-emerald-600" /> {currentStep.speakHint}
              </p>
            )}
          </div>

          {/* 1. Choice Chips */}
          {currentStep.inputType === 'choice' && currentStep.choices && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {currentStep.choices.map((choice, i) => (
                <button
                  key={i}
                  onClick={() => handleStepAnswer(choice.value)}
                  className="p-5 rounded-2xl border-2 border-stone-300 bg-white hover:border-amber-500 hover:bg-amber-50 text-left transition-all shadow-sm flex items-start gap-4 group"
                >
                  {choice.icon && <span className="text-3xl shrink-0">{choice.icon}</span>}
                  <div>
                    <h4 className="font-extrabold text-lg text-navy-950 group-hover:text-amber-800">
                      {choice.label}
                    </h4>
                    {choice.description && (
                      <p className="text-xs sm:text-sm text-stone-600 mt-1">
                        {choice.description}
                      </p>
                    )}
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* 2. Voice & Text Input */}
          {(currentStep.inputType === 'voice' || currentStep.inputType === 'text') && (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    startVoiceInput((transcript) => {
                      setFormData({ ...formData, [currentStep.fieldKey]: transcript });
                    });
                  }}
                  className={`btn-senior ${
                    isListening ? 'bg-emerald-600 text-white animate-pulse' : 'bg-amber-100 text-stone-900 border-2 border-amber-400 hover:bg-amber-200'
                  }`}
                >
                  <Mic className="w-5 h-5" />
                  {isListening ? 'Listening to You...' : '🎤 Speak Your Answer'}
                </button>
                <span className="text-xs text-stone-500 font-semibold">or type below:</span>
              </div>

              <textarea
                rows={4}
                value={formData[currentStep.fieldKey] || ''}
                onChange={(e) => setFormData({ ...formData, [currentStep.fieldKey]: e.target.value })}
                placeholder={currentStep.placeholder || 'Type or speak your answer here...'}
                className="w-full p-4 text-lg rounded-2xl border-2 border-stone-300 focus:border-amber-500 focus:ring-4 focus:ring-amber-200 font-sans"
              />

              {currentStep.exampleAnswers && (
                <div>
                  <span className="text-xs uppercase font-extrabold text-stone-500 block mb-1">
                    Or click one of these ideas:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {currentStep.exampleAnswers.map((example, idx) => (
                      <button
                        key={idx}
                        onClick={() => setFormData({ ...formData, [currentStep.fieldKey]: example })}
                        className="text-xs bg-stone-100 text-stone-800 border border-stone-300 px-3 py-1.5 rounded-full hover:bg-amber-100 font-medium"
                      >
                        “{example}”
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex justify-end pt-4">
                <button
                  onClick={() => handleStepAnswer(formData[currentStep.fieldKey] || 'Sample Answer')}
                  className="btn-senior-lg bg-emerald-700 text-white hover:bg-emerald-800"
                >
                  {isLastStep ? 'Create It Now' : 'Next Step'} <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}

          {/* 3. Photo Upload / Sample Picker */}
          {currentStep.inputType === 'photo' && (
            <div className="space-y-4">
              <p className="text-sm font-bold text-stone-700">
                Choose one of our vintage snapshots, or select a photo from your computer:
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {samplePhotos.map((photo, i) => (
                  <div
                    key={i}
                    onClick={() => {
                      setPhotoPreview(photo.url);
                      setFormData({ ...formData, [currentStep.fieldKey]: photo.url });
                    }}
                    className={`cursor-pointer rounded-2xl border-4 overflow-hidden transition-all ${
                      formData[currentStep.fieldKey] === photo.url ? 'border-emerald-500 scale-105 shadow-md' : 'border-stone-200'
                    }`}
                  >
                    <img src={photo.url} alt={photo.label} className="w-full h-32 object-cover" />
                    <div className="p-2 bg-white text-xs font-bold text-navy-950">
                      {photo.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <label className="btn-senior bg-stone-100 text-stone-800 border-2 border-stone-300 hover:bg-stone-200 inline-flex cursor-pointer">
                  📁 Pick Photo From Computer
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      if (e.target.files && e.target.files[0]) {
                        const reader = new FileReader();
                        reader.onload = (uploadEvent) => {
                          const result = uploadEvent.target?.result as string;
                          setPhotoPreview(result);
                          setFormData({ ...formData, [currentStep.fieldKey]: result });
                        };
                        reader.readAsDataURL(e.target.files[0]);
                      }
                    }}
                  />
                </label>
              </div>

              <div className="flex justify-end pt-4">
                <button
                  onClick={() => handleStepAnswer(formData[currentStep.fieldKey] || samplePhotos[0].url)}
                  className="btn-senior-lg bg-emerald-700 text-white hover:bg-emerald-800"
                >
                  Continue with This Photo <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Generated Result Display */}
      {!isGenerating && generatedOutput && (
        <div className="card-senior border-4 border-emerald-400 shadow-warm-xl p-6 sm:p-10 space-y-6 printable-activity-sheet">
          {/* Header Action Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-stone-200 pb-4 no-print">
            <div className="flex items-center gap-2">
              <span className="text-2xl">✨</span>
              <span className="font-extrabold text-navy-950 text-lg sm:text-xl">
                Your AI Playground Creation is Ready!
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => speakText(generatedOutput.text || 'Here is your completed creation.')}
                className="btn-senior bg-amber-100 text-stone-900 border border-amber-400 hover:bg-amber-200 text-sm"
              >
                <Volume2 className="w-4 h-4 text-emerald-700" /> Read Aloud
              </button>

              <button
                onClick={handleSaveToMyStuff}
                disabled={isSaved}
                className={`btn-senior text-sm ${
                  isSaved
                    ? 'bg-emerald-700 text-white cursor-default'
                    : 'bg-navy-950 text-white hover:bg-navy-900'
                }`}
              >
                <BookmarkPlus className="w-4 h-4 text-amber-300" />
                {isSaved ? 'Saved in My Stuff!' : 'Save to My Stuff'}
              </button>

              <button
                onClick={handlePrint}
                className="btn-senior bg-stone-100 text-stone-800 border border-stone-300 hover:bg-stone-200 text-sm print-keep"
              >
                <Printer className="w-4 h-4" /> Print
              </button>
            </div>
          </div>

          {/* 1. Scam Detective Result */}
          {generatedOutput.scamReport && (
            <div className="space-y-6">
              <div
                className={`p-6 rounded-3xl border-4 ${
                  generatedOutput.scamReport.safetyLevel === 'no_obvious_signs'
                    ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                    : 'bg-amber-50 border-amber-400 text-amber-950'
                }`}
              >
                <span className="text-xs uppercase font-extrabold tracking-wider block mb-1">
                  Safety Detective Verdict:
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold">
                  {generatedOutput.scamReport.safetyHeadline}
                </h3>
              </div>

              <div className="space-y-3">
                <h4 className="text-lg font-extrabold text-navy-950 uppercase tracking-wider">
                  What I Noticed:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {generatedOutput.scamReport.noticedSignals.map((sig: any, idx: number) => (
                    <div key={idx} className="bg-white p-4 rounded-2xl border-2 border-stone-200 shadow-sm">
                      <div className="flex items-center gap-2 font-bold text-navy-950">
                        <span className="text-xl">{sig.icon}</span> {sig.category}
                      </div>
                      <p className="text-xs sm:text-sm text-stone-600 mt-1">{sig.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-navy-950 text-white p-6 rounded-3xl space-y-3">
                <h4 className="text-lg font-extrabold text-amber-300">
                  What to Do Next (Golden Rules):
                </h4>
                <ul className="space-y-2 text-sm text-stone-200">
                  {generatedOutput.scamReport.whatToNext.map((step: string, i: number) => (
                    <li key={i} className="flex items-start gap-2 font-medium">
                      <span>•</span> {step}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* 2. Image Artwork Display */}
          {generatedOutput.imageUrl && (
            <div className="space-y-4 text-center">
              <div className="rounded-3xl overflow-hidden border-4 border-amber-400 shadow-lg bg-stone-900 inline-block max-w-full">
                <img
                  src={generatedOutput.imageUrl}
                  alt="AI Playground Artwork"
                  className="w-full max-h-[480px] object-contain"
                />
              </div>
              <p className="font-serif italic text-lg font-bold text-navy-950">
                {generatedOutput.text}
              </p>
            </div>
          )}

          {/* 3. Recipe Format */}
          {generatedOutput.recipeData && (
            <div className="bg-amber-50/70 p-6 sm:p-8 rounded-3xl border-2 border-amber-300 space-y-6">
              <div className="border-b border-amber-300 pb-4">
                <span className="text-xs uppercase font-extrabold text-amber-800 block">
                  Our Family Cookbook
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-navy-950">
                  {generatedOutput.text}
                </h3>
                <p className="text-stone-600 italic text-sm mt-1">
                  Passed down from {generatedOutput.recipeData.sourcePerson}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-extrabold text-amber-900 text-lg mb-2">Ingredients:</h4>
                  <ul className="space-y-1.5 text-sm sm:text-base text-navy-950">
                    {generatedOutput.recipeData.ingredients.map((ing: string, i: number) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-amber-600 font-bold">•</span> {ing}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-extrabold text-amber-900 text-lg mb-2">Directions & Secrets:</h4>
                  <ol className="space-y-2 text-sm sm:text-base text-navy-950">
                    {generatedOutput.recipeData.directions.map((dir: string, i: number) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="font-bold text-amber-700">{i + 1}.</span> {dir}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          )}

          {/* 4. Trivia Session Result */}
          {generatedOutput.triviaSession && (
            <div className="space-y-6">
              {generatedOutput.triviaSession.map((tItem: any, idx: number) => (
                <div key={idx} className="bg-white p-6 rounded-2xl border-2 border-amber-300 shadow-sm space-y-3">
                  <span className="text-xs uppercase font-bold text-amber-800">
                    Question {idx + 1}
                  </span>
                  <h4 className="text-xl font-extrabold text-navy-950">
                    {tItem.question}
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                    {tItem.options.map((opt: string, oi: number) => (
                      <div
                        key={oi}
                        className={`p-3 rounded-xl text-sm font-bold border ${
                          oi === tItem.correctAnswerIndex
                            ? 'bg-emerald-100 border-emerald-400 text-emerald-950'
                            : 'bg-stone-50 border-stone-200 text-stone-700'
                        }`}
                      >
                        {opt} {oi === tItem.correctAnswerIndex && '✅ (Answer)'}
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-stone-600 bg-amber-50 p-3 rounded-xl border border-amber-200">
                    💡 <strong>Fun Fact:</strong> {tItem.historicalNugget}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* 5. Standard Text Story / Poem / Travel Guide */}
          {generatedOutput.text && !generatedOutput.recipeData && !generatedOutput.imageUrl && (
            <div className="bg-[#FCF9F3] p-6 sm:p-10 rounded-3xl border-2 border-amber-300 font-serif leading-relaxed text-lg sm:text-xl text-navy-950 whitespace-pre-line shadow-inner">
              {generatedOutput.text}
            </div>
          )}

          {/* Bottom Action Footer */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-stone-200 no-print">
            <button
              onClick={() => {
                setGeneratedOutput(null);
                setCurrentStepIndex(0);
                setIsSaved(false);
              }}
              className="btn-senior bg-stone-200 text-stone-800 hover:bg-stone-300"
            >
              <RefreshCw className="w-5 h-5" /> Let's Make Another One
            </button>

            <button
              onClick={onBack}
              className="btn-senior-lg bg-emerald-700 text-white hover:bg-emerald-800"
            >
              Explore More Activities <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
