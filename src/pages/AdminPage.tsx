import React, { useState } from 'react';
import { activitiesData } from '../data/activities';
import { readyToRunSessions } from '../data/groupTemplates';
import { seasonalCalendarEvents } from '../data/seasonalCalendar';
import { Lock, Plus, Edit2, Trash2, Star, CheckCircle, ShieldCheck, Sparkles } from 'lucide-react';

export const AdminPage: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminPin, setAdminPin] = useState('');
  const [authError, setAuthError] = useState(false);

  const [activeAdminTab, setActiveAdminTab] = useState<'activities' | 'sessions' | 'seasonal' | 'safety'>('activities');
  const [activitiesList, setActivitiesList] = useState(activitiesData);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Protected PIN check (Default admin PIN: 1965 or director)
    if (adminPin === '1965' || adminPin === 'director' || adminPin === 'admin') {
      setIsAuthenticated(true);
      setAuthError(false);
    } else {
      setAuthError(true);
    }
  };

  const handleToggleFeature = (id: string) => {
    setActivitiesList(activitiesList.map(a => a.id === id ? { ...a, featured: !a.featured } : a));
  };

  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto py-16 px-4 select-none">
        <div className="card-senior border-4 border-amber-400 p-8 space-y-6 shadow-warm-xl text-center">
          <div className="w-16 h-16 rounded-3xl bg-amber-500 text-stone-950 flex items-center justify-center text-3xl font-bold mx-auto shadow-md">
            🔒
          </div>

          <div className="space-y-1">
            <h2 className="text-2xl font-black text-navy-950">
              Community Admin Portal
            </h2>
            <p className="text-stone-600 text-xs">
              Authorized access for community directors and administrators.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4 text-left">
            <div>
              <label className="text-xs font-extrabold uppercase text-stone-700 block mb-1">
                Enter Admin Access Code:
              </label>
              <input
                type="password"
                value={adminPin}
                onChange={(e) => setAdminPin(e.target.value)}
                placeholder="Enter PIN (e.g., 1965)"
                className="w-full p-3.5 rounded-2xl border-2 border-stone-300 font-sans text-center text-xl font-bold tracking-widest"
                autoFocus
              />
            </div>

            {authError && (
              <p className="text-xs text-red-600 font-bold text-center">
                Incorrect PIN. (Tip: Try 1965 or director)
              </p>
            )}

            <button
              type="submit"
              className="btn-senior-lg bg-navy-950 text-white hover:bg-navy-900 font-extrabold w-full"
            >
              Sign In to Admin
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 space-y-8 select-none">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full">
            Admin Authenticated
          </span>
          <h1 className="text-3xl font-black text-navy-950 mt-1">
            Content & Programming Management
          </h1>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="btn-senior bg-emerald-700 text-white hover:bg-emerald-800 text-sm font-extrabold"
        >
          <Plus className="w-4 h-4" /> CREATE NEW ACTIVITY
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto border-b pb-2">
        {[
          { id: 'activities', label: `Manage Activities (${activitiesList.length})` },
          { id: 'sessions', label: `Group Sessions (${readyToRunSessions.length})` },
          { id: 'seasonal', label: `Holiday Calendar (${seasonalCalendarEvents.length})` },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveAdminTab(tab.id as any)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all ${
              activeAdminTab === tab.id
                ? 'bg-navy-950 text-white shadow-sm'
                : 'bg-white text-stone-700 border border-stone-300 hover:bg-amber-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Activities Management Table */}
      {activeAdminTab === 'activities' && (
        <div className="bg-white rounded-3xl border-2 border-stone-300 overflow-hidden shadow-sm">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-stone-100 border-b border-stone-300 text-stone-700 uppercase font-black">
              <tr>
                <th className="p-4">Activity Name</th>
                <th className="p-4">Category</th>
                <th className="p-4">Duration</th>
                <th className="p-4">Group Ready</th>
                <th className="p-4">Featured</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200">
              {activitiesList.map((act) => (
                <tr key={act.id} className="hover:bg-amber-50/50">
                  <td className="p-4 font-bold text-navy-950 flex items-center gap-2">
                    <span className="text-xl">{act.icon}</span> {act.title}
                  </td>
                  <td className="p-4 uppercase text-stone-600 font-bold">{act.category}</td>
                  <td className="p-4">{act.estimatedMinutes} min</td>
                  <td className="p-4">
                    <span className="text-emerald-700 font-bold">{act.groupCompatible ? '✓ TV Screen' : '—'}</span>
                  </td>
                  <td className="p-4">
                    <button
                      onClick={() => handleToggleFeature(act.id)}
                      className={`p-1 rounded-lg ${act.featured ? 'text-amber-500' : 'text-stone-300'}`}
                      title="Toggle Featured on Homepage"
                    >
                      <Star className={`w-5 h-5 ${act.featured ? 'fill-amber-400' : ''}`} />
                    </button>
                  </td>
                  <td className="p-4 text-right space-x-2">
                    <button className="text-stone-600 hover:text-navy-950 font-bold">Edit</button>
                    <button className="text-red-600 hover:text-red-800 font-bold">Disable</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
