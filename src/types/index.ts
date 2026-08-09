export type FontSizeOption = 'normal' | 'large' | 'extra-large';

export interface AccessibilitySettings {
  fontSize: FontSizeOption;
  highContrast: boolean;
  warmSepia?: boolean;
  isTvMode?: boolean;
  readAloud: boolean;
  captions: boolean;
  reduceMotion: boolean;
  speechRate: number; // 0.8 to 1.2
}

export type UserRole = 'director' | 'home_health' | 'individual' | 'family' | 'admin' | 'owner' | 'staff';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  accountType: 'director' | 'home_health' | 'individual';
  organizationId?: string;
  organizationName?: string;
  // Specific to Home Healthcare Agency
  homeHealthAgency?: {
    agencyName: string;
    careFocus: string[]; // e.g. ['Dementia & Memory', 'Companion Enrichment', 'Seated Movement & Fall Prevention']
    clientCount: number;
    caregiverStaffCount: number;
    clientNotes?: string;
  };
  avatar?: string;
  settings: AccessibilitySettings;
  favorites: string[];
  createdAt: string;
}

export interface Organization {
  id: string;
  name: string;
  location: string;
  plan: 'free' | 'family_plus' | 'activity_director' | 'home_health' | 'community' | 'enterprise';
  memberCount: number;
  ownerId: string;
  createdAt: string;
}

export type ActivityCategory =
  | 'trivia'
  | 'memories'
  | 'create'
  | 'games'
  | 'explore'
  | 'food'
  | 'hobbies'
  | 'family'
  | 'learning'
  | 'tech_help'
  | 'safety'
  | 'aura_frame'
  | 'scrapbook'
  | 'exercise'
  | 'home_care';

export type ActivityAudience = 'individual' | 'family' | 'group' | 'home_care' | 'all';
export type ActivityDifficulty = 'relaxed' | 'standard' | 'challenging';

export interface ActivityStep {
  id: string;
  title: string;
  promptQuestion: string;
  speakHint?: string;
  inputType: 'choice' | 'text' | 'voice' | 'photo' | 'multi-choice' | 'number';
  choices?: { label: string; value: string; icon?: string; description?: string }[];
  placeholder?: string;
  exampleAnswers?: string[];
  fieldKey: string;
}

export interface ActivityDefinition {
  id: string;
  slug: string;
  title: string;
  category: ActivityCategory;
  categoryLabel: string;
  description: string;
  icon: string;
  estimatedMinutes: number;
  audience: ActivityAudience;
  groupCompatible: boolean;
  difficulty: ActivityDifficulty;
  steps: ActivityStep[];
  aiPromptTemplate: string;
  outputType: 'story' | 'image' | 'trivia_session' | 'memory_card' | 'recipe' | 'travel_guide' | 'scam_report' | 'poem' | 'card' | 'scrapbook';
  safetyGuidance?: string;
  saveCapability: boolean;
  printCapability: boolean;
  sampleResult?: any;
  featured?: boolean;
}

export interface GroupSessionStep {
  id: string;
  type: 'welcome' | 'reminiscence' | 'trivia' | 'trivia_question' | 'music_challenge' | 'group_creation' | 'travel_stop' | 'closing' | 'chair_stretch';
  title: string;
  durationMinutes: number;
  instructions: string;
  promptText: string;
  triviaQuestion?: {
    question: string;
    options: string[];
    correctAnswerIndex: number;
    explanation: string;
    historicalNugget: string;
  };
  reminiscencePrompt?: {
    decade: string;
    primaryQuestion: string;
    followUpQuestions: string[];
    sampleStory: string;
  };
  groupCreativePrompt?: {
    activityTitle: string;
    fields: { label: string; placeholder: string; defaultOption: string }[];
    generatedStoryOrImage?: string;
  };
  completed?: boolean;
}

export interface GroupSession {
  id: string;
  title: string;
  theme: string;
  decade?: string;
  totalMinutes: number;
  currentStepIndex: number;
  steps: GroupSessionStep[];
  status: 'planning' | 'in_progress' | 'completed';
  difficulty: ActivityDifficulty;
  directorNotes?: string;
  rating?: 'great' | 'good' | 'not_for_group';
  organizationId?: string;
  createdAt: string;
  completedAt?: string;
}

export interface CreationItem {
  id: string;
  type: 'story' | 'image' | 'memory' | 'recipe' | 'trip' | 'trivia' | 'card' | 'safety_scan' | 'scrapbook' | 'home_care_note';
  title: string;
  category: ActivityCategory;
  originalTranscript?: string;
  polishedContent?: string;
  imageUrl?: string;
  imagePrompt?: string;
  recipeData?: {
    servings: string;
    prepTime: string;
    cookTime: string;
    sourcePerson: string;
    story: string;
    ingredients: string[];
    directions: string[];
    familyNotes: string;
  };
  scrapbookData?: ScrapbookPage;
  metadata?: Record<string, any>;
  isFavorite: boolean;
  isShared: boolean;
  createdAt: string;
  updatedAt?: string;
}

export interface HeirloomPhoto {
  id: string;
  imageUrl: string;
  caption: string;
  senderName: string;
  senderRelation: string;
  location?: string;
  dateSent: string;
  audioVoiceNoteUrl?: string;
  audioTranscription?: string;
  isFavorite: boolean;
  aiEnhancedStory?: string;
  inScrapbook?: boolean;
}

export type AuraPhoto = HeirloomPhoto;

export type ScrapbookTheme = 'vintage_parchment' | 'golden_heritage' | 'spring_garden' | 'polaroid_1960' | 'ocean_breeze';

export interface ScrapbookSticker {
  id: string;
  type: 'text_note' | 'ai_quote' | 'washi_tape' | 'flower' | 'stamp' | 'badge' | 'heart';
  content: string;
  xPercent: number;
  yPercent: number;
  rotation: number;
}

export interface ScrapbookPage {
  id: string;
  title: string;
  theme: ScrapbookTheme;
  photoIds: string[];
  photos: AuraPhoto[];
  storyText: string;
  originalVoiceNote?: string;
  stickers: ScrapbookSticker[];
  dateCreated: string;
}

export interface ScheduledActivity {
  id: string;
  dayOfWeek: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';
  dateStr?: string;
  timeSlot: string;
  title: string;
  category: ActivityCategory;
  durationMinutes: number;
  isRecurring: boolean;
  notes?: string;
  activitySlug?: string;
}

export interface AchievementBadge {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
  category: string;
}

export interface IntroVideoLesson {
  id: number;
  number: number;
  title: string;
  subtitle: string;
  duration: string;
  description: string;
  videoThumb: string;
  transcript: string[];
  takeaways: string[];
  immediateActivitySlug: string;
  immediateActivityTitle: string;
}

export interface ScamSignal {
  category: string;
  detail: string;
  severity: 'low' | 'medium' | 'high';
  icon: string;
}

export interface ScamReport {
  id: string;
  safetyLevel: 'no_obvious_signs' | 'suspicious' | 'high_risk';
  safetyHeadline: string;
  scannedText: string;
  noticedSignals: ScamSignal[];
  whatToNext: string[];
  safetyRules: string[];
  createdAt: string;
}
