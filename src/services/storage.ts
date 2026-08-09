import {
  UserProfile,
  Organization,
  CreationItem,
  ScheduledActivity,
  AchievementBadge,
  GroupSession,
  AuraPhoto,
  HeirloomPhoto,
  ScrapbookPage
} from '../types';
import { readyToRunSessions } from '../data/groupTemplates';

const STORAGE_KEYS = {
  USER_PROFILE: 'ai_playground_profile',
  ORGANIZATION: 'ai_playground_org',
  CREATIONS: 'ai_playground_creations',
  CALENDAR: 'ai_playground_calendar',
  ACHIEVEMENTS: 'ai_playground_achievements',
  SAVED_SESSIONS: 'ai_playground_saved_sessions',
  SESSION_FEEDBACK: 'ai_playground_feedback',
  AURA_PHOTOS: 'ai_playground_aura_photos',
  SCRAPBOOKS: 'ai_playground_scrapbooks',
};

export const defaultProfile: UserProfile = {
  id: 'user-rj',
  name: 'RJ',
  email: 'rj@seniorcommunity.org',
  role: 'director',
  accountType: 'director',
  organizationId: 'org-sunrise-1',
  organizationName: 'Sunrise Senior Living — West Hempstead',
  settings: {
    fontSize: 'large',
    highContrast: false,
    readAloud: false,
    captions: true,
    reduceMotion: false,
    speechRate: 0.9
  },
  favorites: ['1960s-trivia', 'remember-when', 'group-story', 'create-a-picture', 'scam-detective'],
  createdAt: new Date().toISOString()
};

export const defaultOrganization: Organization = {
  id: 'org-sunrise-1',
  name: 'Sunrise Senior Living — West Hempstead',
  location: 'West Hempstead, NY',
  plan: 'activity_director',
  memberCount: 4,
  ownerId: 'user-rj',
  createdAt: new Date().toISOString()
};

export const defaultAuraPhotos: AuraPhoto[] = [
  {
    id: 'aura-1',
    imageUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1000&auto=format&fit=crop&q=80',
    caption: '“Grandpa, look who graduated college with honors today! We wish you were right here hugging us. Love you so much!”',
    senderName: 'Maya',
    senderRelation: 'Granddaughter',
    location: 'Boston, MA',
    dateSent: 'Today at 2:15 PM',
    audioTranscription: 'Hi Grandpa! We just finished the commencement ceremony and everyone is sending you giant hugs and love!',
    isFavorite: true,
    aiEnhancedStory: 'Maya walked across the sunlit stage in Boston, smiling with pride as four generations cheered from near and far.',
    inScrapbook: true
  },
  {
    id: 'aura-2',
    imageUrl: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=1000&auto=format&fit=crop&q=80',
    caption: '“Uri took his first bicycle ride without training wheels! He said: ‘Tell Grandpa I was fast like a racing car!’”',
    senderName: 'Sarah & Uri',
    senderRelation: 'Daughter & Grandson (Age 7)',
    location: 'Denver, Colorado',
    dateSent: 'Yesterday at 5:40 PM',
    audioTranscription: 'Grandpa! I didn’t even fall down once! I remembered what you told me about keeping my eyes looking straight ahead!',
    isFavorite: true,
    aiEnhancedStory: 'Seven-year-old Uri pedaled across the sunny driveway with a grin that could light up the entire block.',
    inScrapbook: true
  },
  {
    id: 'aura-3',
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1000&auto=format&fit=crop&q=80',
    caption: '“Sunset at Lake George — exactly where you and Mom used to take us every August for water skiing and campfire s’mores.”',
    senderName: 'David',
    senderRelation: 'Son',
    location: 'Lake George, NY',
    dateSent: '3 days ago',
    audioTranscription: 'Dad, we stopped by the old ice cream dock where you always got butter pecan. Thinking of you every wave!',
    isFavorite: true,
    aiEnhancedStory: 'Golden ripples reflect across Lake George, carrying decades of warm summer traditions and campfire laughter.',
    inScrapbook: false
  },
  {
    id: 'aura-4',
    imageUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=1000&auto=format&fit=crop&q=80',
    caption: '“Found this restored snapshot of Mom and you on your wedding day in Brooklyn, 1964. You two look like movie stars!”',
    senderName: 'Rachel',
    senderRelation: 'Daughter',
    location: 'Brooklyn, NY',
    dateSent: '5 days ago',
    audioTranscription: 'Mom had the prettiest lace dress in the world. We love you Dad!',
    isFavorite: true,
    aiEnhancedStory: 'In June of 1964, two young sweethearts smiled under a cascade of white flowers, starting a sixty-year legacy of devotion.',
    inScrapbook: true
  }
];

export const defaultScrapbookPages: ScrapbookPage[] = [
  {
    id: 'scrapbook-1',
    title: 'Family Milestones & Summer Sunshine',
    theme: 'golden_heritage',
    photoIds: ['aura-1', 'aura-2'],
    photos: [defaultAuraPhotos[0], defaultAuraPhotos[1]],
    storyText: 'From Maya’s college graduation in Boston to little Uri riding his two-wheeler in Colorado, every generation carries forward the laughter, courage, and love of our family.',
    originalVoiceNote: 'I remember when Maya was just a tiny baby in my arms, and now she is an educated young woman ready to conquer the world.',
    stickers: [
      { id: 'st-1', type: 'badge', content: '🌟 Proud Grandparent', xPercent: 12, yPercent: 15, rotation: -6 },
      { id: 'st-2', type: 'flower', content: '🌸', xPercent: 82, yPercent: 18, rotation: 12 },
      { id: 'st-3', type: 'washi_tape', content: 'SUMMER 2026', xPercent: 50, yPercent: 88, rotation: 0 },
      { id: 'st-4', type: 'ai_quote', content: '“Love reaches across every state line.”', xPercent: 20, yPercent: 78, rotation: 3 }
    ],
    dateCreated: new Date().toISOString()
  }
];

export const defaultCreations: CreationItem[] = [
  {
    id: 'creation-1',
    type: 'story',
    title: 'The Great 1965 Chevy Bel Air Mystery',
    category: 'memories',
    originalTranscript: 'We drove down to Jones Beach in Harry\'s turquoise Chevy Bel Air with four friends on a hot July afternoon. The radio played The Supremes and we bought frozen custard at the boardwalk.',
    polishedContent: 'On a golden July afternoon in 1965, five lifelong friends piled into Harry\'s turquoise Chevy Bel Air with the windows rolled all the way down. The AM radio blasted The Supremes as the salty ocean breeze signaled they had reached Jones Beach. Between warm laughter and ten-cent frozen custards on the wooden boardwalk, that summer afternoon became etched as one of life\'s most treasured memories.',
    isFavorite: true,
    isShared: false,
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString()
  },
  {
    id: 'creation-2',
    type: 'recipe',
    title: 'Grandma Frieda\'s Golden Matzo Ball Soup',
    category: 'food',
    recipeData: {
      servings: '8 servings',
      prepTime: '25 min',
      cookTime: '3 hours',
      sourcePerson: 'Grandma Frieda (Brooklyn, NY)',
      story: 'Made every Friday night and for Passover seders. The house was filled with the aroma of fresh dill and golden roasting chicken from early morning.',
      ingredients: [
        '1 whole roasting chicken (clean & cut into quarters)',
        '4 large whole carrots, peeled and sliced into rounds',
        '3 stalks celery with green leaves',
        '2 sweet yellow onions, whole with outer skin removed',
        '1 large parsnip and 1 fresh turnip',
        '1 big bunch fresh dill tied with kitchen twine',
        'For Matzo Balls: 4 fresh eggs, 1/2 cup schmaltz or oil, 1 cup matzo meal, 1/4 cup cold seltzer water'
      ],
      directions: [
        'Place chicken and whole vegetables into a large soup pot, cover with cold water by 2 inches.',
        'Bring to a gentle boil, skimming any foam carefully from the top.',
        'Add tied fresh dill, salt, and black pepper. Lower heat to minimum and simmer covered for 3 full hours.',
        'For fluffy matzo balls: mix eggs, fat, and cold seltzer. Fold in matzo meal gently. Chill batter in the refrigerator for 30 minutes before gently rolling and dropping into boiling salted water.'
      ],
      familyNotes: 'Always serve piping hot with extra carrots and a sprinkle of chopped fresh parsley!'
    },
    isFavorite: true,
    isShared: true,
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString()
  }
];

export const defaultCalendar: ScheduledActivity[] = [
  {
    id: 'cal-1',
    dayOfWeek: 'Monday',
    timeSlot: '2:00 PM',
    title: '1960s Television & Music Trivia',
    category: 'trivia',
    durationMinutes: 30,
    isRecurring: true,
    notes: 'Residents love Bewitched and Motown songs. High attendance expected in Activity Room A.',
    activitySlug: '1960s-trivia'
  },
  {
    id: 'cal-2',
    dayOfWeek: 'Wednesday',
    timeSlot: '10:30 AM',
    title: 'Virtual Travel Club: Rome & Amalfi Coast',
    category: 'explore',
    durationMinutes: 30,
    isRecurring: true,
    notes: 'Project on the large screen TV. Pass around Italian sparkling water or gelato treats.',
    activitySlug: 'virtual-travel'
  },
  {
    id: 'cal-3',
    dayOfWeek: 'Friday',
    timeSlot: '3:00 PM',
    title: 'AI Creates Our Group Story Live',
    category: 'create',
    durationMinutes: 45,
    isRecurring: true,
    notes: 'Interactive room adventure! Call out favorite cities, pets, and surprise suitcase discoveries.',
    activitySlug: 'group-story'
  }
];

export const defaultAchievements: AchievementBadge[] = [
  { id: 'ach-1', title: 'AI Explorer', description: 'Tried your very first AI activity in the Playground', icon: '🌟', unlocked: true, unlockedAt: 'Yesterday', category: 'General' },
  { id: 'ach-2', title: 'Creative Explorer', description: 'Created a picture, poem, or story with AI', icon: '🎨', unlocked: true, unlockedAt: 'Yesterday', category: 'Creativity' },
  { id: 'ach-3', title: 'Memory Keeper', description: 'Recorded and preserved a cherished family memory or recipe', icon: '📷', unlocked: true, unlockedAt: '3 days ago', category: 'Memories' },
  { id: 'ach-4', title: 'Trivia Player', description: 'Participated in a classic television, music, or decade trivia game', icon: '🧠', unlocked: true, unlockedAt: '4 days ago', category: 'Games' },
  { id: 'ach-5', title: 'Aura Frame Explorer', description: 'Enjoyed incoming family photos in Living Slideshow Mode', icon: '🖼️', unlocked: true, unlockedAt: 'Today', category: 'Aura' },
  { id: 'ach-6', title: 'Master Scrapbooker', description: 'Created an AI-enhanced digital scrapbook page for the family album', icon: '📖', unlocked: true, unlockedAt: 'Today', category: 'Scrapbook' },
  { id: 'ach-7', title: 'Scam Detective', description: 'Learned the golden safety rules for spotting phone & text scams', icon: '🛡️', unlocked: true, unlockedAt: '2 days ago', category: 'Safety' },
  { id: 'ach-8', title: 'AI Navigator', description: 'Used your voice with JUST TALK TO ME to explore activities', icon: '🎤', unlocked: true, unlockedAt: 'Today', category: 'Voice' }
];

export class StorageService {
  // Profile
  getProfile(): UserProfile {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.USER_PROFILE);
      return saved ? JSON.parse(saved) : defaultProfile;
    } catch {
      return defaultProfile;
    }
  }

  saveProfile(profile: UserProfile): void {
    try {
      localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(profile));
    } catch (e) {
      console.warn('Error saving profile:', e);
    }
  }

  // Organization
  getOrganization(): Organization {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ORGANIZATION);
      return saved ? JSON.parse(saved) : defaultOrganization;
    } catch {
      return defaultOrganization;
    }
  }

  saveOrganization(org: Organization): void {
    try {
      localStorage.setItem(STORAGE_KEYS.ORGANIZATION, JSON.stringify(org));
    } catch (e) {
      console.warn('Error saving org:', e);
    }
  }

  // Aura Living Frame Photos
  getAuraPhotos(): AuraPhoto[] {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.AURA_PHOTOS);
      return saved ? JSON.parse(saved) : defaultAuraPhotos;
    } catch {
      return defaultAuraPhotos;
    }
  }

  addAuraPhoto(photo: Omit<AuraPhoto, 'id' | 'dateSent'>): AuraPhoto {
    const list = this.getAuraPhotos();
    const newPhoto: AuraPhoto = {
      ...photo,
      id: `heirloom-${Date.now()}`,
      dateSent: 'Just now'
    };
    list.unshift(newPhoto);
    try {
      localStorage.setItem(STORAGE_KEYS.AURA_PHOTOS, JSON.stringify(list));
    } catch (e) {
      console.warn('Error saving photo:', e);
    }
    return newPhoto;
  }

  getHeirloomPhotos(): HeirloomPhoto[] {
    return this.getAuraPhotos();
  }

  addHeirloomPhoto(photo: Omit<HeirloomPhoto, 'id' | 'dateSent'>): HeirloomPhoto {
    return this.addAuraPhoto(photo);
  }

  toggleHeirloomFavorite(id: string): void {
    this.toggleAuraFavorite(id);
  }

  deleteHeirloomPhoto(id: string): void {
    this.deleteAuraPhoto(id);
  }

  toggleAuraFavorite(id: string): void {
    const list = this.getAuraPhotos();
    const item = list.find((p) => p.id === id);
    if (item) {
      item.isFavorite = !item.isFavorite;
      localStorage.setItem(STORAGE_KEYS.AURA_PHOTOS, JSON.stringify(list));
    }
  }

  deleteAuraPhoto(id: string): void {
    let list = this.getAuraPhotos();
    list = list.filter((p) => p.id !== id);
    localStorage.setItem(STORAGE_KEYS.AURA_PHOTOS, JSON.stringify(list));
  }

  // Digital Scrapbook Pages
  getScrapbooks(): ScrapbookPage[] {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SCRAPBOOKS);
      return saved ? JSON.parse(saved) : defaultScrapbookPages;
    } catch {
      return defaultScrapbookPages;
    }
  }

  saveScrapbook(page: ScrapbookPage): void {
    const list = this.getScrapbooks();
    const idx = list.findIndex((s) => s.id === page.id);
    if (idx >= 0) {
      list[idx] = page;
    } else {
      list.unshift(page);
    }
    try {
      localStorage.setItem(STORAGE_KEYS.SCRAPBOOKS, JSON.stringify(list));
    } catch (e) {
      console.warn('Error saving scrapbook:', e);
    }
  }

  deleteScrapbook(id: string): void {
    let list = this.getScrapbooks();
    list = list.filter((s) => s.id !== id);
    localStorage.setItem(STORAGE_KEYS.SCRAPBOOKS, JSON.stringify(list));
  }

  // Creations / Memories / Recipes
  getCreations(): CreationItem[] {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CREATIONS);
      return saved ? JSON.parse(saved) : defaultCreations;
    } catch {
      return defaultCreations;
    }
  }

  addCreation(item: Omit<CreationItem, 'id' | 'createdAt'>): CreationItem {
    const list = this.getCreations();
    const newItem: CreationItem = {
      ...item,
      id: `creation-${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    list.unshift(newItem);
    try {
      localStorage.setItem(STORAGE_KEYS.CREATIONS, JSON.stringify(list));
    } catch (e) {
      console.warn('Error saving creation:', e);
    }
    return newItem;
  }

  toggleFavorite(id: string): void {
    const list = this.getCreations();
    const item = list.find((i) => i.id === id);
    if (item) {
      item.isFavorite = !item.isFavorite;
      localStorage.setItem(STORAGE_KEYS.CREATIONS, JSON.stringify(list));
    }
  }

  deleteCreation(id: string): void {
    let list = this.getCreations();
    list = list.filter((i) => i.id !== id);
    localStorage.setItem(STORAGE_KEYS.CREATIONS, JSON.stringify(list));
  }

  // Calendar
  getCalendar(): ScheduledActivity[] {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CALENDAR);
      return saved ? JSON.parse(saved) : defaultCalendar;
    } catch {
      return defaultCalendar;
    }
  }

  saveCalendar(activities: ScheduledActivity[]): void {
    try {
      localStorage.setItem(STORAGE_KEYS.CALENDAR, JSON.stringify(activities));
    } catch (e) {
      console.warn('Error saving calendar:', e);
    }
  }

  addCalendarEvent(event: Omit<ScheduledActivity, 'id'>): ScheduledActivity {
    const list = this.getCalendar();
    const newEvent: ScheduledActivity = {
      ...event,
      id: `cal-${Date.now()}`
    };
    list.push(newEvent);
    this.saveCalendar(list);
    return newEvent;
  }

  deleteCalendarEvent(id: string): void {
    let list = this.getCalendar();
    list = list.filter((e) => e.id !== id);
    this.saveCalendar(list);
  }

  // Group Sessions
  getSavedSessions(): GroupSession[] {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SAVED_SESSIONS);
      return saved ? JSON.parse(saved) : readyToRunSessions;
    } catch {
      return readyToRunSessions;
    }
  }

  saveGroupSession(session: GroupSession): void {
    const list = this.getSavedSessions();
    const index = list.findIndex((s) => s.id === session.id);
    if (index >= 0) {
      list[index] = session;
    } else {
      list.unshift(session);
    }
    try {
      localStorage.setItem(STORAGE_KEYS.SAVED_SESSIONS, JSON.stringify(list));
    } catch (e) {
      console.warn('Error saving session:', e);
    }
  }

  saveSessionFeedback(sessionId: string, rating: 'great' | 'good' | 'not_for_group', notes: string): void {
    try {
      const allFeedback = JSON.parse(localStorage.getItem(STORAGE_KEYS.SESSION_FEEDBACK) || '[]');
      allFeedback.unshift({
        sessionId,
        rating,
        notes,
        submittedAt: new Date().toISOString()
      });
      localStorage.setItem(STORAGE_KEYS.SESSION_FEEDBACK, JSON.stringify(allFeedback));
    } catch (e) {
      console.warn('Error saving feedback:', e);
    }
  }

  getAchievements(): AchievementBadge[] {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ACHIEVEMENTS);
      return saved ? JSON.parse(saved) : defaultAchievements;
    } catch {
      return defaultAchievements;
    }
  }
}

export const storage = new StorageService();
