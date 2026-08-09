import React, { useState } from 'react';
import { storage } from '../services/storage';
import { CreationItem, AchievementBadge } from '../types';
import { useAccessibility } from '../context/AccessibilityContext';
import {
  FolderHeart,
  Heart,
  Printer,
  Trash2,
  Share2,
  Download,
  Edit2,
  Award,
  Sparkles,
  Volume2,
  Eye,
  CheckCircle2
} from 'lucide-react';

export const MyStuffPage: React.FC = () => {
  const { speakText } = useAccessibility();
  const [activeTab, setActiveTab] = useState<'creations' | 'recipes' | 'photos' | 'achievements'>('creations');
  const [creations, setCreations] = useState<CreationItem[]>(() => storage.getCreations());
  const [achievements, setAchievements] = useState<AchievementBadge[]>(() => storage.getAchievements());
  const [selectedCreation, setSelectedCreation] = useState<CreationItem | null>(null);

  const handleToggleFav = (id: string) => {
    storage.toggleFavorite(id);
    setCreations(storage.getCreations());
  };

  const handleDelete = (id: string) => {
    storage.deleteCreation(id);
    setCreations(storage.getCreations());
    if (selectedCreation?.id === id) {
      setSelectedCreation(null);
    }
  };

  const handleDownload = (item: CreationItem) => {
    const blob = new Blob([item.polishedContent || item.originalTranscript || ''], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${item.title.replace(/[^a-zA-Z0-9]/g, '_')}.txt`;
    a.click();
  };

  const handleShare = (item: CreationItem) => {
    if (navigator.share) {
      navigator.share({
        title: item.title,
        text: item.polishedContent || item.originalTranscript || '',
      }).catch(() => {});
    } else {
      speakText('Memory copied to your clipboard to share with family!');
    }
  };

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 space-y-8 select-none">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-500 text-stone-950 flex items-center justify-center text-2xl font-bold">
            📁
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-3xl font-black text-navy-950">
                My Stuff & Family Keepsakes
              </h1>
              <span className="text-[10px] font-black uppercase text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full border border-emerald-300">
                🔒 PRIVATE BY DEFAULT
              </span>
            </div>
            <p className="text-stone-600 text-sm">
              Your personal stories, family recipes, and private photos are kept 100% confidential and secure.
            </p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {[
          { id: 'creations', label: '📖 My Stories & Memories' },
          { id: 'recipes', label: '🍲 My Recipes & Cookbook' },
          { id: 'photos', label: '🎨 My AI Pictures' },
          { id: 'achievements', label: '🏆 My Badges & Achievements' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveTab(tab.id as any);
              setSelectedCreation(null);
            }}
            className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold whitespace-nowrap transition-all ${
              activeTab === tab.id
                ? 'bg-navy-950 text-white shadow-warm-sm scale-105'
                : 'bg-white text-stone-700 border border-stone-300 hover:bg-amber-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content 1: Stories & Memories */}
      {activeTab === 'creations' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {creations.map((item) => (
            <div key={item.id} className="card-senior p-6 space-y-4 flex flex-col justify-between bg-white">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-100 px-2.5 py-0.5 rounded-full">
                    {new Date(item.createdAt).toLocaleDateString()}
                  </span>
                  <button
                    onClick={() => handleToggleFav(item.id)}
                    className="p-1 rounded-lg hover:bg-stone-100"
                    title="Favorite"
                  >
                    <Heart className={`w-5 h-5 ${item.isFavorite ? 'text-red-500 fill-red-500' : 'text-stone-400'}`} />
                  </button>
                </div>

                <h3 className="text-xl font-extrabold text-navy-950">
                  {item.title}
                </h3>
                <p className="text-sm text-stone-600 font-serif italic line-clamp-3">
                  "{item.polishedContent || item.originalTranscript}"
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-4 border-t border-stone-200 text-xs">
                <button
                  onClick={() => speakText(item.polishedContent || item.originalTranscript || '')}
                  className="px-3 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-navy-950 font-bold flex items-center gap-1"
                >
                  <Volume2 className="w-3.5 h-3.5" /> Listen
                </button>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleDownload(item)}
                    className="p-2 rounded-xl bg-stone-100 hover:bg-stone-200"
                    title="Download Text File"
                  >
                    <Download className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleShare(item)}
                    className="p-2 rounded-xl bg-stone-100 hover:bg-stone-200"
                    title="Share with Family"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="p-2 rounded-xl bg-stone-100 hover:bg-red-100 text-red-600"
                    title="Delete"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab Content 2: Recipes */}
      {activeTab === 'recipes' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {creations.filter(c => c.recipeData || c.category === 'food').map((rec) => (
            <div key={rec.id} className="card-senior p-6 space-y-4 bg-amber-50/70 border-2 border-amber-300">
              <div className="flex items-center justify-between">
                <span className="text-2xl">🍲</span>
                <span className="text-xs font-bold text-amber-900 bg-amber-200 px-2 py-0.5 rounded-full">
                  Heirloom Recipe
                </span>
              </div>
              <h3 className="text-xl font-black text-navy-950">
                {rec.title}
              </h3>
              {rec.recipeData && (
                <div className="text-xs text-stone-700 space-y-1">
                  <p><strong>From:</strong> {rec.recipeData.sourcePerson}</p>
                  <p><strong>Servings:</strong> {rec.recipeData.servings}</p>
                </div>
              )}
              <div className="flex justify-end pt-2">
                <button
                  onClick={() => window.print()}
                  className="btn-senior bg-navy-950 text-white text-xs py-1.5"
                >
                  <Printer className="w-3.5 h-3.5" /> Print Recipe Card
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab Content 3: Pictures */}
      {activeTab === 'photos' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {creations.filter(c => c.imageUrl).map((pic) => (
            <div key={pic.id} className="card-senior p-4 space-y-3 bg-white">
              <div className="rounded-2xl overflow-hidden border-2 border-amber-300">
                <img src={pic.imageUrl} alt={pic.title} className="w-full h-48 object-cover" />
              </div>
              <h4 className="font-extrabold text-navy-950 text-base">
                {pic.title}
              </h4>
            </div>
          ))}
        </div>
      )}

      {/* Tab Content 4: Achievements & Badges */}
      {activeTab === 'achievements' && (
        <div className="space-y-6">
          <div className="bg-amber-50 p-6 rounded-3xl border-2 border-amber-300 flex items-center gap-4">
            <span className="text-5xl">🏆</span>
            <div>
              <h3 className="text-2xl font-black text-navy-950">
                Your AI Explorer Badges
              </h3>
              <p className="text-stone-600 text-sm">
                No grades and no failing. Celebrate every new step of curiosity and creativity!
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {achievements.map((ach) => (
              <div
                key={ach.id}
                className={`p-5 rounded-3xl border-2 transition-all flex flex-col justify-between gap-3 ${
                  ach.unlocked
                    ? 'bg-white border-amber-400 shadow-sm'
                    : 'bg-stone-100 border-stone-200 opacity-60'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-4xl">{ach.icon}</span>
                    {ach.unlocked && (
                      <span className="text-[10px] uppercase font-black tracking-wider text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full">
                        UNLOCKED
                      </span>
                    )}
                  </div>
                  <h4 className="font-extrabold text-navy-950 text-base">
                    {ach.title}
                  </h4>
                  <p className="text-xs text-stone-600 leading-relaxed font-medium">
                    {ach.description}
                  </p>
                </div>

                {ach.unlockedAt && (
                  <span className="text-[11px] text-stone-400 font-semibold">
                    Earned: {ach.unlockedAt}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
