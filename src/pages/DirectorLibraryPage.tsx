import React, { useState } from 'react';
import { activitiesData } from '../data/activities';
import { ActivityCategory, ActivityDifficulty } from '../types';
import { Search, Filter, Clock, Users, Sparkles, Play, ArrowLeft } from 'lucide-react';

interface DirectorLibraryPageProps {
  onSelectActivitySlug: (slug: string) => void;
  onBackToDashboard: () => void;
}

export const DirectorLibraryPage: React.FC<DirectorLibraryPageProps> = ({
  onSelectActivitySlug,
  onBackToDashboard
}) => {
  const [selectedDuration, setSelectedDuration] = useState<number | 'all'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [selectedAudience, setSelectedAudience] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const durations = [10, 20, 30, 45, 60];
  const categories = [
    { label: 'ALL CATEGORIES', value: 'all' },
    { label: 'TRIVIA', value: 'trivia' },
    { label: 'MEMORY', value: 'memories' },
    { label: 'CREATIVE', value: 'create' },
    { label: 'CONVERSATION', value: 'memories' },
    { label: 'TRAVEL', value: 'explore' },
    { label: 'MUSIC', value: 'trivia' },
    { label: 'MOVIES', value: 'trivia' },
    { label: 'HISTORY', value: 'learning' },
    { label: 'HOLIDAY', value: 'family' },
    { label: 'GAMES', value: 'games' },
    { label: 'AI EDUCATION', value: 'learning' },
  ];

  const filteredActivities = activitiesData.filter((act) => {
    if (selectedDuration !== 'all' && act.estimatedMinutes > (selectedDuration as number)) return false;
    if (selectedCategory !== 'all' && act.category !== selectedCategory) return false;
    if (selectedDifficulty !== 'all' && act.difficulty !== selectedDifficulty) return false;
    if (selectedAudience === 'group' && !act.groupCompatible) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return act.title.toLowerCase().includes(q) || act.description.toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 space-y-8">
      {/* Header & Back */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-4">
        <div>
          <button
            onClick={onBackToDashboard}
            className="text-xs font-bold text-emerald-800 hover:underline flex items-center gap-1 mb-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Activity Director Dashboard
          </button>
          <h1 className="text-3xl font-black text-navy-950">
            Activity Director Library
          </h1>
          <p className="text-stone-600 text-sm">
            Searchable catalog of over 17+ interactive group and individual activities.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search activities, Beatles, Rome..."
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-stone-300 text-sm font-sans focus:border-amber-500"
          />
        </div>
      </div>

      {/* Filter Row 1: Duration Filter Chips */}
      <div className="space-y-2">
        <span className="text-xs font-extrabold uppercase tracking-wider text-stone-600 block">
          Filter by Duration:
        </span>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedDuration('all')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              selectedDuration === 'all'
                ? 'bg-navy-950 text-white'
                : 'bg-white text-stone-700 border border-stone-300 hover:bg-amber-100'
            }`}
          >
            ANY DURATION
          </button>
          {durations.map((d) => (
            <button
              key={d}
              onClick={() => setSelectedDuration(d)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                selectedDuration === d
                  ? 'bg-navy-950 text-white'
                  : 'bg-white text-stone-700 border border-stone-300 hover:bg-amber-100'
              }`}
            >
              {d} MIN
            </button>
          ))}
        </div>
      </div>

      {/* Filter Row 2: Category Filter Chips */}
      <div className="space-y-2">
        <span className="text-xs font-extrabold uppercase tracking-wider text-stone-600 block">
          Filter by Category:
        </span>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedCategory(cat.value)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                selectedCategory === cat.value
                  ? 'bg-amber-500 text-stone-950 font-extrabold'
                  : 'bg-white text-stone-700 border border-stone-300 hover:bg-amber-100'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Filter Row 3: Difficulty & Group Size */}
      <div className="flex flex-wrap items-center gap-6 text-xs font-bold text-stone-700 bg-stone-100 p-3.5 rounded-2xl border border-stone-300">
        <div className="flex items-center gap-2">
          <span className="uppercase text-stone-500">Difficulty:</span>
          <select
            value={selectedDifficulty}
            onChange={(e) => setSelectedDifficulty(e.target.value)}
            className="p-1.5 rounded-lg border border-stone-300 bg-white font-sans text-xs font-bold"
          >
            <option value="all">ALL LEVELS</option>
            <option value="relaxed">RELAXED</option>
            <option value="standard">STANDARD</option>
            <option value="challenging">CHALLENGING</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <span className="uppercase text-stone-500">Participation:</span>
          <select
            value={selectedAudience}
            onChange={(e) => setSelectedAudience(e.target.value)}
            className="p-1.5 rounded-lg border border-stone-300 bg-white font-sans text-xs font-bold"
          >
            <option value="all">ALL FORMATS</option>
            <option value="group">LARGE GROUP (TV/PROJECTOR)</option>
            <option value="individual">ONE-ON-ONE</option>
          </select>
        </div>

        <span className="ml-auto text-amber-900 font-extrabold">
          Showing {filteredActivities.length} Activities
        </span>
      </div>

      {/* Activities Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredActivities.map((act) => (
          <div
            key={act.id}
            onClick={() => onSelectActivitySlug(act.slug)}
            className="card-senior-interactive flex flex-col justify-between space-y-4 p-6"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-4xl">{act.icon}</span>
                <span className="text-xs uppercase font-extrabold text-amber-800 bg-amber-100 px-2.5 py-0.5 rounded-full">
                  ~{act.estimatedMinutes} Min
                </span>
              </div>
              <h3 className="text-xl font-extrabold text-navy-950">
                {act.title}
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed line-clamp-3">
                {act.description}
              </p>
            </div>

            <div className="pt-2 flex items-center justify-between border-t border-stone-100 text-xs font-bold text-emerald-800">
              <span>{act.groupCompatible ? '📺 Group & Screen Ready' : '👤 Individual / Family'}</span>
              <span>Launch →</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
