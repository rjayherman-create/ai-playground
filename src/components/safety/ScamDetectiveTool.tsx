import React, { useState } from 'react';
import { aiProvider } from '../../services/aiProvider';
import { ScamReport } from '../../types';
import { useAccessibility } from '../../context/AccessibilityContext';
import { ShieldCheck, AlertTriangle, CheckCircle, Search, Mic, ArrowRight, RefreshCw, PhoneCall } from 'lucide-react';

export const ScamDetectiveTool: React.FC = () => {
  const { speakText, startVoiceInput, isListening } = useAccessibility();
  const [inputText, setInputText] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [report, setReport] = useState<ScamReport | null>(null);

  const sampleScams = [
    {
      title: '🚨 Fake Grandchild Emergency Call',
      text: 'Grandpa, I got into a terrible car accident while traveling in Mexico and was arrested. Please don\'t tell Mom! The bail bond agent says I need $2,500 immediately via Apple gift cards or wire transfer before 5 PM.'
    },
    {
      title: '⚠️ Fake Bank Security Text',
      text: 'URGENT: Your Chase Bank debit card has been suspended due to unauthorized charges. Click this link http://chase-verify-login99.xyz immediately and enter your PIN and SSN to unlock your account.'
    },
    {
      title: '🎁 Fake Publishers Clearing House Sweepstakes',
      text: 'Congratulations! You have won $3.5 Million from Publishers Clearing House. To release your cashier check, you must pay $750 in processing taxes using Vanilla Visa gift cards.'
    }
  ];

  const handleScan = async (textToScan: string) => {
    if (!textToScan.trim()) return;
    setIsScanning(true);
    try {
      const res = await aiProvider.analyzeScam(textToScan);
      setReport(res);
      speakText(`${res.safetyHeadline}. Here is what AI Playground noticed about this message.`);
    } catch (e) {
      console.error(e);
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <div className="card-senior border-4 border-amber-400 bg-white p-6 sm:p-10 space-y-8 max-w-4xl mx-auto shadow-warm-xl">
      {/* Title */}
      <div className="flex items-center gap-3.5 border-b pb-4 border-amber-200">
        <div className="w-12 h-12 rounded-2xl bg-amber-500 text-stone-950 flex items-center justify-center text-2xl font-bold">
          🛡️
        </div>
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-950">
            Scam Detective: Is This Message Safe?
          </h2>
          <p className="text-stone-600 text-sm">
            Paste any suspicious text message, email, or describe what a caller told you over the phone.
          </p>
        </div>
      </div>

      {/* Input Area */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <label className="text-sm font-extrabold uppercase tracking-wider text-navy-950">
            Paste the Message or Describe the Call:
          </label>
          <button
            onClick={() => {
              startVoiceInput((t) => setInputText(t));
            }}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
              isListening
                ? 'bg-emerald-600 text-white animate-pulse'
                : 'bg-amber-100 text-stone-900 border border-amber-400 hover:bg-amber-200'
            }`}
          >
            <Mic className="w-4 h-4" /> {isListening ? 'Listening...' : 'Speak the Message'}
          </button>
        </div>

        <textarea
          rows={4}
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="e.g., Paste text here or type: A caller said my grandson was in jail and wanted money..."
          className="w-full p-4 rounded-2xl border-2 border-stone-300 text-lg font-sans focus:border-amber-500 focus:ring-4 focus:ring-amber-200"
        />

        {/* Try Sample Buttons */}
        <div>
          <span className="text-xs font-extrabold uppercase text-stone-500 block mb-2">
            Or test one of these common scam examples:
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {sampleScams.map((sample, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setInputText(sample.text);
                  handleScan(sample.text);
                }}
                className="p-3 rounded-xl border border-stone-200 bg-stone-50 hover:bg-amber-50 hover:border-amber-400 text-left text-xs font-bold text-navy-950 transition-all"
              >
                {sample.title}
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            onClick={() => handleScan(inputText)}
            disabled={!inputText.trim() || isScanning}
            className="btn-senior-lg bg-emerald-700 text-white hover:bg-emerald-800 font-extrabold px-10 disabled:opacity-50"
          >
            <Search className="w-5 h-5" />
            {isScanning ? 'Analyzing Signals...' : 'Analyze This Message Safely'}
          </button>
        </div>
      </div>

      {/* Detective Scan Report */}
      {report && (
        <div className="space-y-6 pt-6 border-t-2 border-stone-200 animate-in fade-in">
          {/* Verdict Banner */}
          <div
            className={`p-6 rounded-3xl border-4 flex items-start gap-4 ${
              report.safetyLevel === 'no_obvious_signs'
                ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                : 'bg-amber-50 border-amber-500 text-amber-950'
            }`}
          >
            {report.safetyLevel === 'no_obvious_signs' ? (
              <CheckCircle className="w-10 h-10 text-emerald-600 shrink-0 mt-1" />
            ) : (
              <AlertTriangle className="w-10 h-10 text-amber-600 shrink-0 mt-1" />
            )}
            <div>
              <span className="text-xs uppercase font-extrabold tracking-widest block opacity-80">
                Safety Assessment:
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold">
                {report.safetyHeadline}
              </h3>
              <p className="text-xs text-stone-600 mt-1 font-semibold">
                * Remember: AI helps spot warning signs, but always verify real-world requests directly with family or your bank.
              </p>
            </div>
          </div>

          {/* What I Noticed */}
          <div className="space-y-3">
            <h4 className="text-lg font-extrabold text-navy-950 uppercase tracking-wider">
              What I Noticed in This Message:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {report.noticedSignals.map((sig, i) => (
                <div key={i} className="bg-stone-50 p-4 rounded-2xl border-2 border-stone-200 shadow-sm space-y-1">
                  <div className="flex items-center gap-2 font-bold text-navy-950">
                    <span className="text-xl">{sig.icon}</span>
                    <span>{sig.category}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                    {sig.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* What to Do Next */}
          <div className="bg-navy-950 text-white p-6 sm:p-8 rounded-3xl space-y-4">
            <h4 className="text-xl font-extrabold text-amber-300 flex items-center gap-2">
              <PhoneCall className="w-5 h-5" /> What to Do Next (Golden Rules):
            </h4>
            <ol className="space-y-2 text-sm sm:text-base text-stone-200">
              {report.whatToNext.map((step, si) => (
                <li key={si} className="font-medium">
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}
    </div>
  );
};
