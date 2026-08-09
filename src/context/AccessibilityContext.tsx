import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { AccessibilitySettings, FontSizeOption } from '../types';

interface AccessibilityContextType {
  settings: AccessibilitySettings;
  setFontSize: (size: FontSizeOption) => void;
  toggleHighContrast: () => void;
  toggleWarmSepia: () => void;
  toggleTvMode: () => void;
  toggleReadAloud: () => void;
  toggleCaptions: () => void;
  toggleReduceMotion: () => void;
  setSpeechRate: (rate: number) => void;
  speakText: (text: string, onEnd?: () => void) => void;
  stopSpeaking: () => void;
  isSpeaking: boolean;
  activeCaption: string;
  // Voice input state
  isListening: boolean;
  voiceTranscript: string;
  startVoiceInput: (onResult?: (text: string) => void) => void;
  stopVoiceInput: () => void;
  clearVoiceTranscript: () => void;
}

const defaultSettings: AccessibilitySettings = {
  fontSize: 'large', // Default to large for senior-friendly readability!
  highContrast: false,
  warmSepia: false,
  readAloud: false,
  captions: true,
  reduceMotion: false,
  speechRate: 0.9, // Gentle, clear pacing for older adults
};

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export const AccessibilityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<AccessibilitySettings>(() => {
    try {
      const saved = localStorage.getItem('ai_playground_accessibility');
      return saved ? JSON.parse(saved) : defaultSettings;
    } catch {
      return defaultSettings;
    }
  });

  const [isSpeaking, setIsSpeaking] = useState(false);
  const [activeCaption, setActiveCaption] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [voiceTranscript, setVoiceTranscript] = useState('');

  // Persist settings & scale root font size immediately across the whole document
  useEffect(() => {
    try {
      localStorage.setItem('ai_playground_accessibility', JSON.stringify(settings));
    } catch (e) {
      console.warn('Could not save accessibility settings', e);
    }

    // Apply root font-size scaling to HTML root so ALL rem units scale dynamically!
    const html = document.documentElement;
    const body = document.body;
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;

    if (settings.fontSize === 'normal') {
      html.style.fontSize = isMobile ? '15px' : '16px';
    } else if (settings.fontSize === 'large') {
      html.style.fontSize = isMobile ? '17px' : '20px';
    } else if (settings.fontSize === 'extra-large') {
      html.style.fontSize = isMobile ? '19px' : '24px';
    }

    body.classList.remove('font-normal', 'font-large', 'font-xl', 'high-contrast-mode', 'warm-sepia-mode', 'tv-mode', 'reduce-motion-mode');
    
    if (settings.fontSize === 'normal') body.classList.add('font-normal');
    if (settings.fontSize === 'large') body.classList.add('font-large');
    if (settings.fontSize === 'extra-large') body.classList.add('font-xl');
    if (settings.highContrast) body.classList.add('high-contrast-mode');
    if (settings.warmSepia) body.classList.add('warm-sepia-mode');
    if (settings.isTvMode) body.classList.add('tv-mode');
    if (settings.reduceMotion) body.classList.add('reduce-motion-mode');
  }, [settings]);

  const setFontSize = (fontSize: FontSizeOption) => {
    setSettings((prev) => ({ ...prev, fontSize }));
  };

  const toggleHighContrast = () => {
    setSettings((prev) => ({ ...prev, highContrast: !prev.highContrast, warmSepia: false }));
  };

  const toggleWarmSepia = () => {
    setSettings((prev) => ({ ...prev, warmSepia: !prev.warmSepia, highContrast: false }));
  };

  const toggleTvMode = () => {
    setSettings((prev) => ({ ...prev, isTvMode: !prev.isTvMode }));
  };

  const toggleReadAloud = () => {
    setSettings((prev) => ({ ...prev, readAloud: !prev.readAloud }));
  };

  const toggleCaptions = () => {
    setSettings((prev) => ({ ...prev, captions: !prev.captions }));
  };

  const toggleReduceMotion = () => {
    setSettings((prev) => ({ ...prev, reduceMotion: !prev.reduceMotion }));
  };

  const setSpeechRate = (speechRate: number) => {
    setSettings((prev) => ({ ...prev, speechRate }));
  };

  // Text-To-Speech
  const speakText = useCallback((text: string, onEnd?: () => void) => {
    if (!text || typeof window === 'undefined' || !window.speechSynthesis) return;

    window.speechSynthesis.cancel();
    setActiveCaption(text);
    setIsSpeaking(true);

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = settings.speechRate || 0.9;
    utterance.pitch = 1.0;
    utterance.lang = 'en-US';

    // Attempt to pick a warm natural voice if available
    const voices = window.speechSynthesis.getVoices();
    const friendlyVoice = voices.find(v => 
      (v.name.includes('Natural') || v.name.includes('Google') || v.name.includes('Samantha') || v.name.includes('Karen') || v.name.includes('Daniel')) && v.lang.startsWith('en')
    );
    if (friendlyVoice) {
      utterance.voice = friendlyVoice;
    }

    utterance.onend = () => {
      setIsSpeaking(false);
      setTimeout(() => setActiveCaption(''), 3000);
      if (onEnd) onEnd();
    };

    utterance.onerror = () => {
      setIsSpeaking(false);
      setActiveCaption('');
    };

    window.speechSynthesis.speak(utterance);
  }, [settings.speechRate]);

  const stopSpeaking = useCallback(() => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setActiveCaption('');
  }, []);

  // Speech-To-Text / Voice Input
  const startVoiceInput = useCallback((onResult?: (text: string) => void) => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      // Friendly simulation if browser doesn't have webkitSpeechRecognition
      setIsListening(true);
      const simulatedResponses = [
        "I want to tell a story about my 1965 Mustang",
        "Let's play 1960s television trivia",
        "Tell me about when we visited Rome in spring",
        "Make a funny bedtime story for my grandson Uri about dinosaurs",
        "How do I make text bigger on my phone?"
      ];
      const randomPrompt = simulatedResponses[Math.floor(Math.random() * simulatedResponses.length)];
      
      let typed = '';
      let i = 0;
      const interval = setInterval(() => {
        if (i < randomPrompt.length) {
          typed += randomPrompt[i];
          setVoiceTranscript(typed);
          i++;
        } else {
          clearInterval(interval);
          setIsListening(false);
          if (onResult) onResult(typed);
        }
      }, 50);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onstart = () => {
        setIsListening(true);
        setVoiceTranscript('');
      };

      recognition.onresult = (event: any) => {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          transcript += event.results[i][0].transcript;
        }
        setVoiceTranscript(transcript);
        if (event.results[0].isFinal && onResult) {
          onResult(transcript);
        }
      };

      recognition.onerror = () => {
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } catch (e) {
      console.warn('Speech recognition error:', e);
      setIsListening(false);
    }
  }, []);

  const stopVoiceInput = useCallback(() => {
    setIsListening(false);
  }, []);

  const clearVoiceTranscript = useCallback(() => {
    setVoiceTranscript('');
  }, []);

  return (
    <AccessibilityContext.Provider
      value={{
        settings,
        setFontSize,
        toggleHighContrast,
        toggleWarmSepia,
        toggleTvMode,
        toggleReadAloud,
        toggleCaptions,
        toggleReduceMotion,
        setSpeechRate,
        speakText,
        stopSpeaking,
        isSpeaking,
        activeCaption,
        isListening,
        voiceTranscript,
        startVoiceInput,
        stopVoiceInput,
        clearVoiceTranscript,
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
};

export const useAccessibility = () => {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error('useAccessibility must be used within an AccessibilityProvider');
  }
  return context;
};
