import React, { useState } from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';
import {
  Printer,
  Sparkles,
  ArrowLeft,
  CheckCircle2,
  FileText,
  Search,
  Grid,
  Palette,
  HelpCircle,
  Download,
  BookOpen,
  Volume2
} from 'lucide-react';

export interface PrintableActivity {
  id: string;
  title: string;
  category: 'wordsearch' | 'crossword' | 'coloring' | 'trivia' | 'bundle';
  categoryLabel: string;
  description: string;
  theme: string;
  content: {
    instructions: string;
    grid?: string[][];
    wordList?: string[];
    clues?: { across: string[]; down: string[] };
    questions?: { q: string; a: string; options?: string[] }[];
    coloringDescription?: string;
  };
}

export const printableCatalog: PrintableActivity[] = [
  {
    id: 'p-1',
    title: '1950s & 1960s Nostalgia Word Search',
    category: 'wordsearch',
    categoryLabel: 'Large-Print Word Search',
    description: 'Find 10 beloved nostalgic terms from the Golden 50s and 60s in an easy-to-read 12x12 grid.',
    theme: '1950s Golden Era',
    content: {
      instructions: 'Circle the nostalgic words hidden horizontally, vertically, or diagonally.',
      wordList: ['JUKEBOX', 'CHEVY', 'MOTOWN', 'SOCKHOP', 'DRIVEIN', 'SODA', 'LUCY', 'ELVIS', 'BEATLES', 'APOLLO'],
      grid: [
        ['J', 'U', 'K', 'E', 'B', 'O', 'X', 'C', 'A', 'R', 'S', 'T'],
        ['C', 'H', 'E', 'V', 'Y', 'R', 'O', 'C', 'K', 'A', 'P', 'O'],
        ['M', 'O', 'T', 'O', 'W', 'N', 'D', 'I', 'N', 'E', 'R', 'S'],
        ['S', 'O', 'C', 'K', 'H', 'O', 'P', 'R', 'A', 'D', 'I', 'O'],
        ['D', 'R', 'I', 'V', 'E', 'I', 'N', 'M', 'O', 'V', 'I', 'E'],
        ['S', 'O', 'D', 'A', 'F', 'O', 'U', 'N', 'T', 'A', 'I', 'N'],
        ['L', 'U', 'C', 'Y', 'B', 'A', 'L', 'L', 'S', 'H', 'O', 'W'],
        ['E', 'L', 'V', 'I', 'S', 'P', 'R', 'E', 'S', 'L', 'E', 'Y'],
        ['B', 'E', 'A', 'T', 'L', 'E', 'S', 'B', 'A', 'N', 'D', 'S'],
        ['A', 'P', 'O', 'L', 'L', 'O', 'M', 'O', 'O', 'N', 'S', 'P'],
        ['V', 'I', 'N', 'Y', 'L', 'S', 'U', 'M', 'M', 'E', 'R', 'S'],
        ['S', 'U', 'N', 'S', 'H', 'I', 'N', 'E', 'J', 'A', 'Z', 'Z']
      ]
    }
  },
  {
    id: 'p-2',
    title: 'Flower Garden & Songbirds Word Search',
    category: 'wordsearch',
    categoryLabel: 'Large-Print Word Search',
    description: 'Gentle nature puzzle with sweet-smelling garden flowers and backyard songbirds.',
    theme: 'Spring & Garden',
    content: {
      instructions: 'Find all 8 gentle garden flowers and singing birds.',
      wordList: ['ROSE', 'TULIP', 'CARDINAL', 'BLUEBIRD', 'DAISY', 'ORCHID', 'ROBIN', 'LILAC'],
      grid: [
        ['R', 'O', 'S', 'E', 'G', 'A', 'R', 'D', 'E', 'N'],
        ['T', 'U', 'L', 'I', 'P', 'S', 'P', 'R', 'I', 'N'],
        ['C', 'A', 'R', 'D', 'I', 'N', 'A', 'L', 'F', 'L'],
        ['B', 'L', 'U', 'E', 'B', 'I', 'R', 'D', 'L', 'O'],
        ['D', 'A', 'I', 'S', 'Y', 'P', 'E', 'T', 'A', 'W'],
        ['O', 'R', 'C', 'H', 'I', 'D', 'B', 'U', 'D', 'E'],
        ['R', 'O', 'B', 'I', 'N', 'N', 'E', 'S', 'T', 'R'],
        ['L', 'I', 'L', 'A', 'C', 'S', 'C', 'E', 'N', 'T']
      ]
    }
  },
  {
    id: 'p-3',
    title: 'Golden Hollywood & Classics Crossword',
    category: 'crossword',
    categoryLabel: 'Large-Print Crossword',
    description: 'A 5x5 senior-friendly crossword with easy-to-read clues about Cary Grant, Audrey Hepburn, and classic TV.',
    theme: 'Classic Movies & TV',
    content: {
      instructions: 'Fill in the large squares using the clues below.',
      clues: {
        across: [
          '1. Audrey who starred in Roman Holiday & Breakfast at Tiffany’s (HEPBURN)',
          '2. Classic Elvis Presley song: “___ Dog” (HOUND)',
          '3. What you watch every evening in the living room (TV)'
        ],
        down: [
          '1. Frank Sinatra’s famous nickname: “Old Blue ___” (EYES)',
          '2. The Beverly Hillbillies patriarch: “___ Clampett” (JED)'
        ]
      }
    }
  },
  {
    id: 'p-4',
    title: 'The Great 1960s Music & History Quiz Sheet',
    category: 'trivia',
    categoryLabel: 'Trivia & Quiz Sheet',
    description: '10 fun multiple-choice trivia questions with large checkboxes and answer key on the bottom.',
    theme: '1960s Trivia',
    content: {
      instructions: 'Mark your answers. Perfect for morning coffee circle discussions!',
      questions: [
        {
          q: '1. What group sang “My Girl” in 1965?',
          options: ['A) The Temptations', 'B) The Beach Boys', 'C) The Four Tops'],
          a: 'A) The Temptations'
        },
        {
          q: '2. In 1969, Neil Armstrong became the first man to walk on the...',
          options: ['A) Mars', 'B) The Moon', 'C) Mount Everest'],
          a: 'B) The Moon'
        },
        {
          q: '3. What was the name of Fred Flintstone’s best friend and neighbor?',
          options: ['A) Barney Rubble', 'B) Ralph Kramden', 'C) George Jetson'],
          a: 'A) Barney Rubble'
        },
        {
          q: '4. Which legendary baseball star wore #7 for the New York Yankees?',
          options: ['A) Mickey Mantle', 'B) Joe DiMaggio', 'C) Babe Ruth'],
          a: 'A) Mickey Mantle'
        }
      ]
    }
  },
  {
    id: 'p-5',
    title: 'Therapeutic Art: 1957 Turquoise Convertible by the Boardwalk',
    category: 'coloring',
    categoryLabel: 'Therapeutic Coloring Sheet',
    description: 'Clean, bold black and white outline of a 1957 Chevrolet Bel Air parked near palm trees and ocean waves.',
    theme: 'Nostalgic Coloring',
    content: {
      instructions: 'Use colored pencils, watercolors, or markers to bring this classic summer scene to life.',
      coloringDescription: 'Bold, high-contrast outlines of a 1957 convertible with chrome fins, sandy beach, palm trees, and ocean seagulls.'
    }
  },
  {
    id: 'p-6',
    title: 'Complete 4-Page Morning Circle Activity Bundle',
    category: 'bundle',
    categoryLabel: 'Complete 4-Page Packet',
    description: '1-Click Master Packet: Today’s Morning Gazette + 1950s Word Search + Hollywood Crossword + Coloring Page.',
    theme: 'Daily Community Bundle',
    content: {
      instructions: 'Print all 4 pages for your community morning circle or bedside packet.'
    }
  }
];

export const PrintablePressStudio: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { speakText } = useAccessibility();
  const [selectedItem, setSelectedItem] = useState<PrintableActivity>(printableCatalog[0]);
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const filteredItems = printableCatalog.filter((item) => {
    if (activeFilter === 'all') return true;
    return item.category === activeFilter;
  });

  const handlePrint = () => {
    speakText(`Printing ${selectedItem.title} in large-print format!`);
    window.print();
  };

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 space-y-8 select-none">
      {/* Non-printable UI Header */}
      <div className="print:hidden flex flex-wrap items-center justify-between gap-4 border-b-2 border-amber-300 pb-3">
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
                Large-Print Activity Press
              </span>
              <span className="text-xs font-bold text-stone-500">
                Ink-efficient black & white printable PDF sheets
              </span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-navy-950 mt-1">
              Printable Word Searches, Crosswords & Puzzles
            </h1>
          </div>
        </div>

        {/* Master Print Button */}
        <div className="flex items-center gap-3">
          <button
            onClick={handlePrint}
            className="btn-senior-lg bg-emerald-700 hover:bg-emerald-800 text-white font-black text-base sm:text-lg px-8 shadow-warm-lg flex items-center gap-2"
          >
            <Printer className="w-5 h-5" />
            <span>Print This Activity Sheet (PDF)</span>
          </button>
        </div>
      </div>

      {/* Filter Tabs (Non-printable) */}
      <div className="print:hidden flex flex-wrap gap-2">
        {[
          { id: 'all', label: '📑 All Printables' },
          { id: 'wordsearch', label: '🔤 Word Searches' },
          { id: 'crossword', label: '✏️ Crossword Puzzles' },
          { id: 'trivia', label: '🧠 Trivia & Quizzes' },
          { id: 'coloring', label: '🎨 Therapeutic Coloring' },
          { id: 'bundle', label: '📦 Complete 4-Page Packet' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveFilter(tab.id)}
            className={`px-4 py-2 rounded-2xl font-black text-xs sm:text-sm transition-all ${
              activeFilter === tab.id
                ? 'bg-navy-950 text-white shadow-md'
                : 'bg-white text-stone-700 border hover:bg-amber-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Printable Sheet Viewer Container (Prints in pure clean black & white) */}
      <div className="bg-white border-4 border-stone-800 p-8 sm:p-14 rounded-3xl shadow-2xl space-y-8 print:border-0 print:p-0 print:shadow-none text-black">
        {/* Printable Sheet Header */}
        <div className="border-b-4 border-black pb-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs font-black uppercase tracking-widest text-stone-600 block">
              AI PLAYGROUND • SENIOR ACTIVITY PRESS • {selectedItem.categoryLabel.toUpperCase()}
            </span>
            <h2 className="text-3xl sm:text-4xl font-black font-serif text-black mt-1">
              {selectedItem.title}
            </h2>
            <p className="text-sm font-serif italic text-stone-700 mt-1">
              {selectedItem.content.instructions}
            </p>
          </div>

          <div className="border-2 border-black p-3 rounded-xl text-center text-xs font-bold font-mono">
            <div>Name: ____________________</div>
            <div className="mt-1">Date: ____________________</div>
          </div>
        </div>

        {/* --- 1. WORD SEARCH RENDERER --- */}
        {selectedItem.category === 'wordsearch' && selectedItem.content.grid && (
          <div className="space-y-8">
            <div className="flex justify-center">
              <div className="border-4 border-black inline-block p-4 sm:p-6 bg-white">
                <div className="grid gap-1 sm:gap-2">
                  {selectedItem.content.grid.map((row, rIdx) => (
                    <div key={rIdx} className="flex gap-2 sm:gap-4 justify-center">
                      {row.map((letter, cIdx) => (
                        <div
                          key={cIdx}
                          className="w-7 h-7 sm:w-10 sm:h-10 border border-stone-300 flex items-center justify-center font-mono font-black text-lg sm:text-2xl"
                        >
                          {letter}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Word List Box */}
            <div className="border-2 border-black p-6 rounded-2xl space-y-3 bg-stone-50 print:bg-white">
              <span className="text-sm font-black uppercase tracking-wider block border-b pb-1">
                WORDS TO FIND (Check off as you discover them):
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono font-bold text-sm sm:text-base">
                {selectedItem.content.wordList?.map((w, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-black inline-block" />
                    <span>{w}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* --- 2. CROSSWORD RENDERER --- */}
        {selectedItem.category === 'crossword' && selectedItem.content.clues && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Clues Box */}
              <div className="border-2 border-black p-6 rounded-2xl space-y-4">
                <div>
                  <h4 className="font-black text-base uppercase border-b-2 border-black pb-1">
                    ACROSS CLUES:
                  </h4>
                  <ul className="mt-2 space-y-2 text-sm sm:text-base font-serif">
                    {selectedItem.content.clues.across.map((c, idx) => (
                      <li key={idx} className="leading-snug">{c}</li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2">
                  <h4 className="font-black text-base uppercase border-b-2 border-black pb-1">
                    DOWN CLUES:
                  </h4>
                  <ul className="mt-2 space-y-2 text-sm sm:text-base font-serif">
                    {selectedItem.content.clues.down.map((c, idx) => (
                      <li key={idx} className="leading-snug">{c}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Crossword 5x5 Sample Grid Outline */}
              <div className="border-4 border-black p-6 flex flex-col items-center justify-center gap-2 bg-stone-50 print:bg-white">
                <span className="text-xs font-bold text-stone-600 uppercase">Crossword Puzzle Grid</span>
                <div className="grid grid-cols-5 gap-1 border-4 border-black p-2 bg-black">
                  {Array.from({ length: 25 }).map((_, i) => (
                    <div
                      key={i}
                      className="w-10 h-10 sm:w-12 sm:h-12 bg-white flex items-center justify-center font-bold text-xs relative"
                    >
                      <span className="absolute top-0.5 left-0.5 text-[9px] text-stone-600">{i + 1}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* --- 3. TRIVIA QUIZ RENDERER --- */}
        {selectedItem.category === 'trivia' && selectedItem.content.questions && (
          <div className="space-y-6">
            <div className="space-y-4 font-serif text-base sm:text-lg">
              {selectedItem.content.questions.map((item, idx) => (
                <div key={idx} className="border-b border-stone-300 pb-4 space-y-2">
                  <p className="font-black text-black">{item.q}</p>
                  {item.options && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm font-sans">
                      {item.options.map((opt, oIdx) => (
                        <div key={oIdx} className="flex items-center gap-2">
                          <span className="w-4 h-4 border-2 border-black rounded-full inline-block" />
                          <span>{opt}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Answer Key Upside Down Footer */}
            <div className="border-t-2 border-dashed border-black pt-4 text-center text-xs text-stone-600 font-mono">
              <span className="font-bold block uppercase">Answer Key (For Activity Director):</span>
              <p>1: A (Temptations) • 2: B (The Moon) • 3: A (Barney Rubble) • 4: A (Mickey Mantle)</p>
            </div>
          </div>
        )}

        {/* --- 4. COLORING SHEET RENDERER --- */}
        {selectedItem.category === 'coloring' && (
          <div className="space-y-6 text-center">
            <div className="border-4 border-black rounded-3xl h-96 flex flex-col items-center justify-center p-8 bg-stone-50 print:bg-white relative overflow-hidden">
              <span className="text-8xl block animate-pulse">🚗 🏖️ 🌴</span>
              <h3 className="text-2xl font-black font-serif mt-4">
                1957 Convertible on Ocean Boardwalk
              </h3>
              <p className="text-sm font-serif italic text-stone-600 max-w-md mt-1">
                Bold, clean high-contrast line art designed for colored pencils and markers.
              </p>
              <div className="mt-4 border-2 border-dashed border-black px-4 py-2 rounded-xl text-xs font-bold font-mono">
                [High-Resolution Vector Line Art Rendering for Print]
              </div>
            </div>
          </div>
        )}

        {/* --- 5. BUNDLE RENDERER --- */}
        {selectedItem.category === 'bundle' && (
          <div className="space-y-4">
            <div className="bg-stone-50 p-6 rounded-2xl border-2 border-black space-y-3 font-serif">
              <h3 className="text-xl font-black">Morning Circle 4-Page Packet Index:</h3>
              <ul className="list-decimal list-inside space-y-1.5 text-base">
                <li><strong>Page 1:</strong> The Daily Gazette — Top News & Boca Raton Weather</li>
                <li><strong>Page 2:</strong> 1950s & 60s Golden Era Word Search</li>
                <li><strong>Page 3:</strong> Golden Hollywood & Classics Crossword</li>
                <li><strong>Page 4:</strong> 1957 Convertible Therapeutic Coloring Sheet</li>
              </ul>
            </div>
            <p className="text-xs text-stone-600 text-center font-mono">
              Click “Print This Activity Sheet (PDF)” to generate the complete 4-page collated packet!
            </p>
          </div>
        )}
      </div>

      {/* Activity Selector Carousel (Non-printable) */}
      <div className="print:hidden space-y-4">
        <h3 className="text-xl font-black text-navy-950">
          Pick Another Printable Sheet to View & Print:
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredItems.map((item) => {
            const isSelected = selectedItem.id === item.id;
            return (
              <div
                key={item.id}
                onClick={() => setSelectedItem(item)}
                className={`card-senior p-5 border-3 cursor-pointer transition-all flex flex-col justify-between gap-3 shadow-sm hover:scale-105 ${
                  isSelected
                    ? 'border-emerald-600 bg-white ring-4 ring-emerald-200 shadow-md'
                    : 'border-stone-200 bg-white hover:border-amber-400'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black uppercase text-emerald-900 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                      {item.categoryLabel}
                    </span>
                    <span className="text-xs font-bold text-stone-500">
                      {item.theme}
                    </span>
                  </div>

                  <h4 className="font-extrabold text-navy-950 text-base leading-snug">
                    {item.title}
                  </h4>
                  <p className="text-xs text-stone-600 line-clamp-2">
                    {item.description}
                  </p>
                </div>

                <div className="text-xs font-bold text-emerald-800 pt-2 border-t flex items-center justify-between">
                  <span>{isSelected ? '● Viewing Sheet' : 'Load Sheet →'}</span>
                  <Printer className="w-3.5 h-3.5" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
