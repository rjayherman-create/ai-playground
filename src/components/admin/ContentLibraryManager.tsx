import React, { useState, useEffect } from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';
import {
  Database,
  HardDrive,
  Plus,
  Trash2,
  Sparkles,
  ArrowLeft,
  Search,
  Tv,
  Film,
  Music,
  Image,
  FileText,
  Gamepad2,
  Upload,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  ExternalLink,
  Layers
} from 'lucide-react';

export interface ContentItem {
  id: string;
  contentType: 'tv_show' | 'ai_image' | 'game' | 'music_track' | 'printable_program' | 'trivia_pack';
  title: string;
  category: string;
  decade: string;
  mediaUrl: string;
  thumbnailUrl: string;
  description: string;
  metadata: Record<string, any>;
  isFeatured: boolean;
}

export const ContentLibraryManager: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { speakText } = useAccessibility();
  const [items, setItems] = useState<ContentItem[]>([]);
  const [dbStatus, setDbStatus] = useState<any>(null);
  const [storageStatus, setStorageStatus] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<string>('all');
  const [selectedDecade, setSelectedDecade] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  // New Item Form State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isUploadingFile, setIsUploadingFile] = useState(false);
  const [uploadMessage, setUploadMessage] = useState<string | null>(null);

  const [formData, setFormData] = useState<{
    contentType: ContentItem['contentType'];
    title: string;
    category: string;
    decade: string;
    mediaUrl: string;
    thumbnailUrl: string;
    description: string;
    discussionPrompt: string;
    isFeatured: boolean;
  }>({
    contentType: 'tv_show',
    title: '',
    category: '',
    decade: '1960s',
    mediaUrl: '',
    thumbnailUrl: '',
    description: '',
    discussionPrompt: '',
    isFeatured: true
  });

  const fetchContentAndStatus = async () => {
    setIsLoading(true);
    try {
      // 1. Fetch DB & Storage Health
      const healthRes = await fetch('/api/health');
      if (healthRes.ok) {
        const healthData = await healthRes.json();
        setDbStatus(healthData.database);
        setStorageStatus(healthData.storage);
      }

      // 2. Fetch Content Library Items from PostgreSQL
      const queryParams = new URLSearchParams();
      if (activeTab !== 'all') queryParams.append('type', activeTab);
      if (selectedDecade !== 'all') queryParams.append('decade', selectedDecade);
      if (searchQuery) queryParams.append('search', searchQuery);

      const res = await fetch(`/api/db/content-library?${queryParams.toString()}`);
      if (res.ok) {
        const data = await res.json();
        if (data.items) {
          setItems(data.items);
        }
      }
    } catch (e) {
      console.error('Error fetching content library:', e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchContentAndStatus();
  }, [activeTab, selectedDecade, searchQuery]);

  // Handle File Upload to Object Storage Bucket
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, folder: 'pictures' | 'music' | 'programs') => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploadingFile(true);
    setUploadMessage('Uploading file to Object Storage Bucket...');

    try {
      const uploadData = new FormData();
      uploadData.append('file', file);
      uploadData.append('folder', folder);

      const res = await fetch('/api/storage/upload', {
        method: 'POST',
        body: uploadData
      });

      if (res.ok) {
        const result = await res.json();
        if (folder === 'pictures') {
          setFormData((prev) => ({
            ...prev,
            thumbnailUrl: result.url,
            mediaUrl: prev.mediaUrl || result.url
          }));
        } else {
          setFormData((prev) => ({ ...prev, mediaUrl: result.url }));
        }
        setUploadMessage(`✅ Uploaded "${result.originalName}" to bucket (${result.driver})`);
      } else {
        setUploadMessage('⚠️ Upload failed, please try again.');
      }
    } catch (err: any) {
      setUploadMessage(`⚠️ Error: ${err.message}`);
    } finally {
      setIsUploadingFile(false);
    }
  };

  // Save new Item to PostgreSQL DB
  const handleSaveItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title) return;

    try {
      const payload: ContentItem = {
        id: `${formData.contentType}-${Date.now()}`,
        contentType: formData.contentType,
        title: formData.title,
        category: formData.category || 'General',
        decade: formData.decade,
        mediaUrl: formData.mediaUrl,
        thumbnailUrl: formData.thumbnailUrl || formData.mediaUrl,
        description: formData.description,
        metadata: {
          discussionPrompt: formData.discussionPrompt
        },
        isFeatured: formData.isFeatured
      };

      const res = await fetch('/api/db/content-library', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        setIsAddModalOpen(false);
        setFormData({
          contentType: 'tv_show',
          title: '',
          category: '',
          decade: '1960s',
          mediaUrl: '',
          thumbnailUrl: '',
          description: '',
          discussionPrompt: '',
          isFeatured: true
        });
        setUploadMessage(null);
        fetchContentAndStatus();
        speakText(`Successfully added ${payload.title} to the master content library.`);
      }
    } catch (err) {
      console.error('Error saving item:', err);
    }
  };

  // Delete Item from PostgreSQL DB
  const handleDeleteItem = async (id: string, title: string) => {
    if (!confirm(`Are you sure you want to remove "${title}" from the content library?`)) return;

    try {
      const res = await fetch(`/api/db/content-library/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setItems((prev) => prev.filter((i) => i.id !== id));
        speakText(`Removed ${title} from library.`);
      }
    } catch (e) {
      console.error('Error deleting item:', e);
    }
  };

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 space-y-8 select-none text-stone-900">
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-stone-300 pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="btn-senior bg-stone-200 text-stone-800 hover:bg-stone-300 text-xs font-black"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase font-extrabold text-amber-900 bg-amber-200 px-3 py-0.5 rounded-full border border-amber-400">
                Master Database & Object Bucket Hub
              </span>
              <span className="text-xs font-bold text-stone-500">PostgreSQL + S3 Storage</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-navy-950 mt-1 font-serif">
              Content Library Builder & Storage Studio
            </h1>
          </div>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="btn-senior bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white text-xs sm:text-sm font-black px-5 py-2.5 rounded-2xl shadow-xl flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Add New Content Item
        </button>
      </div>

      {/* Persistence Diagnostics Bar */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* PostgreSQL Status */}
        <div className="p-4 rounded-2xl bg-white border-2 border-stone-300 shadow-sm flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center font-bold text-lg">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs uppercase font-bold text-stone-500">Database Engine</div>
              <div className="text-sm font-black text-navy-950 flex items-center gap-1.5">
                <span className={`w-2.5 h-2.5 rounded-full ${dbStatus?.isConnected ? 'bg-emerald-500 animate-ping' : 'bg-amber-400'}`} />
                {dbStatus?.isConnected ? 'PostgreSQL Active & Connected' : 'In-Memory / Local Resilient DB'}
              </div>
            </div>
          </div>
          <div className="text-right">
            <span className="text-xs font-mono font-bold text-stone-600 bg-stone-100 px-2 py-1 rounded">
              {items.length} Items Stored
            </span>
          </div>
        </div>

        {/* Object Storage Bucket Status */}
        <div className="p-4 rounded-2xl bg-white border-2 border-stone-300 shadow-sm flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center font-bold text-lg">
              <HardDrive className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs uppercase font-bold text-stone-500">Media Bucket Storage</div>
              <div className="text-sm font-black text-navy-950 flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                {storageStatus?.driver === 's3' ? `Cloud Bucket: ${storageStatus?.bucketName}` : 'Railway Persistent Volume / Disk'}
              </div>
            </div>
          </div>
          <div className="text-right">
            <span className="text-xs font-mono font-bold text-stone-600 bg-stone-100 px-2 py-1 rounded">
              {storageStatus?.driver?.toUpperCase() || 'LOCAL'}
            </span>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white p-4 rounded-3xl border-2 border-stone-200 shadow-sm space-y-4">
        {/* Content Type Tabs */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'all', label: '🌟 All Library Items' },
            { id: 'tv_show', label: '🎬 Classic TV & Movies' },
            { id: 'ai_image', label: '🖼️ AI Nostalgia Images' },
            { id: 'music_track', label: '🎵 Music & Jukebox' },
            { id: 'game', label: '🎮 Games & Trivia' },
            { id: 'printable_program', label: '📄 Printable Programs' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all ${
                activeTab === tab.id
                  ? 'bg-navy-950 text-white shadow-sm'
                  : 'bg-stone-100 text-stone-700 hover:bg-amber-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search & Decade Filters */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-stone-100">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search library title, actors, or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-stone-300 text-xs font-medium focus:ring-2 focus:ring-amber-400 outline-none"
            />
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-stone-500">Decade:</span>
            {['all', '1940s', '1950s', '1960s', '1970s'].map((dec) => (
              <button
                key={dec}
                onClick={() => setSelectedDecade(dec)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                  selectedDecade === dec ? 'bg-amber-400 text-stone-950 font-black' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {dec === 'all' ? 'All' : dec}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Library Grid */}
      {isLoading ? (
        <div className="text-center py-16 space-y-2">
          <RefreshCw className="w-6 h-6 animate-spin mx-auto text-amber-500" />
          <p className="text-xs text-stone-500 font-bold">Querying PostgreSQL Database...</p>
        </div>
      ) : items.length === 0 ? (
        <div className="text-center py-16 space-y-4 bg-white rounded-3xl border-2 border-dashed border-stone-300 p-8">
          <span className="text-4xl">📚</span>
          <h3 className="text-lg font-bold text-navy-950">No Items Found in this Category</h3>
          <p className="text-xs text-stone-500 max-w-md mx-auto">
            Click the "Add New Content Item" button to store a new TV show, AI image, game, or song in your PostgreSQL database and bucket!
          </p>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="btn-senior bg-amber-400 text-stone-950 font-black text-xs px-4 py-2 rounded-xl"
          >
            + Add First Item
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl border-2 border-stone-200 hover:border-amber-400 shadow-sm hover:shadow-xl transition-all overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* Thumbnail / Poster */}
                <div className="aspect-video bg-stone-900 relative overflow-hidden">
                  {item.thumbnailUrl ? (
                    <img src={item.thumbnailUrl} alt={item.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-4xl">
                      {item.contentType === 'tv_show' && '🎬'}
                      {item.contentType === 'music_track' && '🎵'}
                      {item.contentType === 'ai_image' && '🖼️'}
                      {item.contentType === 'game' && '🎮'}
                      {item.contentType === 'printable_program' && '📄'}
                    </div>
                  )}

                  <span className="absolute top-2 left-2 bg-navy-950/90 text-amber-300 text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full">
                    {item.contentType.replace('_', ' ')} • {item.decade}
                  </span>

                  {item.isFeatured && (
                    <span className="absolute top-2 right-2 bg-amber-500 text-stone-950 text-[10px] font-black uppercase px-2 py-0.5 rounded-full">
                      ★ Featured
                    </span>
                  )}
                </div>

                {/* Details */}
                <div className="p-5 space-y-2">
                  <span className="text-[11px] font-extrabold text-amber-900 bg-amber-100 px-2 py-0.5 rounded">
                    {item.category}
                  </span>
                  <h3 className="font-extrabold text-navy-950 text-base line-clamp-1">{item.title}</h3>
                  <p className="text-xs text-stone-600 line-clamp-3 leading-relaxed font-serif">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-5 pt-0 border-t border-stone-100 flex items-center justify-between">
                {item.mediaUrl && (
                  <a
                    href={item.mediaUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1"
                  >
                    <span>View Media</span> <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                <button
                  onClick={() => handleDeleteItem(item.id, item.title)}
                  className="text-xs text-rose-600 hover:text-rose-700 font-bold p-1.5 rounded-lg hover:bg-rose-50 flex items-center gap-1 ml-auto"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal: Add New Content Item to PostgreSQL & Bucket */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl border-4 border-amber-400 max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b pb-3">
              <div>
                <span className="text-xs font-black uppercase text-amber-800">PostgreSQL Repository Builder</span>
                <h3 className="text-xl font-black text-navy-950">Add Content to Master Library</h3>
              </div>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="text-stone-400 hover:text-stone-700 font-black text-lg"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveItem} className="space-y-4 text-xs font-bold text-stone-700">
              {/* Type & Decade */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block mb-1">Content Type</label>
                  <select
                    value={formData.contentType}
                    onChange={(e) => setFormData({ ...formData, contentType: e.target.value as any })}
                    className="w-full p-2.5 rounded-xl border border-stone-300 font-bold text-xs"
                  >
                    <option value="tv_show">🎬 Classic TV Show / Movie</option>
                    <option value="ai_image">🖼️ AI Generated Image / Art</option>
                    <option value="music_track">🎵 Music Track / Jukebox Song</option>
                    <option value="game">🎮 Interactive Game / Trivia Pack</option>
                    <option value="printable_program">📄 Printable Activity Program / PDF</option>
                  </select>
                </div>

                <div>
                  <label className="block mb-1">Era / Decade</label>
                  <select
                    value={formData.decade}
                    onChange={(e) => setFormData({ ...formData, decade: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-stone-300 font-bold text-xs"
                  >
                    <option value="1940s">1940s Swing & Big Band</option>
                    <option value="1950s">1950s Golden Rock & TV</option>
                    <option value="1960s">1960s Motown & Space</option>
                    <option value="1970s">1970s Vinyl & Folk</option>
                    <option value="All">All Decades / Timeless</option>
                  </select>
                </div>
              </div>

              {/* Title & Category */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block mb-1">Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., The Lucy Show / Fly Me to the Moon"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-stone-300 font-bold text-xs"
                  />
                </div>
                <div>
                  <label className="block mb-1">Category / Genre</label>
                  <input
                    type="text"
                    placeholder="e.g., Classic Comedy, Motown, Trivia"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-stone-300 font-bold text-xs"
                  />
                </div>
              </div>

              {/* File Upload to Object Storage Bucket */}
              <div className="bg-amber-50 p-4 rounded-2xl border-2 border-amber-300 space-y-2">
                <label className="block text-amber-900 font-black">
                  🪣 Upload File to Object Storage Bucket (Pictures / Audio MP3 / Programs)
                </label>
                <input
                  type="file"
                  onChange={(e) => handleFileUpload(e, formData.contentType === 'music_track' ? 'music' : formData.contentType === 'ai_image' ? 'pictures' : 'programs')}
                  className="block w-full text-xs text-stone-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-black file:bg-amber-500 file:text-stone-950 hover:file:bg-amber-600 cursor-pointer"
                />
                {uploadMessage && (
                  <p className="text-[11px] font-bold text-emerald-800">{uploadMessage}</p>
                )}
              </div>

              {/* Media URL / Embed URL */}
              <div>
                <label className="block mb-1">Media URL (Bucket URL or YouTube/Video Embed URL)</label>
                <input
                  type="text"
                  placeholder="https://... or auto-filled from bucket upload above"
                  value={formData.mediaUrl}
                  onChange={(e) => setFormData({ ...formData, mediaUrl: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-stone-300 font-mono text-xs"
                />
              </div>

              {/* Description & Discussion Prompt */}
              <div>
                <label className="block mb-1">Description / Story Background</label>
                <textarea
                  rows={2}
                  placeholder="Synopsis or nostalgic background..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-stone-300 text-xs font-normal"
                />
              </div>

              <div>
                <label className="block mb-1">Room Conversation / Discussion Question</label>
                <input
                  type="text"
                  placeholder="e.g., Do you remember watching this show on Sunday evenings?"
                  value={formData.discussionPrompt}
                  onChange={(e) => setFormData({ ...formData, discussionPrompt: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-stone-300 text-xs font-normal"
                />
              </div>

              {/* Submit Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-stone-200 text-stone-800 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isUploadingFile}
                  className="btn-senior bg-gradient-to-r from-emerald-600 to-emerald-700 text-white font-black px-6 py-2.5 rounded-xl shadow-lg"
                >
                  Save to PostgreSQL Library →
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
