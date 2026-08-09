import React, { useState } from 'react';
import { ScheduledActivity } from '../../types';
import { storage } from '../../services/storage';
import { seasonalCalendarEvents, HolidayProgram } from '../../data/seasonalCalendar';
import {
  Calendar as CalendarIcon,
  Plus,
  Copy,
  Printer,
  Sparkles,
  Trash2,
  BookmarkCheck,
  CheckCircle2,
  Clock
} from 'lucide-react';

interface CalendarPlannerProps {
  onStartActivitySlug?: (slug: string) => void;
}

export const CalendarPlanner: React.FC<CalendarPlannerProps> = ({ onStartActivitySlug }) => {
  const [calendarEvents, setCalendarEvents] = useState<ScheduledActivity[]>(() => storage.getCalendar());
  const [isCopied, setIsCopied] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newActivity, setNewActivity] = useState<{
    dayOfWeek: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';
    timeSlot: string;
    title: string;
    category: any;
    durationMinutes: number;
    notes: string;
  }>({
    dayOfWeek: 'Monday',
    timeSlot: '2:00 PM',
    title: '1960s Television & Music Trivia',
    category: 'trivia',
    durationMinutes: 30,
    notes: 'Residents love the nostalgia and singing along!'
  });

  const daysOfWeek: ('Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday')[] = [
    'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'
  ];

  const handleAddEvent = () => {
    const created = storage.addCalendarEvent({
      ...newActivity,
      isRecurring: true
    });
    setCalendarEvents([...calendarEvents, created]);
    setShowAddModal(false);
  };

  const handleDeleteEvent = (id: string) => {
    storage.deleteCalendarEvent(id);
    setCalendarEvents(calendarEvents.filter((e) => e.id !== id));
  };

  const handleCopyLastWeek = () => {
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 3000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8">
      {/* Action Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-4 no-print">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-950 flex items-center gap-3">
            <CalendarIcon className="w-7 h-7 text-amber-600" />
            Community Program Planner & Calendar
          </h2>
          <p className="text-stone-600 text-sm">
            Schedule recurring programs, discover weekly themes, and print the monthly activity flyer.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setShowAddModal(true)}
            className="btn-senior bg-emerald-700 text-white hover:bg-emerald-800 text-sm"
          >
            <Plus className="w-4 h-4" /> Add Activity
          </button>

          <button
            onClick={handleCopyLastWeek}
            className="btn-senior bg-amber-100 text-stone-900 border border-amber-400 hover:bg-amber-200 text-sm"
          >
            <Copy className="w-4 h-4 text-amber-800" />
            {isCopied ? 'Copied Last Week!' : 'Copy Last Week'}
          </button>

          <button
            onClick={handlePrint}
            className="btn-senior bg-stone-100 text-stone-800 border border-stone-300 hover:bg-stone-200 text-sm print-keep"
          >
            <Printer className="w-4 h-4" /> Print Calendar
          </button>
        </div>
      </div>

      {/* Weekly Schedule Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {daysOfWeek.map((day) => {
          const eventsForDay = calendarEvents.filter((e) => e.dayOfWeek === day);
          return (
            <div
              key={day}
              className="bg-white rounded-3xl p-5 border-2 border-stone-200 shadow-sm flex flex-col justify-between space-y-4 hover:border-amber-400 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between border-b pb-2 mb-3">
                  <h3 className="font-extrabold text-lg text-navy-950">{day}</h3>
                  <span className="text-xs font-bold text-amber-800 bg-amber-100 px-2.5 py-0.5 rounded-full">
                    {eventsForDay.length} Scheduled
                  </span>
                </div>

                {eventsForDay.length === 0 ? (
                  <div className="text-center py-6 text-stone-400 text-xs italic">
                    No activity scheduled yet
                  </div>
                ) : (
                  <div className="space-y-3">
                    {eventsForDay.map((item) => (
                      <div
                        key={item.id}
                        className="bg-amber-50/70 p-3.5 rounded-2xl border border-amber-200 space-y-1.5 group relative"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-extrabold text-amber-800 flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" /> {item.timeSlot} ({item.durationMinutes}m)
                          </span>
                          <button
                            onClick={() => handleDeleteEvent(item.id)}
                            className="text-stone-400 hover:text-red-600 no-print opacity-0 group-hover:opacity-100 transition-opacity"
                            title="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <h4 className="font-bold text-navy-950 text-sm">
                          {item.title}
                        </h4>
                        {item.notes && (
                          <p className="text-xs text-stone-600 italic">
                            {item.notes}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <button
                onClick={() => {
                  setNewActivity({ ...newActivity, dayOfWeek: day });
                  setShowAddModal(true);
                }}
                className="w-full py-2 rounded-xl text-xs font-bold text-stone-600 hover:bg-stone-100 border border-dashed border-stone-300 flex items-center justify-center gap-1.5 transition-colors no-print"
              >
                <Plus className="w-3.5 h-3.5" /> Schedule for {day}
              </button>
            </div>
          );
        })}
      </div>

      {/* Seasonal & Holiday Programs Shelf */}
      <div className="card-senior border-2 border-amber-300 bg-amber-50/50 p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-navy-950 flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-amber-600" />
              Seasonal & Holiday Programming Recommendations
            </h3>
            <p className="text-xs sm:text-sm text-stone-600">
              Never run out of ideas! Automatically planned holiday & seasonal group sessions.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {seasonalCalendarEvents.slice(0, 6).map((holiday) => (
            <div
              key={holiday.id}
              className="bg-white p-4 rounded-2xl border-2 border-stone-200 shadow-sm space-y-2 hover:border-amber-500 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-3xl">{holiday.highlightIcon}</span>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full">
                    {holiday.month}
                  </span>
                </div>
                <h4 className="font-extrabold text-navy-950 text-base mt-2">
                  {holiday.name}
                </h4>
                <p className="text-xs text-stone-600 mt-1 line-clamp-2">
                  {holiday.description}
                </p>
              </div>

              <button
                onClick={() => {
                  storage.addCalendarEvent({
                    dayOfWeek: 'Friday',
                    timeSlot: '2:00 PM',
                    title: holiday.activityTitle,
                    category: 'trivia',
                    durationMinutes: holiday.recommendedDuration,
                    isRecurring: false,
                    notes: holiday.description
                  });
                  setCalendarEvents(storage.getCalendar());
                }}
                className="btn-senior bg-navy-950 text-white hover:bg-navy-900 text-xs w-full py-2 mt-2"
              >
                + Add to Community Calendar
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Add Activity Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white text-navy-950 w-full max-w-lg rounded-3xl border-4 border-amber-400 p-6 sm:p-8 space-y-4 shadow-2xl">
            <h3 className="text-2xl font-black">
              Schedule New Activity
            </h3>

            <div className="space-y-3 text-sm font-bold">
              <div>
                <label className="text-xs uppercase text-stone-600 block mb-1">Day of Week</label>
                <select
                  value={newActivity.dayOfWeek}
                  onChange={(e) => setNewActivity({ ...newActivity, dayOfWeek: e.target.value as any })}
                  className="w-full p-3 rounded-xl border border-stone-300 font-sans"
                >
                  {daysOfWeek.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs uppercase text-stone-600 block mb-1">Time Slot</label>
                <input
                  type="text"
                  value={newActivity.timeSlot}
                  onChange={(e) => setNewActivity({ ...newActivity, timeSlot: e.target.value })}
                  className="w-full p-3 rounded-xl border border-stone-300 font-sans"
                />
              </div>

              <div>
                <label className="text-xs uppercase text-stone-600 block mb-1">Activity Title</label>
                <input
                  type="text"
                  value={newActivity.title}
                  onChange={(e) => setNewActivity({ ...newActivity, title: e.target.value })}
                  className="w-full p-3 rounded-xl border border-stone-300 font-sans"
                />
              </div>

              <div>
                <label className="text-xs uppercase text-stone-600 block mb-1">Director Notes</label>
                <input
                  type="text"
                  value={newActivity.notes}
                  onChange={(e) => setNewActivity({ ...newActivity, notes: e.target.value })}
                  placeholder="e.g., Projected on large screen in Activity Room"
                  className="w-full p-3 rounded-xl border border-stone-300 font-sans"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t">
              <button
                onClick={() => setShowAddModal(false)}
                className="btn-senior bg-stone-200 text-stone-800"
              >
                Cancel
              </button>
              <button
                onClick={handleAddEvent}
                className="btn-senior bg-emerald-700 text-white font-extrabold"
              >
                Save to Calendar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
