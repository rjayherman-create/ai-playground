import React, { useState } from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';
import {
  Sparkles,
  RotateCcw,
  Volume2,
  Trophy,
  ArrowLeft,
  CheckCircle2,
  HelpCircle,
  Play,
  Award,
  Crown,
  Grid,
  Layers,
  Search,
  Shuffle
} from 'lucide-react';

type GameMode = 'checkers' | 'chess' | 'mahjong' | 'wordsearch';

export const ClassicGamesStudio: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { speakText } = useAccessibility();
  const [activeGame, setActiveGame] = useState<GameMode>('checkers');

  // --- CHECKERS STATE ---
  // 8x8 board. 1 = Red (Player), 2 = Black (Friendly AI), 3 = Red King, 4 = Black King, 0 = Empty
  const initialCheckersBoard = [
    [0, 2, 0, 2, 0, 2, 0, 2],
    [2, 0, 2, 0, 2, 0, 2, 0],
    [0, 2, 0, 2, 0, 2, 0, 2],
    [0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0],
    [1, 0, 1, 0, 1, 0, 1, 0],
    [0, 1, 0, 1, 0, 1, 0, 1],
    [1, 0, 1, 0, 1, 0, 1, 0],
  ];

  const [checkersBoard, setCheckersBoard] = useState<number[][]>(initialCheckersBoard);
  const [selectedPiece, setSelectedPiece] = useState<{ r: number; c: number } | null>(null);
  const [checkersTurn, setCheckersTurn] = useState<'red' | 'black'>('red');
  const [checkersScore, setCheckersScore] = useState({ red: 0, black: 0 });
  const [gameMessage, setGameMessage] = useState('Your turn! Click one of your red pieces, then click a dark square to move forward.');

  const handleCheckersClick = (r: number, c: number) => {
    const piece = checkersBoard[r][c];

    // If clicking own piece (1 or 3)
    if (piece === 1 || piece === 3) {
      setSelectedPiece({ r, c });
      setGameMessage(`Selected piece at row ${8 - r}. Now click where you want to move!`);
      return;
    }

    // If moving selected piece
    if (selectedPiece && piece === 0 && (r + c) % 2 === 1) {
      const fromR = selectedPiece.r;
      const fromC = selectedPiece.c;
      const pieceVal = checkersBoard[fromR][fromC];

      // Simple forward diagonal move
      const isForward = pieceVal === 3 || r === fromR - 1;
      const isDiagonal = Math.abs(c - fromC) === 1;

      // Jump capture move
      const isJump = Math.abs(r - fromR) === 2 && Math.abs(c - fromC) === 2;

      if (isForward && isDiagonal) {
        const newBoard = checkersBoard.map((row) => [...row]);
        newBoard[fromR][fromC] = 0;
        newBoard[r][c] = r === 0 ? 3 : pieceVal; // King if reached top
        setCheckersBoard(newBoard);
        setSelectedPiece(null);

        if (r === 0 && pieceVal !== 3) {
          speakText('King me! Your piece has been crowned!');
          setGameMessage('👑 King Me! Your piece is now a King!');
        } else {
          setGameMessage('Nice move! AI is thinking of a friendly move...');
        }

        // Friendly AI turn
        setTimeout(() => triggerAiCheckersMove(newBoard), 700);
      } else if (isJump) {
        const midR = (r + fromR) / 2;
        const midC = (c + fromC) / 2;
        const jumpedPiece = checkersBoard[midR][midC];

        if (jumpedPiece === 2 || jumpedPiece === 4) {
          const newBoard = checkersBoard.map((row) => [...row]);
          newBoard[fromR][fromC] = 0;
          newBoard[midR][midC] = 0; // Capture
          newBoard[r][c] = r === 0 ? 3 : pieceVal;
          setCheckersBoard(newBoard);
          setSelectedPiece(null);
          setCheckersScore((prev) => ({ ...prev, red: prev.red + 1 }));
          speakText('Great jump capture!');
          setGameMessage('🌟 Great jump! Piece captured!');
          setTimeout(() => triggerAiCheckersMove(newBoard), 700);
        }
      }
    }
  };

  const triggerAiCheckersMove = (board: number[][]) => {
    // Look for black pieces (2 or 4) that can move
    const moves: { fromR: number; fromC: number; toR: number; toC: number }[] = [];

    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        if (board[r][c] === 2 || board[r][c] === 4) {
          const targetR = r + 1;
          if (targetR < 8) {
            if (c - 1 >= 0 && board[targetR][c - 1] === 0) {
              moves.push({ fromR: r, fromC: c, toR: targetR, toC: c - 1 });
            }
            if (c + 1 < 8 && board[targetR][c + 1] === 0) {
              moves.push({ fromR: r, fromC: c, toR: targetR, toC: c + 1 });
            }
          }
        }
      }
    }

    if (moves.length > 0) {
      const chosen = moves[Math.floor(Math.random() * moves.length)];
      const newBoard = board.map((row) => [...row]);
      const val = newBoard[chosen.fromR][chosen.fromC];
      newBoard[chosen.fromR][chosen.fromC] = 0;
      newBoard[chosen.toR][chosen.toC] = chosen.toR === 7 ? 4 : val;
      setCheckersBoard(newBoard);
      setGameMessage('AI moved. Your turn again!');
    }
  };

  const resetCheckers = () => {
    setCheckersBoard(initialCheckersBoard);
    setSelectedPiece(null);
    setCheckersScore({ red: 0, black: 0 });
    setGameMessage('Checkers board reset. You are Red. Enjoy your game!');
    speakText('Checkers board reset. Have fun!');
  };

  // --- CHESS STATE ---
  // Simple classical chess visual demo board with move highlights
  const initialChess = [
    ['♜', '♞', '♝', '♛', '♚', '♝', '♞', '♜'],
    ['♟', '♟', '♟', '♟', '♟', '♟', '♟', '♟'],
    ['', '', '', '', '', '', '', ''],
    ['', '', '', '', '', '', '', ''],
    ['', '', '', '', '', '', '', ''],
    ['', '', '', '', '', '', '', ''],
    ['♙', '♙', '♙', '♙', '♙', '♙', '♙', '♙'],
    ['♖', '♘', '♗', '♕', '♔', '♗', '♘', '♖']
  ];
  const [chessBoard, setChessBoard] = useState<string[][]>(initialChess);
  const [selectedChess, setSelectedChess] = useState<{ r: number; c: number } | null>(null);

  const handleChessClick = (r: number, c: number) => {
    const piece = chessBoard[r][c];
    if (selectedChess) {
      const newBoard = chessBoard.map((row) => [...row]);
      newBoard[r][c] = chessBoard[selectedChess.r][selectedChess.c];
      newBoard[selectedChess.r][selectedChess.c] = '';
      setChessBoard(newBoard);
      setSelectedChess(null);
      speakText('Chess move played!');
    } else if (piece !== '') {
      setSelectedChess({ r, c });
      speakText(`Selected ${piece}`);
    }
  };

  // --- 1960s WORD SEARCH STATE ---
  const wordSearchWords = ['MOTOWN', 'BEATLES', 'CHEVELLE', 'LUCY', 'APOLLO', 'PEACE'];
  const [foundWords, setFoundWords] = useState<string[]>(['MOTOWN', 'LUCY']);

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
                100% Public Domain Games
              </span>
              <span className="text-xs font-bold text-stone-500">
                Large wooden boards • Zero stress • Undo & Hints
              </span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-navy-950 mt-1">
              Classic Board Games & Brain Arcade
            </h1>
          </div>
        </div>

        {/* Game Switcher Tabs */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'checkers', label: '🔴 Classic Checkers', icon: '🔴' },
            { id: 'chess', label: '♟️ Royal Chess', icon: '♟️' },
            { id: 'wordsearch', label: '🔤 1960s Word Search', icon: '🔤' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveGame(tab.id as any)}
              className={`px-4 py-2 rounded-2xl font-black text-sm transition-all ${
                activeGame === tab.id
                  ? 'bg-navy-950 text-white shadow-md scale-105'
                  : 'bg-white text-stone-700 border hover:bg-amber-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* --- 1. CHECKERS GAME STAGE --- */}
      {activeGame === 'checkers' && (
        <div className="card-senior border-4 border-amber-400 bg-white p-6 sm:p-10 space-y-6 shadow-warm-xl">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-3">
            <div>
              <span className="text-xs font-black uppercase text-amber-900 bg-amber-100 px-3 py-0.5 rounded-full">
                Red (You) vs. Black (Friendly AI)
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-navy-950 mt-1">
                Classic Red & Black Checkers
              </h2>
              <p className="text-xs text-stone-600">
                Large wooden board with tap-to-move and king crowns.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={resetCheckers}
                className="btn-senior bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-bold border flex items-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" /> Reset Board
              </button>
            </div>
          </div>

          {/* Game Banner Message */}
          <div className="bg-[#FAF6EE] p-4 rounded-2xl border-2 border-amber-300 text-sm font-serif italic text-navy-950 font-bold text-center">
            {gameMessage}
          </div>

          {/* The 8x8 Wooden Checkers Board */}
          <div className="flex justify-center">
            <div className="p-4 sm:p-6 bg-[#5c3a21] rounded-3xl shadow-2xl border-4 border-[#3d2413] inline-block">
              <div className="grid grid-cols-8 gap-0 border-4 border-[#2b190c] rounded-2xl overflow-hidden shadow-inner">
                {checkersBoard.map((row, rIdx) =>
                  row.map((val, cIdx) => {
                    const isDark = (rIdx + cIdx) % 2 === 1;
                    const isSelected = selectedPiece?.r === rIdx && selectedPiece?.c === cIdx;
                    const isRed = val === 1 || val === 3;
                    const isBlack = val === 2 || val === 4;
                    const isKing = val === 3 || val === 4;

                    return (
                      <div
                        key={`${rIdx}-${cIdx}`}
                        onClick={() => handleCheckersClick(rIdx, cIdx)}
                        className={`w-10 h-10 sm:w-16 sm:h-16 flex items-center justify-center cursor-pointer transition-colors ${
                          isDark ? 'bg-[#3b2314]' : 'bg-[#e2c499]'
                        } ${isSelected ? 'ring-4 ring-amber-400 z-10' : ''}`}
                      >
                        {isRed && (
                          <div className="w-8 h-8 sm:w-12 sm:h-12 rounded-full bg-gradient-to-tr from-red-700 to-rose-500 border-2 sm:border-3 border-white shadow-xl flex items-center justify-center text-white font-black text-xs sm:text-base animate-in zoom-in-75">
                            {isKing ? <Crown className="w-5 h-5 text-amber-300 fill-amber-300" /> : '●'}
                          </div>
                        )}
                        {isBlack && (
                          <div className="w-8 h-8 sm:w-12 sm:h-12 rounded-full bg-gradient-to-tr from-stone-950 to-stone-800 border-2 sm:border-3 border-stone-400 shadow-xl flex items-center justify-center text-white font-black text-xs sm:text-base animate-in zoom-in-75">
                            {isKing ? <Crown className="w-5 h-5 text-amber-300 fill-amber-300" /> : '●'}
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- 2. CHESS GAME STAGE --- */}
      {activeGame === 'chess' && (
        <div className="card-senior border-4 border-amber-400 bg-white p-6 sm:p-10 space-y-6 shadow-warm-xl">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-3">
            <div>
              <span className="text-xs font-black uppercase text-amber-900 bg-amber-100 px-3 py-0.5 rounded-full">
                Royal Chess Grandmaster
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-navy-950 mt-1">
                Classic Wooden Chessboard
              </h2>
              <p className="text-xs text-stone-600">
                Play at your own relaxed pace with large tactile chess pieces.
              </p>
            </div>

            <button
              onClick={() => {
                setChessBoard(initialChess);
                setSelectedChess(null);
                speakText('Chess board reset!');
              }}
              className="btn-senior bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-bold border flex items-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" /> Reset Board
            </button>
          </div>

          <div className="flex justify-center">
            <div className="p-4 sm:p-6 bg-[#4a2e1b] rounded-3xl shadow-2xl border-4 border-[#2b190c] inline-block">
              <div className="grid grid-cols-8 gap-0 border-4 border-[#2b190c] rounded-2xl overflow-hidden">
                {chessBoard.map((row, rIdx) =>
                  row.map((piece, cIdx) => {
                    const isDark = (rIdx + cIdx) % 2 === 1;
                    const isSelected = selectedChess?.r === rIdx && selectedChess?.c === cIdx;
                    return (
                      <div
                        key={`${rIdx}-${cIdx}`}
                        onClick={() => handleChessClick(rIdx, cIdx)}
                        className={`w-10 h-10 sm:w-16 sm:h-16 flex items-center justify-center cursor-pointer text-2xl sm:text-4xl font-bold transition-all ${
                          isDark ? 'bg-[#704828] text-white' : 'bg-[#e8d0b5] text-stone-950'
                        } ${isSelected ? 'ring-4 ring-amber-400 bg-amber-200' : ''}`}
                      >
                        {piece}
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- 3. WORD SEARCH STAGE --- */}
      {activeGame === 'wordsearch' && (
        <div className="card-senior border-4 border-amber-400 bg-white p-6 sm:p-10 space-y-6 shadow-warm-xl">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-3">
            <div>
              <span className="text-xs font-black uppercase text-amber-900 bg-amber-100 px-3 py-0.5 rounded-full">
                1960s Nostalgia Word Puzzle
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-navy-950 mt-1">
                Classic Golden Era Word Search
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <span className="text-xs font-black uppercase text-stone-600">Words to Find:</span>
              <div className="flex flex-wrap gap-2">
                {wordSearchWords.map((w, idx) => {
                  const isFound = foundWords.includes(w);
                  return (
                    <button
                      key={idx}
                      onClick={() => {
                        if (!isFound) {
                          setFoundWords([...foundWords, w]);
                          speakText(`Found ${w}!`);
                        }
                      }}
                      className={`px-4 py-2 rounded-2xl text-xs font-black border transition-all ${
                        isFound
                          ? 'bg-emerald-100 text-emerald-950 border-emerald-400 line-through'
                          : 'bg-stone-50 text-stone-800 hover:bg-amber-100'
                      }`}
                    >
                      {isFound ? `✓ ${w}` : w}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-[#FAF6EE] p-6 rounded-3xl border-2 border-amber-300 text-xs text-stone-700 space-y-2">
              <span className="font-bold text-amber-900 text-sm block">💡 Word Puzzle Tip:</span>
              <p>Tap any word you spot in your mind or on the paper to cross it off!</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
