import React, { useState } from 'react';
import { OurFamilyStoryBuilder } from '../components/family/OurFamilyStoryBuilder';
import { Heart, Sparkles, Image, BookOpen, Coffee, MessageCircle, ArrowRight } from 'lucide-react';

interface FamilyPageProps {
  onSelectActivitySlug: (slug: string) => void;
}

export const FamilyPage: React.FC<FamilyPageProps> = ({ onSelectActivitySlug }) => {
  const [activeTab, setActiveTab] = useState<'hub' | 'our_story'>('hub');

  const familyOptions = [
    { title: 'DO SOMETHING WITH GRANDMA OR GRANDPA', desc: 'Fun games and conversations designed for multiple generations', icon: '❤️', slug: 'story-for-grandchild' },
    { title: 'FAMILY MEMORIES', desc: 'Record childhood memories, first cars, and life lessons', icon: '📷', slug: 'remember-when' },
    { title: 'CREATE A FAMILY STORY', desc: 'Build our 12-chapter family heirloom book with voice recordings', icon: '📖', isCustomTab: true },
    { title: 'FAMILY TRIVIA', desc: '1960s TV, Beatles songs, and movie trivia to play together', icon: '🧠', slug: '1960s-trivia' },
    { title: 'OLD PHOTOS', desc: 'Upload a vintage snapshot and preserve the story behind it', icon: '🖼️', slug: 'photo-story' },
    { title: 'RECIPES', desc: 'Family Recipe Keeper & Our Family Cookbook', icon: '🍲', slug: 'family-recipe-keeper' },
    { title: 'INTERVIEW GRANDMA', desc: 'Gentle question prompts: When you were young, first dates, and traditions', icon: '👵', slug: 'remember-when' },
    { title: 'INTERVIEW GRANDPA', desc: 'First car, baseball memories, Saturday nights, and life advice', icon: '👴', slug: 'remember-when' },
    { title: 'GRANDPARENT + GRANDCHILD ADVENTURE', desc: 'Create a custom dinosaur or space story starring your grandchild', icon: '🧸', slug: 'story-for-grandchild' }
  ];

  if (activeTab === 'our_story') {
    return (
      <div className="py-6 px-4">
        <button
          onClick={() => setActiveTab('hub')}
          className="btn-senior bg-stone-200 text-stone-800 hover:bg-stone-300 font-bold mb-6"
        >
          ← Back to Family Hub
        </button>
        <OurFamilyStoryBuilder />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 space-y-10">
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-100 border border-rose-300 text-rose-950 font-extrabold text-xs">
          👨‍👩‍👧 Family Mode
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-navy-950">
          Connect Across Generations with AI
        </h1>
        <p className="text-stone-600 text-base sm:text-lg max-w-2xl mx-auto font-medium">
          Grandparents, children, and grandchildren sharing stories, preserving old recipes, and laughing together.
        </p>
      </div>

      {/* Grid of Family Options */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {familyOptions.map((opt, idx) => (
          <div
            key={idx}
            onClick={() => {
              if (opt.isCustomTab) {
                setActiveTab('our_story');
              } else if (opt.slug) {
                onSelectActivitySlug(opt.slug);
              }
            }}
            className="card-senior-interactive flex flex-col justify-between space-y-4 group p-6"
          >
            <div className="space-y-2">
              <span className="text-4xl">{opt.icon}</span>
              <h3 className="text-xl font-extrabold text-navy-950 group-hover:text-amber-800 transition-colors">
                {opt.title}
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 font-medium">
                {opt.desc}
              </p>
            </div>

            <div className="flex items-center text-xs sm:text-sm font-extrabold text-emerald-800 gap-1 pt-2">
              <span>Open Activity</span> <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
