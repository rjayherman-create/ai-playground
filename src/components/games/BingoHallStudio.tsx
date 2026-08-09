import React, { useState, useEffect } from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';
import {
  Sparkles,
  Volume2,
  RotateCcw,
  Play,
  Pause,
  Printer,
  Trophy,
  Award,
  ArrowLeft,
  CheckCircle2,
  Flame,
  Shuffle
} from 'lucide-react';

interface BingoCardCell {
  col: 'B' | 'I' | 'N' | 'G' | 'O';
  number: number | 'FREE';
  daubed: boolean;
}

export const BingoHallStudio: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { speakText, stopSpeaking } = useAccessibility();

  // 75 Bingo Balls
  const allBalls = Array.from({ length: 75 }, (_, i) => {
    const num = i + 1;
    let col: 'B' | 'I' | 'N' | 'G' | 'O' = 'B';
    if (num <= 15) col = 'B';
    else if (num <= 30) col = 'I';
    else if (num <= 45) col = 'N';
    else if (num <= 60) col = 'G';
    else col = 'O';
    return { num, col, code: `${col}-${num}` };
  });

  const [calledBalls, setCalledBalls] = useState<string[]>([]);
  const [currentBall, setCurrentBall] = useState<{ num: number; col: string; code: string } | null>(null);
  const [isAutoCalling, setIsAutoCalling] = useState(false);
  const [autoSpeedSeconds, setAutoSpeedSeconds] = useState(6);
  const [hasWonBingo, setHasWonBingo] = useState(false);
  const [winMessage, setWinMessage] = useState<string | null>(null);

  // Generate a random 5x5 card
  const generateNewCard = (): BingoCardCell[][] => {
    const getRandomNumbers = (min: number, max: number, count: number) => {
      const nums: number[] = [];
      while (nums.length < count) {
        const r = Math.floor(Math.random() * (max - min + 1)) + min;
        if (!nums.includes(r)) nums.push(r);
      }
      return nums.sort((a, b) => a - b);
    };

    const bNums = getRandomNumbers(1, 15, 5);
    const iNums = getRandomNumbers(16, 30, 5);
    const nNums = getRandomNumbers(31, 45, 4); // 4 because center is FREE
    const gNums = getRandomNumbers(46, 60, 5);
    const oNums = getRandomNumbers(61, 75, 5);

    const grid: BingoCardCell[][] = [];
    for (let r = 0; r < 5; r++) {
      const row: BingoCardCell[] = [];
      // Col B
      row.push({ col: 'B', number: bNums[r], daubed: false });
      // Col I
      row.push({ col: 'I', number: iNums[r], daubed: false });
      // Col N
      if (r === 2) {
        row.push({ col: 'N', number: 'FREE', daubed: true });
      } else {
        const nIdx = r > 2 ? r - 1 : r;
        row.push({ col: 'N', number: nNums[nIdx], daubed: false });
      }
      // Col G
      row.push({ col: 'G', number: gNums[r], daubed: false });
      // Col O
      row.push({ col: 'O', number: oNums[r], daubed: false });

      grid.push(row);
    }
    return grid;
  };

  const [card, setCard] = useState<BingoCardCell[][]>(generateNewCard());

  // Call next ball function
  const callNextBall = () => {
    const uncalled = allBalls.filter((b) => !calledBalls.includes(b.code));
    if (uncalled.length === 0) {
      speakText('All 75 balls have been called!');
      setIsAutoCalling(false);
      return;
    }
    const next = uncalled[Math.floor(Math.random() * uncalled.length)];
    const updated = [...calledBalls, next.code];
    setCalledBalls(updated);
    setCurrentBall(next);

    // Friendly vocal call
    const speechCall = `${next.col}, ${next.num}! ${next.col}, number ${next.num}!`;
    speakText(speechCall);
  };

  // Auto caller interval
  useEffect(() => {
    let interval: any;
    if (isAutoCalling) {
      interval = setInterval(() => {
        callNextBall();
      }, autoSpeedSeconds * 1000);
    }
    return () => clearInterval(interval);
  }, [isAutoCalling, calledBalls, autoSpeedSeconds]);

  // Daub a square
  const handleCellClick = (r: number, c: number) => {
    const cell = card[r][c];
    if (cell.number === 'FREE') return;

    const newCard = card.map((row, rIdx) =>
      row.map((item, cIdx) => {
        if (rIdx === r && cIdx === c) {
          return { ...item, daubed: !item.daubed };
        }
        return item;
      })
    );
    setCard(newCard);

    // Speak daubed number
    if (!cell.daubed) {
      speakText(`Marked ${cell.col} ${cell.number}`);
    }
  };

  // Check for Bingo Win
  const checkBingoWin = () => {
    // Check Rows
    for (let r = 0; r < 5; r++) {
      if (card[r].every((c) => c.daubed)) {
        triggerWin(`Horizontal Line Across Row ${r + 1}`);
        return;
      }
    }
    // Check Cols
    for (let c = 0; c < 5; c++) {
      if (card.every((row) => row[c].daubed)) {
        const letters = ['B', 'I', 'N', 'G', 'O'];
        triggerWin(`Vertical Column Down ${letters[c]}`);
        return;
      }
    }
    // Diagonal 1
    if (card[0][0].daubed && card[1][1].daubed && card[2][2].daubed && card[3][3].daubed && card[4][4].daubed) {
      triggerWin('Diagonal from Top-Left to Bottom-Right');
      return;
    }
    // Diagonal 2
    if (card[0][4].daubed && card[1][3].daubed && card[2][2].daubed && card[3][1].daubed && card[4][0].daubed) {
      triggerWin('Diagonal from Top-Right to Bottom-Left');
      return;
    }
    // 4 Corners
    if (card[0][0].daubed && card[0][4].daubed && card[4][0].daubed && card[4][4].daubed) {
      triggerWin('Four Golden Corners');
      return;
    }

    speakText('Keep looking! You are so close to a Bingo!');
    alert('Keep going! You need 5 in a row, 4 corners, or a diagonal to shout BINGO!');
  };

  const triggerWin = (pattern: string) => {
    setHasWonBingo(true);
    setWinMessage(`BINGO! Winning ${pattern}!`);
    speakText(`BINGO! Congratulations! You won with a ${pattern}! Give yourself a huge round of applause!`);
  };

  const handleResetGame = () => {
    setIsAutoCalling(false);
    setCalledBalls([]);
    setCurrentBall(null);
    setHasWonBingo(false);
    setWinMessage(null);
    setCard(generateNewCard());
    speakText('Fresh Bingo card and board ready. Good luck everyone!');
  };

  const handlePrintCards = () => {
    speakText('Opening printable Bingo card for your community game!');
    window.print();
  };

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 space-y-8 select-none">
      {/* Header */}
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
              <span className="text-xs uppercase font-extrabold text-amber-800 bg-amber-100 px-3 py-0.5 rounded-full border border-amber-300">
                Community Bingo Hall
              </span>
              <span className="text-xs font-bold text-stone-500">
                Voice caller • Red ink dauber • Big screen flasboard
              </span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-navy-950 mt-1">
              Golden Community Bingo Hall
            </h1>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handlePrintCards}
            className="btn-senior bg-white hover:bg-stone-100 text-stone-800 text-xs font-bold border border-stone-300 flex items-center gap-1.5 shadow-sm"
          >
            <Printer className="w-4 h-4 text-stone-600" />
            <span>Print Cards (PDF)</span>
          </button>

          <button
            onClick={handleResetGame}
            className="btn-senior bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-bold border flex items-center gap-1.5"
          >
            <RotateCcw className="w-4 h-4" /> Reset Game
          </button>
        </div>
      </div>

      {/* Bingo Win Celebration Modal */}
      {hasWonBingo && (
        <div className="card-senior border-4 border-amber-400 bg-gradient-to-r from-amber-500/20 via-yellow-100 to-rose-500/20 p-8 text-center space-y-4 shadow-2xl animate-in zoom-in-95 rounded-3xl">
          <span className="text-7xl block animate-bounce">🏆</span>
          <h2 className="text-4xl sm:text-6xl font-black text-rose-800 font-serif">
            🎉 BINGO! WINNER! 🎉
          </h2>
          <p className="text-xl sm:text-2xl font-black text-navy-950 font-serif">
            {winMessage}
          </p>
          <div className="pt-2">
            <button
              onClick={handleResetGame}
              className="btn-senior-lg bg-emerald-700 hover:bg-emerald-800 text-white font-black text-xl px-10 shadow-xl"
            >
              Play Another Fun Round!
            </button>
          </div>
        </div>
      )}

      {/* Top Caller Stage & Latest Called Number Display */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left: Huge Called Ball Display */}
        <div className="lg:col-span-4 card-senior border-4 border-amber-400 bg-gradient-to-b from-amber-500 to-amber-600 text-stone-950 p-6 sm:p-8 rounded-3xl shadow-xl text-center space-y-3">
          <span className="text-xs font-black uppercase tracking-widest text-amber-950">
            Latest Called Ball
          </span>

          {currentBall ? (
            <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-white text-stone-950 flex flex-col items-center justify-center font-black shadow-2xl mx-auto border-4 border-amber-200 animate-in zoom-in-75">
              <span className="text-2xl sm:text-3xl font-extrabold text-amber-800">
                {currentBall.col}
              </span>
              <span className="text-5xl sm:text-7xl leading-none">
                {currentBall.num}
              </span>
            </div>
          ) : (
            <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-white/40 text-stone-800 flex flex-col items-center justify-center font-black mx-auto border-4 border-dashed border-amber-900/30">
              <span className="text-sm font-bold">Ready!</span>
              <span className="text-xs">Click Call Ball</span>
            </div>
          )}

          <div className="text-xs font-black uppercase text-amber-950">
            {calledBalls.length} of 75 Balls Called
          </div>
        </div>

        {/* Right: Caller Controls & Speed */}
        <div className="lg:col-span-8 card-senior border-4 border-amber-300 bg-white p-6 sm:p-8 rounded-3xl shadow-md space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-3">
            <div>
              <h3 className="text-xl font-black text-navy-950">
                Voice Bingo Caller Controls
              </h3>
              <p className="text-xs text-stone-500">
                Click Call Ball or turn on Automatic Voice Calling for group rooms.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={callNextBall}
                className="btn-senior-lg bg-emerald-700 hover:bg-emerald-800 text-white font-black text-base px-8 shadow-md"
              >
                <Sparkles className="w-5 h-5 text-amber-300" />
                <span>Call Next Ball</span>
              </button>

              <button
                onClick={() => setIsAutoCalling(!isAutoCalling)}
                className={`btn-senior font-bold text-xs flex items-center gap-1.5 ${
                  isAutoCalling
                    ? 'bg-rose-700 text-white animate-pulse'
                    : 'bg-stone-100 hover:bg-stone-200 text-stone-800 border'
                }`}
              >
                {isAutoCalling ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span>{isAutoCalling ? 'Pause Auto Call' : 'Auto Call (5s)'}</span>
              </button>
            </div>
          </div>

          {/* Quick Flasboard of last 8 balls */}
          <div className="space-y-1.5">
            <span className="text-[11px] font-extrabold text-stone-500 uppercase">
              Recent Called Numbers:
            </span>
            <div className="flex flex-wrap gap-2">
              {calledBalls.slice(-8).reverse().map((bCode, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1.5 rounded-xl text-xs font-black bg-stone-900 text-amber-300 shadow-sm border border-stone-700"
                >
                  {bCode}
                </span>
              ))}
              {calledBalls.length === 0 && (
                <span className="text-xs text-stone-400 italic">No balls called yet.</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Senior Interactive Bingo Card & SHOUT BINGO Button */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left 5x5 Bingo Card */}
        <div className="lg:col-span-8 card-senior border-4 border-navy-950 bg-white p-6 sm:p-8 rounded-3xl shadow-2xl space-y-4">
          <div className="flex items-center justify-between border-b pb-3">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🎟️</span>
              <h3 className="text-xl font-black text-navy-950">
                Your Interactive Bingo Card
              </h3>
            </div>
            <span className="text-xs font-bold text-stone-500">
              Tap any number to stamp it with red dauber ink
            </span>
          </div>

          {/* 5-Column Grid */}
          <div className="border-4 border-navy-950 rounded-2xl overflow-hidden shadow-md">
            {/* Header Letters */}
            <div className="grid grid-cols-5 bg-navy-950 text-white text-center py-3 text-2xl sm:text-4xl font-black font-serif tracking-widest">
              <div className="text-blue-400">B</div>
              <div className="text-rose-400">I</div>
              <div className="text-emerald-400">N</div>
              <div className="text-amber-400">G</div>
              <div className="text-purple-400">O</div>
            </div>

            {/* 5x5 Cells */}
            <div className="divide-y-2 divide-navy-950">
              {card.map((row, rIdx) => (
                <div key={rIdx} className="grid grid-cols-5 divide-x-2 divide-navy-950 bg-amber-50/40">
                  {row.map((cell, cIdx) => {
                    const isFree = cell.number === 'FREE';
                    return (
                      <button
                        key={cIdx}
                        onClick={() => handleCellClick(rIdx, cIdx)}
                        className={`h-16 sm:h-24 flex items-center justify-center text-xl sm:text-3xl font-black font-serif transition-all relative group hover:bg-amber-100 ${
                          cell.daubed ? 'bg-amber-100/80' : 'bg-white'
                        }`}
                      >
                        {/* Number Text */}
                        <span className={isFree ? 'text-xs sm:text-base font-black text-amber-900' : 'text-navy-950'}>
                          {isFree ? '🌟 FREE' : cell.number}
                        </span>

                        {/* Red Dauber Ink Stamp */}
                        {cell.daubed && (
                          <div className="absolute inset-2 sm:inset-3 rounded-full bg-rose-600/40 border-2 sm:border-3 border-rose-600 shadow-md flex items-center justify-center animate-in zoom-in-50">
                            <span className="text-rose-900 text-xs sm:text-base font-black">
                              ✓
                            </span>
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Big SHOUT BINGO Button & Rules */}
        <div className="lg:col-span-4 space-y-4">
          <button
            onClick={checkBingoWin}
            className="w-full py-8 sm:py-10 rounded-3xl bg-gradient-to-tr from-rose-700 via-rose-600 to-amber-500 text-white font-black text-2xl sm:text-4xl shadow-2xl hover:scale-105 transition-transform flex flex-col items-center justify-center gap-2 border-4 border-white ring-4 ring-rose-300"
          >
            <Trophy className="w-12 h-12 text-amber-200 animate-bounce" />
            <span>🎉 SHOUT BINGO!</span>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-100">
              Click to verify your winning card
            </span>
          </button>

          <div className="bg-[#FAF6EE] p-5 rounded-3xl border-2 border-amber-300 space-y-2 text-xs text-stone-700 shadow-inner">
            <span className="font-bold text-amber-900 text-sm block">
              🏆 Winning Patterns:
            </span>
            <ul className="space-y-1 list-disc list-inside font-semibold">
              <li>Horizontal Line (Any of 5 rows)</li>
              <li>Vertical Column (B, I, N, G, or O)</li>
              <li>Diagonal Line (Corner to Corner)</li>
              <li>Four Golden Corners</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
