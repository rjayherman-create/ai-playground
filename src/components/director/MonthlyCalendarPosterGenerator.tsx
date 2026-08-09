import React, { useState } from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';
import {
  Calendar,
  Printer,
  Sparkles,
  ArrowLeft,
  CheckCircle2,
  Clock,
  MapPin,
  Building,
  Award,
  RefreshCw
} from 'lucide-react';

interface DaySchedule {
  dayOfWeek: string;
  themeTitle: string;
  morning: { time: string; activity: string; location: string; icon: string };
  afternoon: { time: string; activity: string; location: string; icon: string };
  evening: { time: string; activity: string; location: string; icon: string };
}

export const weeklyThemeSchedule: DaySchedule[] = [
  {
    dayOfWeek: 'Monday',
    themeTitle: 'Motown & Rhythm Monday',
    morning: { time: '10:00 AM', activity: 'Motown Rhythm Tap & Chair Yoga', location: 'Living Room TV / Day Room', icon: '🧘' },
    afternoon: { time: '2:00 PM', activity: 'The Temptations & Supremes Sing-Along', location: 'Activity Lounge', icon: '🎵' },
    evening: { time: '4:30 PM', activity: 'Sundowning Calming & Hearth Fireplace', location: 'Quiet Garden Room', icon: '🪵' }
  },
  {
    dayOfWeek: 'Tuesday',
    themeTitle: 'Armchair Travel Tuesday',
    morning: { time: '10:00 AM', activity: 'The Daily Gazette & Boca Weather Forecast', location: 'Dining Hall Screen', icon: '📰' },
    afternoon: { time: '2:00 PM', activity: 'Virtual Gelato Tour in Rome & Colosseum', location: 'Big Screen Theater', icon: '✈️' },
    evening: { time: '6:30 PM', activity: 'Scenic Nature Safaris & Glacial Lakes', location: 'Lounge TV', icon: '🌿' }
  },
  {
    dayOfWeek: 'Wednesday',
    themeTitle: 'Wellness & Brain Power Wednesday',
    morning: { time: '10:00 AM', activity: 'Neuro-Brain Gym & 30-Second Riddles', location: 'Community Center', icon: '🧠' },
    afternoon: { time: '2:00 PM', activity: 'Books & TV Discussion: To Kill a Mockingbird', location: 'Library Hearth', icon: '📚' },
    evening: { time: '4:30 PM', activity: 'Soft Ocean Surf & Lavender Aroma Calming', location: 'Sensory Lounge', icon: '🌊' }
  },
  {
    dayOfWeek: 'Thursday',
    themeTitle: 'Golden 1960s Trivia Thursday',
    morning: { time: '10:00 AM', activity: '1960s Classic TV Trivia & What’s My Line?', location: 'Main Day Room', icon: '📺' },
    afternoon: { time: '2:00 PM', activity: 'Large-Print Word Searches & Crosswords', location: 'Activity Tables', icon: '🔤' },
    evening: { time: '6:00 PM', activity: 'Remember When: First Cars & Prom Dances', location: 'Fireside Room', icon: '📻' }
  },
  {
    dayOfWeek: 'Friday',
    themeTitle: 'Silver Screen & Bingo Friday',
    morning: { time: '10:00 AM', activity: 'Morning Circle & Question of the Day Poll', location: 'Dining Hall Screen', icon: '🗳️' },
    afternoon: { time: '2:00 PM', activity: 'Golden Community Bingo Hall (Prizes!)', location: 'Main Ballroom', icon: '🎟️' },
    evening: { time: '6:30 PM', activity: 'Classic Matinee: Charade with Audrey Hepburn', location: 'Big Screen Theater', icon: '🎬' }
  },
  {
    dayOfWeek: 'Saturday',
    themeTitle: 'Family & Scrapbook Saturday',
    morning: { time: '10:30 AM', activity: 'Heirloom Living Frame Photo Stream', location: 'Family Lounge TV', icon: '🖼️' },
    afternoon: { time: '2:00 PM', activity: 'Digital Scrapbook Keepsake Studio', location: 'Craft Room', icon: '🎨' },
    evening: { time: '6:00 PM', activity: 'Golden Standards Karaoke & Sing-Along', location: 'Activity Lounge', icon: '🎤' }
  },
  {
    dayOfWeek: 'Sunday',
    themeTitle: 'Serenity & Faith Sunday',
    morning: { time: '10:00 AM', activity: 'Live Sunday Church & Gospel Streams (YouTube)', location: 'Chapel / Lounge', icon: '⛪' },
    afternoon: { time: '2:00 PM', activity: 'Classical Afternoon Tea & Nat King Cole', location: 'Dining Terrace', icon: '☕' },
    evening: { time: '6:30 PM', activity: 'PBS Masterpiece & Nature Documentaries', location: 'Big Screen Theater', icon: '🏛️' }
  }
];

export const MonthlyCalendarPosterGenerator: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { speakText } = useAccessibility();
  const [facilityName, setFacilityName] = useState('Sunrise Senior Living — West Hempstead');
  const [monthName, setMonthName] = useState('October 2026');

  const handlePrintPoster = () => {
    speakText(`Printing the ${monthName} Large-Print Community Activity Calendar for ${facilityName}!`);
    window.print();
  };

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 space-y-8 select-none">
      {/* Non-printable Screen Controls */}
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
                Activity Director Tool
              </span>
              <span className="text-xs font-bold text-stone-500">
                1-Click 11x17 & 8.5x11 printable PDF wall posters
              </span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-navy-950 mt-1">
              Monthly Activity Calendar & Poster Generator
            </h1>
          </div>
        </div>

        {/* Master Print Button */}
        <div className="flex items-center gap-3">
          <button
            onClick={handlePrintPoster}
            className="btn-senior-lg bg-emerald-700 hover:bg-emerald-800 text-white font-black text-base px-8 shadow-warm-lg flex items-center gap-2"
          >
            <Printer className="w-5 h-5" />
            <span>Print Community Wall Poster (PDF)</span>
          </button>
        </div>
      </div>

      {/* Configuration Inputs (Non-printable) */}
      <div className="print:hidden card-senior border-2 border-amber-300 bg-amber-50/60 p-4 sm:p-6 flex flex-wrap gap-4 items-center justify-between">
        <div className="flex-1 min-w-[240px] space-y-1">
          <label className="text-xs font-bold uppercase text-stone-600">Community / Facility Name:</label>
          <input
            type="text"
            value={facilityName}
            onChange={(e) => setFacilityName(e.target.value)}
            className="w-full p-2.5 rounded-xl border border-stone-300 font-bold text-sm text-navy-950"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-bold uppercase text-stone-600">Month & Year:</label>
          <input
            type="text"
            value={monthName}
            onChange={(e) => setMonthName(e.target.value)}
            className="p-2.5 rounded-xl border border-stone-300 font-bold text-sm text-navy-950"
          />
        </div>
      </div>

      {/* Printable Poster Container (High-Contrast, Clean Typography for Walls & Elevators) */}
      <div className="bg-white border-4 border-black p-6 sm:p-12 rounded-3xl shadow-2xl space-y-6 print:border-0 print:p-0 print:shadow-none text-black">
        {/* Poster Header */}
        <div className="border-b-4 border-black pb-4 text-center space-y-2">
          <span className="text-xs font-black uppercase tracking-widest text-stone-700">
            {facilityName.toUpperCase()} • RESIDENT LIFE & ENGAGEMENT
          </span>
          <h2 className="text-3xl sm:text-5xl font-black font-serif text-black uppercase">
            {monthName} Activity Calendar
          </h2>
          <p className="text-sm font-serif italic text-stone-700">
            “Discover. Create. Remember. Play.” • All residents, families, and friends are warmly invited!
          </p>
        </div>

        {/* 7-Day Weekly Recurring Master Grid */}
        <div className="grid grid-cols-1 md:grid-cols-7 gap-3">
          {weeklyThemeSchedule.map((day, dIdx) => (
            <div
              key={dIdx}
              className="border-2 border-black rounded-2xl p-3 sm:p-4 flex flex-col justify-between gap-3 bg-stone-50 print:bg-white"
            >
              {/* Day Header */}
              <div className="border-b-2 border-black pb-1.5 text-center">
                <span className="text-sm sm:text-base font-black font-serif block text-navy-950 uppercase">
                  {day.dayOfWeek}
                </span>
                <span className="text-[10px] font-bold text-stone-600 block uppercase truncate">
                  {day.themeTitle.split(' ')[0]}
                </span>
              </div>

              {/* Day Events: Morning, Afternoon, Evening */}
              <div className="space-y-3 text-xs font-sans">
                {/* Morning */}
                <div className="space-y-0.5">
                  <div className="flex items-center gap-1 font-bold text-emerald-800">
                    <Clock className="w-3 h-3 text-emerald-700" />
                    <span>{day.morning.time}</span>
                  </div>
                  <div className="font-extrabold text-navy-950 leading-tight">
                    {day.morning.icon} {day.morning.activity}
                  </div>
                  <div className="text-[10px] text-stone-500">{day.morning.location}</div>
                </div>

                {/* Afternoon */}
                <div className="space-y-0.5 pt-1.5 border-t border-stone-200">
                  <div className="flex items-center gap-1 font-bold text-amber-800">
                    <Clock className="w-3 h-3 text-amber-700" />
                    <span>{day.afternoon.time}</span>
                  </div>
                  <div className="font-extrabold text-navy-950 leading-tight">
                    {day.afternoon.icon} {day.afternoon.activity}
                  </div>
                  <div className="text-[10px] text-stone-500">{day.afternoon.location}</div>
                </div>

                {/* Evening */}
                <div className="space-y-0.5 pt-1.5 border-t border-stone-200">
                  <div className="flex items-center gap-1 font-bold text-purple-800">
                    <Clock className="w-3 h-3 text-purple-700" />
                    <span>{day.evening.time}</span>
                  </div>
                  <div className="font-extrabold text-navy-950 leading-tight">
                    {day.evening.icon} {day.evening.activity}
                  </div>
                  <div className="text-[10px] text-stone-500">{day.evening.location}</div>
                </div>
              </div>

              <div className="text-[9px] font-bold text-center text-stone-500 pt-1 border-t border-stone-300">
                All Levels Welcome
              </div>
            </div>
          ))}
        </div>

        {/* Poster Footer Note */}
        <div className="border-t-2 border-black pt-3 text-center text-xs font-mono flex flex-wrap items-center justify-between gap-2 text-stone-600">
          <span>Powered by AI Playground Senior Activity System</span>
          <span>Room TV & Audio Assisted • Large Print Edition</span>
        </div>
      </div>
    </div>
  );
};
