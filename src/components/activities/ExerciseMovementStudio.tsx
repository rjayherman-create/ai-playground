import React, { useState, useEffect } from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';
import {
  Activity as ActivityIcon,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  Heart,
  Sparkles,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Music,
  Smile,
  ShieldCheck
} from 'lucide-react';

export interface ExerciseRoutine {
  id: string;
  title: string;
  subtitle: string;
  category: 'chair_yoga' | 'music_rhythm' | 'brain_gym' | 'joint_care' | 'breath';
  durationMinutes: number;
  icon: string;
  themeColor: string;
  description: string;
  safetyTip: string;
  moves: {
    name: string;
    durationSeconds: number;
    instruction: string;
    visualAction: string;
    voiceCue: string;
    musicTrack?: string;
  }[];
}

export const seniorExerciseRoutines: ExerciseRoutine[] = [
  {
    id: 'chair-yoga-sunshine',
    title: 'Morning Sunshine Chair Yoga',
    subtitle: 'Gentle seated stretches for shoulders, spine & energy',
    category: 'chair_yoga',
    durationMinutes: 6,
    icon: '🧘',
    themeColor: 'bg-amber-100 border-amber-400 text-amber-950',
    description: 'A soothing seated routine with deep breaths, gentle shoulder rolls, and seated sun reaches — safe for all mobility levels.',
    safetyTip: 'Listen to your body. Move gently and comfortably without straining.',
    moves: [
      {
        name: '1. Seated Mountain & Morning Breath',
        durationSeconds: 45,
        instruction: 'Sit tall with feet flat on the floor. Inhale deeply through your nose as your shoulders gently rise, then exhale slowly with a smile.',
        visualAction: '🪑 Deep Inhale & Exhale',
        voiceCue: 'Sit tall and proud. Take a slow, warm breath in... and let it gently out.'
      },
      {
        name: '2. Golden Sun Reaches',
        durationSeconds: 45,
        instruction: 'Gently float both hands up toward the morning sky like reaching for warm sunshine, then float them gently back down to your lap.',
        visualAction: '☀️ Arms Float Up & Down',
        voiceCue: 'Reach your hands gently up toward the warm sunshine... and float back down like a feather.'
      },
      {
        name: '3. Shoulder Rolls & Release',
        durationSeconds: 45,
        instruction: 'Roll your shoulders up toward your ears, back, and around in smooth, slow circles. Repeat 5 times forward and 5 times backward.',
        visualAction: '🔄 Smooth Shoulder Circles',
        voiceCue: 'Roll shoulders up, back, and down. Melt away any stiffness.'
      },
      {
        name: '4. Gentle Seated Side Stretch',
        durationSeconds: 45,
        instruction: 'Rest your right hand on your chair. Gently raise your left arm and lean slightly to the right for a comforting side stretch. Switch sides.',
        visualAction: '🌿 Gentle Side Reach',
        voiceCue: 'A gentle reach to the right... feel the warmth through your ribcage... now gently switch to the left.'
      },
      {
        name: '5. Calming Heart Gratitude Breath',
        durationSeconds: 45,
        instruction: 'Place one hand over your heart. Close your eyes if comfortable and take three slow, soothing breaths.',
        visualAction: '💖 Hand on Heart Breath',
        voiceCue: 'Place a hand over your heart. Thank yourself for taking care of your wonderful body today.'
      }
    ]
  },
  {
    id: 'motown-rhythm-tap',
    title: 'Motown & Big Band Rhythm Tap',
    subtitle: 'Move your hands & tap your feet to classic golden hits',
    category: 'music_rhythm',
    durationMinutes: 8,
    icon: '🎵',
    themeColor: 'bg-purple-100 border-purple-400 text-purple-950',
    description: 'Tap your toes, clap hands, and swing arms to legendary 1960s Motown and swing rhythms! Great for cardiovascular circulation and smiles.',
    safetyTip: 'You can tap just hands, just feet, or both!',
    moves: [
      {
        name: '1. Toe Taps & Finger Snaps',
        durationSeconds: 45,
        instruction: 'Tap your right toe to the rhythm, then your left toe, while gently snapping fingers or clapping to the beat.',
        visualAction: '👞 Alternate Toe Taps',
        voiceCue: 'Tap your right toe... now left toe! Feel that swinging beat.'
      },
      {
        name: '2. Steering Wheel Groove',
        durationSeconds: 45,
        instruction: 'Hold an imaginary 1957 Chevy steering wheel with both hands and gently steer left and right to the rhythm.',
        visualAction: '🚗 Classic Car Steer to Beat',
        voiceCue: 'Let’s take that vintage convertible for a spin! Steer left... steer right!'
      },
      {
        name: '3. Supreme Hand Roll & Stop Gesture',
        durationSeconds: 45,
        instruction: 'Roll your hands around each other, then hold one palm forward like The Supremes singing “Stop! In the Name of Love”!',
        visualAction: '✋ Hand Roll & Palm Stop',
        voiceCue: 'Roll those hands... and Stop! In the name of love!'
      },
      {
        name: '4. Heel & Toe Marching Drum',
        durationSeconds: 45,
        instruction: 'Lift your heels gently up and down, tapping like a drummer keeping time for the big brass band.',
        visualAction: '🥁 Seated Drummer Heel Taps',
        voiceCue: 'Tap those heels to the drumbeat! One, two, three, four!'
      }
    ]
  },
  {
    id: 'neuro-brain-gym',
    title: 'Brain & Body Coordination Games',
    subtitle: 'Cross-lateral neuro-exercises that sharpen memory & balance',
    category: 'brain_gym',
    durationMinutes: 7,
    icon: '🧠',
    themeColor: 'bg-emerald-100 border-emerald-400 text-emerald-950',
    description: 'Cross-lateral movements (touching opposite knees and shoulders) that stimulate the left and right brain hemispheres.',
    safetyTip: 'Take your time — it’s a fun game, not a race!',
    moves: [
      {
        name: '1. Cross-Body Knee Tap',
        durationSeconds: 45,
        instruction: 'Touch your right hand across to your left knee. Then touch your left hand to your right knee. Repeat smoothly.',
        visualAction: '✖️ Cross Hand to Opposite Knee',
        voiceCue: 'Right hand to left knee... now left hand to right knee. Crossing the midline wakes up your brain!'
      },
      {
        name: '2. Thumbs Up & Point Combo',
        durationSeconds: 45,
        instruction: 'Give a thumbs up with your right hand, and point with your left hand. On the count of three, switch hands!',
        visualAction: '👍 Thumb & Point Switch',
        voiceCue: 'Thumbs up on the right... point on the left... now switch! Laugh if you mix it up!'
      },
      {
        name: '3. Seated Cross-March',
        durationSeconds: 45,
        instruction: 'Gently lift your right foot while swinging your left arm forward. Then lift left foot with right arm.',
        visualAction: '🚶 Seated Opposite March',
        voiceCue: 'March smoothly in your chair. Right foot, left arm... left foot, right arm.'
      }
    ]
  },
  {
    id: 'joint-care-arthritis',
    title: 'Gentle Joint Care & Arthritis Ease',
    subtitle: 'Finger piano, wrist circles, and soothing ankle pumps',
    category: 'joint_care',
    durationMinutes: 6,
    icon: '🌸',
    themeColor: 'bg-rose-100 border-rose-400 text-rose-950',
    description: 'Gentle range-of-motion movements specifically designed to lubricate fingers, wrists, knees, and ankles comfortably.',
    safetyTip: 'Never force any motion. Gentle fluid movements work best.',
    moves: [
      {
        name: '1. Playing the Piano Fingers',
        durationSeconds: 45,
        instruction: 'Pretend you are playing Beethoven on a grand piano, gently wiggling each finger individually to increase circulation.',
        visualAction: '🎹 Piano Finger Ripples',
        voiceCue: 'Wiggle those fingers like playing a gentle melody on the piano keys.'
      },
      {
        name: '2. Gentle Wrist Wave',
        durationSeconds: 45,
        instruction: 'Rotate both wrists slowly in circles like waving goodbye to friends on a summer boardwalk.',
        visualAction: '🌊 Gentle Wrist Circles',
        voiceCue: 'Slow, smooth circles with your wrists. Feel the warm circulation.'
      },
      {
        name: '3. Ankle Gas Pedal Pumps',
        durationSeconds: 45,
        instruction: 'Lift toes up, then press balls of feet down like gently pressing a car accelerator, boosting leg circulation.',
        visualAction: '🦶 Ankle Pumps Up & Down',
        voiceCue: 'Point toes up... press gently down. Excellent for blood flow and leg comfort.'
      }
    ]
  }
];

export const ExerciseMovementStudio: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { speakText, stopSpeaking } = useAccessibility();
  const [selectedRoutine, setSelectedRoutine] = useState<ExerciseRoutine>(seniorExerciseRoutines[0]);
  const [activeMoveIndex, setActiveMoveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [secondsRemaining, setSecondsRemaining] = useState(45);
  const [completedRoutine, setCompletedRoutine] = useState(false);

  const currentMove = selectedRoutine.moves[activeMoveIndex];

  // Timer countdown
  useEffect(() => {
    let timer: any;
    if (isPlaying && secondsRemaining > 0) {
      timer = setInterval(() => {
        setSecondsRemaining((prev) => prev - 1);
      }, 1000);
    } else if (isPlaying && secondsRemaining === 0) {
      if (activeMoveIndex < selectedRoutine.moves.length - 1) {
        setActiveMoveIndex((prev) => prev + 1);
        setSecondsRemaining(selectedRoutine.moves[activeMoveIndex + 1].durationSeconds);
        speakText(selectedRoutine.moves[activeMoveIndex + 1].voiceCue);
      } else {
        setIsPlaying(false);
        setCompletedRoutine(true);
        speakText('Wonderful job! You completed your movement session today. Your body and mind thank you!');
      }
    }
    return () => clearInterval(timer);
  }, [isPlaying, secondsRemaining, activeMoveIndex, selectedRoutine]);

  const handleStartMove = () => {
    setIsPlaying(true);
    setCompletedRoutine(false);
    speakText(currentMove.voiceCue);
  };

  const handlePauseMove = () => {
    setIsPlaying(false);
    stopSpeaking();
  };

  const handleResetMove = () => {
    setIsPlaying(false);
    setActiveMoveIndex(0);
    setSecondsRemaining(selectedRoutine.moves[0].durationSeconds);
    setCompletedRoutine(false);
  };

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 space-y-8 select-none">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="btn-senior bg-stone-200 text-stone-800 hover:bg-stone-300 font-bold"
          >
            <ArrowLeft className="w-5 h-5" /> Back
          </button>
          <div>
            <h1 className="text-2xl sm:text-4xl font-black text-navy-950">
              Gentle Chair Movement & Exercise Studio
            </h1>
            <p className="text-stone-600 text-xs sm:text-sm">
              Safe seated yoga, Motown rhythm taps, arthritis ease, and brain coordination games.
            </p>
          </div>
        </div>
      </div>

      {/* Routine Selector Carousel */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {seniorExerciseRoutines.map((routine) => {
          const isSelected = selectedRoutine.id === routine.id;
          return (
            <div
              key={routine.id}
              onClick={() => {
                setSelectedRoutine(routine);
                setActiveMoveIndex(0);
                setSecondsRemaining(routine.moves[0].durationSeconds);
                setIsPlaying(false);
                setCompletedRoutine(false);
              }}
              className={`p-5 rounded-3xl border-3 cursor-pointer transition-all flex flex-col justify-between gap-3 shadow-sm hover:scale-105 ${
                isSelected
                  ? 'border-amber-500 bg-white ring-4 ring-amber-200 shadow-md'
                  : 'border-stone-200 bg-white hover:border-amber-300'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-4xl">{routine.icon}</span>
                  <span className="text-[10px] font-extrabold uppercase text-amber-800 bg-amber-100 px-2.5 py-0.5 rounded-full">
                    ~{routine.durationMinutes} Min
                  </span>
                </div>
                <h3 className="font-extrabold text-navy-950 text-base">
                  {routine.title}
                </h3>
                <p className="text-xs text-stone-600 line-clamp-2">
                  {routine.subtitle}
                </p>
              </div>

              <div className="text-xs font-bold text-emerald-800 flex items-center gap-1 pt-1">
                <span>{isSelected ? '● Selected Routine' : 'Select Routine →'}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Active Routine Player Stage (Large Display Ready) */}
      <div className="card-senior border-4 border-amber-400 bg-gradient-to-br from-amber-50 to-stone-50 p-6 sm:p-12 space-y-8 shadow-warm-xl">
        {completedRoutine ? (
          <div className="text-center py-12 space-y-6 animate-in zoom-in-95">
            <span className="text-7xl block animate-bounce">🌟</span>
            <h2 className="text-3xl sm:text-5xl font-black text-navy-950">
              Wonderful Job! Session Completed!
            </h2>
            <p className="text-lg sm:text-xl text-stone-700 max-w-xl mx-auto font-serif italic">
              You gave your body, breath, and brain a gentle burst of healthy circulation and joy.
            </p>
            <div className="flex justify-center gap-4 pt-4">
              <button
                onClick={handleResetMove}
                className="btn-senior-lg bg-emerald-700 text-white hover:bg-emerald-800 font-extrabold text-lg px-8 shadow-lg"
              >
                Do Another Routine
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Top Stage Info */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-amber-200 pb-4">
              <div className="flex items-center gap-3">
                <span className="text-4xl">{selectedRoutine.icon}</span>
                <div>
                  <span className="text-xs font-black uppercase tracking-widest text-amber-800">
                    {selectedRoutine.title} • Move {activeMoveIndex + 1} of {selectedRoutine.moves.length}
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-extrabold text-navy-950">
                    {currentMove.name}
                  </h2>
                </div>
              </div>

              {/* Big Countdown Timer */}
              <div className="text-center bg-navy-950 text-amber-300 px-6 py-3 rounded-2xl border-2 border-amber-400 shadow-md">
                <span className="text-xs uppercase font-extrabold block text-stone-300">Seconds</span>
                <span className="text-4xl sm:text-5xl font-black font-sans">
                  {secondsRemaining}s
                </span>
              </div>
            </div>

            {/* Visual Action & Animation Stage */}
            <div className="bg-white p-8 sm:p-12 rounded-3xl border-2 border-amber-300 shadow-md text-center space-y-6">
              <div className="text-6xl sm:text-7xl font-bold p-6 bg-amber-50 rounded-3xl inline-block border border-amber-200 shadow-inner">
                {currentMove.visualAction}
              </div>

              <div className="space-y-3 max-w-3xl mx-auto">
                <p className="text-xl sm:text-2xl font-serif text-navy-950 leading-relaxed font-bold">
                  “{currentMove.instruction}”
                </p>
                <div className="bg-emerald-50 text-emerald-950 px-4 py-2 rounded-xl text-sm font-semibold inline-flex items-center gap-2 border border-emerald-300">
                  <ShieldCheck className="w-4 h-4 text-emerald-700" /> {selectedRoutine.safetyTip}
                </div>
              </div>
            </div>

            {/* Player Controls Bar */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              {!isPlaying ? (
                <button
                  onClick={handleStartMove}
                  className="btn-senior-lg bg-emerald-700 text-white hover:bg-emerald-800 text-xl font-black px-12 shadow-xl ring-4 ring-emerald-200"
                >
                  <Play className="w-7 h-7 fill-white" /> START MOVEMENT
                </button>
              ) : (
                <button
                  onClick={handlePauseMove}
                  className="btn-senior-lg bg-amber-500 text-stone-950 hover:bg-amber-400 text-xl font-black px-12 shadow-xl"
                >
                  <Pause className="w-7 h-7 fill-stone-950" /> PAUSE
                </button>
              )}

              <button
                onClick={() => speakText(currentMove.voiceCue)}
                className="btn-senior bg-white text-navy-950 border border-stone-300 hover:bg-amber-100 text-sm font-bold"
              >
                <Volume2 className="w-4 h-4 text-emerald-700" /> Repeat Voice Cue
              </button>

              <button
                onClick={handleResetMove}
                className="btn-senior bg-stone-200 text-stone-800 hover:bg-stone-300 text-sm font-bold"
              >
                <RotateCcw className="w-4 h-4" /> Restart Routine
              </button>

              {activeMoveIndex < selectedRoutine.moves.length - 1 && (
                <button
                  onClick={() => {
                    setActiveMoveIndex((prev) => prev + 1);
                    setSecondsRemaining(selectedRoutine.moves[activeMoveIndex + 1].durationSeconds);
                    speakText(selectedRoutine.moves[activeMoveIndex + 1].voiceCue);
                  }}
                  className="btn-senior bg-navy-950 text-white hover:bg-navy-900 text-sm font-bold"
                >
                  Skip to Next Move <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
