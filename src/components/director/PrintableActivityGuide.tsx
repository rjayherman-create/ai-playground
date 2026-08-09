import React from 'react';
import { GroupSession } from '../../types';
import { Printer, ArrowLeft, CheckCircle2 } from 'lucide-react';

interface PrintableActivityGuideProps {
  session: GroupSession;
  onBack: () => void;
}

export const PrintableActivityGuide: React.FC<PrintableActivityGuideProps> = ({ session, onBack }) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-6 bg-white min-h-screen">
      {/* Top Action Bar (hidden in print) */}
      <div className="flex items-center justify-between gap-4 mb-8 no-print border-b pb-4">
        <button
          onClick={onBack}
          className="btn-senior bg-stone-200 text-stone-800 hover:bg-stone-300 font-bold"
        >
          <ArrowLeft className="w-5 h-5" /> Back to Dashboard
        </button>

        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-stone-500">
            Clean paper printout for offline running
          </span>
          <button
            onClick={handlePrint}
            className="btn-senior-lg bg-navy-950 text-white hover:bg-navy-900 shadow-md print-keep"
          >
            <Printer className="w-5 h-5 text-amber-300" />
            Print Activity Guide (PDF)
          </button>
        </div>
      </div>

      {/* Printable Sheet */}
      <div className="printable-activity-sheet border-4 border-black p-8 sm:p-12 rounded-2xl space-y-8 font-serif text-black">
        {/* Header */}
        <div className="border-b-4 border-black pb-6 flex items-start justify-between">
          <div>
            <span className="text-xs uppercase font-sans font-black tracking-widest text-stone-700 block">
              AI Playground • Activity Director Session Guide
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-black font-sans mt-1">
              {session.title}
            </h1>
            <p className="text-sm font-sans font-bold text-stone-700 mt-1">
              Theme: {session.theme} • Total Time: {session.totalMinutes} Minutes
            </p>
          </div>
          <div className="text-right font-sans text-xs font-bold">
            <div>Community Edition</div>
            <div className="text-stone-500">No tech required</div>
          </div>
        </div>

        {/* Quick Facilitator Checklist */}
        <div className="bg-stone-100 p-4 rounded-xl border-2 border-stone-300 font-sans text-xs sm:text-sm space-y-1">
          <h3 className="font-extrabold uppercase text-stone-900">
            Director Quick Tips:
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-stone-800">
            <li>• <strong>Supplies:</strong> None needed (Optional: large TV display)</li>
            <li>• <strong>Tone:</strong> Warm, celebratory, no wrong answers!</li>
            <li>• <strong>Encouragement:</strong> Allow conversation to flow freely</li>
            <li>• <strong>Accessibility:</strong> Speak slowly, clearly and face the room</li>
          </ul>
        </div>

        {/* Step-by-Step Agenda */}
        <div className="space-y-6">
          <h2 className="text-xl font-sans font-extrabold uppercase tracking-wider border-b-2 border-black pb-2">
            Step-by-Step Session Plan:
          </h2>

          {session.steps.map((step, index) => (
            <div key={index} className="border-b border-stone-300 pb-6 space-y-3">
              <div className="flex items-center justify-between font-sans">
                <h3 className="text-lg font-bold text-black flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-black text-white flex items-center justify-center text-xs">
                    {index + 1}
                  </span>
                  {step.title}
                </h3>
                <span className="text-xs font-extrabold bg-stone-200 px-2.5 py-1 rounded-md">
                  ~{step.durationMinutes} Minutes
                </span>
              </div>

              <div className="text-xs font-sans text-stone-700 italic">
                <strong>Director Instructions:</strong> {step.instructions}
              </div>

              <div className="p-4 bg-stone-50 rounded-xl border border-stone-300 text-base leading-relaxed">
                <strong>Read Aloud / Ask the Room:</strong><br />
                “{step.promptText}”
              </div>

              {/* Trivia Details & Answers */}
              {step.triviaQuestion && (
                <div className="p-4 bg-stone-100 rounded-xl border border-stone-400 font-sans text-sm space-y-2 mt-2">
                  <h4 className="font-extrabold text-black">
                    Trivia Question: {step.triviaQuestion.question}
                  </h4>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {step.triviaQuestion.options.map((opt, oi) => (
                      <div
                        key={oi}
                        className={`p-2 rounded border ${
                          oi === step.triviaQuestion?.correctAnswerIndex
                            ? 'bg-black text-white font-bold'
                            : 'bg-white text-stone-800'
                        }`}
                      >
                        {opt} {oi === step.triviaQuestion?.correctAnswerIndex && '✓ (CORRECT ANSWER)'}
                      </div>
                    ))}
                  </div>
                  <div className="text-xs text-stone-800 font-semibold pt-1">
                    <strong>Fact to Share:</strong> {step.triviaQuestion.historicalNugget}
                  </div>
                </div>
              )}

              {/* Reminiscence Prompts */}
              {step.reminiscencePrompt?.followUpQuestions && (
                <div className="p-3 bg-stone-50 rounded-xl border border-stone-300 font-sans text-xs space-y-1">
                  <strong>Follow-up conversation questions:</strong>
                  <ul className="list-disc list-inside space-y-1 text-stone-700">
                    {step.reminiscencePrompt.followUpQuestions.map((fq, fi) => (
                      <li key={fi}>{fq}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Footer Notes Section */}
        <div className="border-t-2 border-black pt-6 font-sans text-xs text-stone-600 flex justify-between items-center">
          <div>
            AI Playground • Discover. Create. Remember. Play.
          </div>
          <div>
            Community Program Guide • Keep for next session
          </div>
        </div>
      </div>
    </div>
  );
};
