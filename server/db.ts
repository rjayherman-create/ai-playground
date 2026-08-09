import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pg;

export interface ContentLibraryItem {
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
  createdAt?: string;
  updatedAt?: string;
}

let pool: pg.Pool | null = null;
let isConnected = false;

// In-memory fallback repository if PostgreSQL is not provisioned yet
const inMemoryStore: {
  contentLibrary: ContentLibraryItem[];
  creations: any[];
  vaultPhotos: any[];
  scrapbooks: any[];
  podcasts: any[];
  sessions: any[];
  users: any[];
} = {
  contentLibrary: [],
  creations: [],
  vaultPhotos: [],
  scrapbooks: [],
  podcasts: [],
  sessions: [],
  users: []
};

export const getDbStatus = () => ({
  type: isConnected ? 'postgresql' : 'in-memory-fallback',
  isConnected,
  databaseUrlConfigured: !!process.env.DATABASE_URL,
  itemCounts: {
    contentLibrary: inMemoryStore.contentLibrary.length,
    creations: inMemoryStore.creations.length,
    vaultPhotos: inMemoryStore.vaultPhotos.length,
    scrapbooks: inMemoryStore.scrapbooks.length,
    podcasts: inMemoryStore.podcasts.length,
    sessions: inMemoryStore.sessions.length
  }
});

// Seed default initial content library
const defaultContentSeed: ContentLibraryItem[] = [
  {
    id: 'tv-1',
    contentType: 'tv_show',
    title: 'The Beverly Hillbillies — The Clampetts Strike Oil',
    category: 'comedy',
    decade: '1960s',
    mediaUrl: 'https://www.youtube-nocookie.com/embed/5T2oE0c-1dA?autoplay=1',
    thumbnailUrl: 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=1200&auto=format&fit=crop&q=80',
    description: 'Jed Clampett accidentally strikes oil while hunting, turning the mountain family into multi-millionaires moving to Beverly Hills.',
    metadata: {
      year: '1962',
      stars: 'Buddy Ebsen, Irene Ryan & Donna Douglas',
      discussionQuestion: 'Who was your favorite character — Jed, Granny with her skillet, Jethro, or Elly May and her critters?',
      trivia: 'The Beverly Hillbillies was watched by over 60 million Americans every Wednesday night in 1963.'
    },
    isFeatured: true
  },
  {
    id: 'tv-2',
    contentType: 'tv_show',
    title: 'What’s My Line? — Celebrity Mystery Guest',
    category: 'gameshow',
    decade: '1950s',
    mediaUrl: 'https://www.youtube-nocookie.com/embed/q_2Qp1LwGvU?autoplay=1',
    thumbnailUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1200&auto=format&fit=crop&q=80',
    description: 'Blindfolded celebrity panellists ask clever yes-or-no questions to guess mystery guests.',
    metadata: {
      year: '1958',
      stars: 'John Daly, Bennett Cerf, Arlene Francis & Dorothy Kilgallen',
      discussionQuestion: 'Could you guess the occupation before Bennett Cerf or Arlene Francis?',
      trivia: 'What’s My Line ran for 17 consecutive years on Sunday nights and won three Emmy Awards.'
    },
    isFeatured: true
  },
  {
    id: 'tv-4',
    contentType: 'tv_show',
    title: 'Charade (1963) — Audrey Hepburn & Cary Grant',
    category: 'cinema',
    decade: '1960s',
    mediaUrl: 'https://www.youtube-nocookie.com/embed/yQhTjS6sA38?autoplay=1',
    thumbnailUrl: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1200&auto=format&fit=crop&q=80',
    description: 'A glamorous, witty mystery thriller set in Paris with Henry Mancini’s Oscar-nominated score.',
    metadata: {
      year: '1963',
      stars: 'Audrey Hepburn, Cary Grant & Walter Matthau',
      discussionQuestion: 'Audrey Hepburn and Cary Grant made Paris look so elegant — what was your favorite scene?',
      trivia: 'Cary Grant was initially worried about the age difference, so Audrey’s character was written to pursue him instead!'
    },
    isFeatured: true
  },
  {
    id: 'music-1',
    contentType: 'music_track',
    title: 'My Girl',
    category: 'Motown & Soul',
    decade: '1960s',
    mediaUrl: 'https://cdn.pixabay.com/download/audio/2022/01/18/audio_d0a13f69d2.mp3',
    thumbnailUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&auto=format&fit=crop&q=80',
    description: 'The Temptations’ legendary 1965 Billboard #1 anthem written by Smokey Robinson.',
    metadata: {
      artist: 'The Temptations (1965)',
      lyrics: [
        'I’ve got sunshine on a cloudy day',
        'When it’s cold outside, I’ve got the month of May',
        'I guess you’d say, what can make me feel this way?',
        'My girl, talking ’bout my girl!'
      ],
      lyricChallenge: {
        prompt: '“I’ve got sunshine on a cloudy day, when it’s cold outside...”',
        missingWords: '“I’ve got the month of May!”'
      }
    },
    isFeatured: true
  },
  {
    id: 'music-2',
    contentType: 'music_track',
    title: 'Fly Me to the Moon',
    category: 'The Great American Songbook',
    decade: '1960s',
    mediaUrl: 'https://cdn.pixabay.com/download/audio/2022/01/18/audio_d0a13f69d2.mp3',
    thumbnailUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1200&auto=format&fit=crop&q=80',
    description: 'Frank Sinatra with Count Basie, famously played on the Apollo 11 lunar mission.',
    metadata: {
      artist: 'Frank Sinatra with Count Basie (1964)',
      lyrics: [
        'Fly me to the moon, let me play among the stars',
        'Let me see what spring is like on Jupiter and Mars',
        'In other words, hold my hand',
        'In other words, baby, kiss me!'
      ]
    },
    isFeatured: true
  },
  {
    id: 'art-1',
    contentType: 'ai_image',
    title: '1957 Turquoise Chevrolet Bel Air Convertible',
    category: 'Vintage Nostalgia',
    decade: '1950s',
    mediaUrl: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1600&auto=format&fit=crop&q=85',
    thumbnailUrl: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&auto=format&fit=crop&q=85',
    description: 'Iconic 1957 cruiser parked along a sunny seaside boardwalk.',
    metadata: {
      prompt: '1957 turquoise Chevy Bel Air convertible on coastal boulevard, golden hour, kodachrome 1950s',
      conversationStarter: 'What was your very first car, or what color car did you always dream of driving?'
    },
    isFeatured: true
  },
  {
    id: 'art-2',
    contentType: 'ai_image',
    title: 'Apollo 11 Saturn V Launch Pad — July 16, 1969',
    category: 'American History',
    decade: '1960s',
    mediaUrl: 'https://images.unsplash.com/photo-1517976487507-5b6511d18408?w=1600&auto=format&fit=crop&q=85',
    thumbnailUrl: 'https://images.unsplash.com/photo-1517976487507-5b6511d18408?w=800&auto=format&fit=crop&q=85',
    description: '363-foot tall Saturn V rocket ready to carry Neil Armstrong, Buzz Aldrin, and Michael Collins to the Moon.',
    metadata: {
      conversationStarter: 'Where were you when you watched Walter Cronkite broadcast the 1969 Apollo Moon landing?'
    },
    isFeatured: true
  },
  {
    id: 'game-bingo-1',
    contentType: 'game',
    title: 'Golden 75-Ball Bingo Hall & Voice Caller',
    category: 'Interactive Games',
    decade: 'All',
    mediaUrl: '',
    thumbnailUrl: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=800&auto=format&fit=crop&q=80',
    description: '75-ball electronic flashboard with classic British/American rhyming caller nicknames and dauber cards.',
    metadata: {
      gameType: 'bingo',
      rhymes: {
        'B-1': "Kelly's Eye, number 1!",
        'B-4': 'Knock at the door, number 4!',
        'B-7': 'Lucky 7!',
        'B-11': 'Legs eleven, number 11!',
        'I-16': 'Sweet sixteen, number 16!',
        'I-21': 'Key of the door, number 21!',
        'I-22': 'Two little ducks, 22!',
        'N-33': 'Dirty knee, 33!',
        'G-55': 'Snakes alive, 55!',
        'G-57': 'Heinz 57 varieties!',
        'O-66': 'Clickety click, 66!',
        'O-75': 'Top of the shop, 75!'
      }
    },
    isFeatured: true
  },
  {
    id: 'prog-1',
    contentType: 'printable_program',
    title: '1950s & 1960s Nostalgia Word Search & Crosswords (PDF)',
    category: 'Printable Activity Press',
    decade: '1950s-1960s',
    mediaUrl: '',
    thumbnailUrl: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=800&auto=format&fit=crop&q=80',
    description: 'Large-print 12x12 word searches, 5x5 classic cinema crosswords, and quiz packets.',
    metadata: {
      wordList: ['JUKEBOX', 'CHEVY', 'MOTOWN', 'SOCKHOP', 'DRIVEIN', 'SODA', 'LUCY', 'ELVIS', 'BEATLES', 'APOLLO']
    },
    isFeatured: true
  }
];

export async function initializeDatabase() {
  inMemoryStore.contentLibrary = [...defaultContentSeed];

  const dbUrl = process.env.DATABASE_URL;
  if (!dbUrl) {
    console.log('ℹ️ DATABASE_URL not set. Running in resilient In-Memory + Local Persistence mode.');
    return;
  }

  try {
    const isCloudDb = dbUrl.includes('railway') || dbUrl.includes('neon') || dbUrl.includes('supabase') || dbUrl.includes('render');
    pool = new Pool({
      connectionString: dbUrl,
      ssl: isCloudDb ? { rejectUnauthorized: false } : undefined,
      max: 10,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 5000,
    });

    const client = await pool.connect();
    isConnected = true;
    console.log('✅ Connected to PostgreSQL Database successfully.');

    // 1. Create Tables
    await client.query(`
      CREATE TABLE IF NOT EXISTS content_library_items (
        id VARCHAR(120) PRIMARY KEY,
        content_type VARCHAR(50) NOT NULL,
        title VARCHAR(255) NOT NULL,
        category VARCHAR(100),
        decade VARCHAR(50),
        media_url TEXT,
        thumbnail_url TEXT,
        description TEXT,
        metadata JSONB DEFAULT '{}'::jsonb,
        is_featured BOOLEAN DEFAULT false,
        created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS users (
        id VARCHAR(120) PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255),
        role VARCHAR(50) DEFAULT 'senior',
        account_type VARCHAR(50) DEFAULT 'individual',
        organization_id VARCHAR(120),
        settings JSONB DEFAULT '{}'::jsonb,
        favorites JSONB DEFAULT '[]'::jsonb,
        created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS organizations (
        id VARCHAR(120) PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        location VARCHAR(255),
        plan VARCHAR(50) DEFAULT 'activity_director',
        member_count INT DEFAULT 1,
        owner_id VARCHAR(120),
        created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS creations (
        id VARCHAR(120) PRIMARY KEY,
        user_id VARCHAR(120),
        activity_type VARCHAR(50),
        title VARCHAR(255),
        content TEXT,
        image_url TEXT,
        audio_url TEXT,
        is_favorite BOOLEAN DEFAULT false,
        tags JSONB DEFAULT '[]'::jsonb,
        created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS vault_photos (
        id VARCHAR(120) PRIMARY KEY,
        user_id VARCHAR(120),
        image_url TEXT NOT NULL,
        caption TEXT,
        sender_name VARCHAR(100),
        sender_relation VARCHAR(100),
        location VARCHAR(100),
        date_sent VARCHAR(100),
        audio_transcription TEXT,
        audio_url TEXT,
        is_favorite BOOLEAN DEFAULT false,
        ai_enhanced_story TEXT,
        in_scrapbook BOOLEAN DEFAULT false,
        created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS scrapbooks (
        id VARCHAR(120) PRIMARY KEY,
        user_id VARCHAR(120),
        title VARCHAR(255) NOT NULL,
        theme VARCHAR(100),
        photo_ids JSONB DEFAULT '[]'::jsonb,
        photos JSONB DEFAULT '[]'::jsonb,
        story_text TEXT,
        original_voice_note TEXT,
        stickers JSONB DEFAULT '[]'::jsonb,
        created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS wisdom_podcasts (
        id VARCHAR(120) PRIMARY KEY,
        resident_name VARCHAR(100),
        title VARCHAR(255) NOT NULL,
        topic VARCHAR(100),
        advice_points JSONB DEFAULT '[]'::jsonb,
        audio_url TEXT,
        transcript TEXT,
        created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS director_sessions (
        id VARCHAR(120) PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        theme VARCHAR(100),
        activities JSONB DEFAULT '[]'::jsonb,
        scheduled_date VARCHAR(100),
        attendance_count INT DEFAULT 0,
        status VARCHAR(50) DEFAULT 'draft',
        notes TEXT,
        created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // 2. Check if content library is empty; if so, seed default items
    const countRes = await client.query('SELECT COUNT(*) FROM content_library_items');
    if (parseInt(countRes.rows[0].count, 10) === 0) {
      console.log('🌱 Seeding default Content Library into PostgreSQL...');
      for (const item of defaultContentSeed) {
        await client.query(
          `INSERT INTO content_library_items (id, content_type, title, category, decade, media_url, thumbnail_url, description, metadata, is_featured)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
           ON CONFLICT (id) DO NOTHING`,
          [
            item.id,
            item.contentType,
            item.title,
            item.category,
            item.decade,
            item.mediaUrl,
            item.thumbnailUrl,
            item.description,
            JSON.stringify(item.metadata),
            item.isFeatured
          ]
        );
      }
      console.log('✅ Content Library seeded successfully.');
    }

    client.release();
  } catch (err: any) {
    console.error('⚠️ PostgreSQL Connection Error:', err.message);
    isConnected = false;
  }
}

// -------------------------------------------------------------
// Database Query Handlers with In-Memory Fallback
// -------------------------------------------------------------

export const dbService = {
  // Content Library Items
  async getContentLibrary(type?: string, decade?: string, search?: string): Promise<ContentLibraryItem[]> {
    if (pool && isConnected) {
      try {
        let query = 'SELECT * FROM content_library_items WHERE 1=1';
        const params: any[] = [];
        if (type && type !== 'all') {
          params.push(type);
          query += ` AND content_type = $${params.length}`;
        }
        if (decade && decade !== 'all') {
          params.push(decade);
          query += ` AND (decade = $${params.length} OR decade = 'All')`;
        }
        if (search) {
          params.push(`%${search}%`);
          query += ` AND (title ILIKE $${params.length} OR description ILIKE $${params.length})`;
        }
        query += ' ORDER BY is_featured DESC, created_at DESC';

        const res = await pool.query(query, params);
        return res.rows.map((r) => ({
          id: r.id,
          contentType: r.content_type,
          title: r.title,
          category: r.category,
          decade: r.decade,
          mediaUrl: r.media_url,
          thumbnailUrl: r.thumbnail_url,
          description: r.description,
          metadata: r.metadata || {},
          isFeatured: r.is_featured,
          createdAt: r.created_at,
          updatedAt: r.updated_at
        }));
      } catch (e) {
        console.error('Error fetching content library from DB:', e);
      }
    }

    // Fallback
    return inMemoryStore.contentLibrary.filter((item) => {
      if (type && type !== 'all' && item.contentType !== type) return false;
      if (decade && decade !== 'all' && item.decade !== decade && item.decade !== 'All') return false;
      if (search && !item.title.toLowerCase().includes(search.toLowerCase()) && !item.description.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
  },

  async addContentLibraryItem(item: ContentLibraryItem): Promise<ContentLibraryItem> {
    const fullItem = {
      ...item,
      id: item.id || `item-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    if (pool && isConnected) {
      try {
        await pool.query(
          `INSERT INTO content_library_items (id, content_type, title, category, decade, media_url, thumbnail_url, description, metadata, is_featured)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
           ON CONFLICT (id) DO UPDATE SET
             title = EXCLUDED.title,
             category = EXCLUDED.category,
             decade = EXCLUDED.decade,
             media_url = EXCLUDED.media_url,
             thumbnail_url = EXCLUDED.thumbnail_url,
             description = EXCLUDED.description,
             metadata = EXCLUDED.metadata,
             is_featured = EXCLUDED.is_featured,
             updated_at = CURRENT_TIMESTAMP`,
          [
            fullItem.id,
            fullItem.contentType,
            fullItem.title,
            fullItem.category,
            fullItem.decade,
            fullItem.mediaUrl,
            fullItem.thumbnailUrl,
            fullItem.description,
            JSON.stringify(fullItem.metadata || {}),
            fullItem.isFeatured || false
          ]
        );
        return fullItem;
      } catch (e) {
        console.error('Error inserting content library item into DB:', e);
      }
    }

    inMemoryStore.contentLibrary = [fullItem, ...inMemoryStore.contentLibrary.filter((i) => i.id !== fullItem.id)];
    return fullItem;
  },

  async deleteContentLibraryItem(id: string): Promise<boolean> {
    if (pool && isConnected) {
      try {
        await pool.query('DELETE FROM content_library_items WHERE id = $1', [id]);
        return true;
      } catch (e) {
        console.error('Error deleting from DB:', e);
      }
    }
    inMemoryStore.contentLibrary = inMemoryStore.contentLibrary.filter((i) => i.id !== id);
    return true;
  },

  // Creations
  async getCreations(userId?: string) {
    if (pool && isConnected) {
      try {
        const query = userId ? 'SELECT * FROM creations WHERE user_id = $1 ORDER BY created_at DESC' : 'SELECT * FROM creations ORDER BY created_at DESC';
        const res = await pool.query(query, userId ? [userId] : []);
        return res.rows;
      } catch (e) {}
    }
    return inMemoryStore.creations;
  },

  async saveCreation(creation: any) {
    const item = { ...creation, id: creation.id || `c-${Date.now()}` };
    if (pool && isConnected) {
      try {
        await pool.query(
          `INSERT INTO creations (id, user_id, activity_type, title, content, image_url, audio_url, is_favorite, tags)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
          [item.id, item.userId, item.activityType, item.title, item.content, item.imageUrl, item.audioUrl, item.isFavorite || false, JSON.stringify(item.tags || [])]
        );
        return item;
      } catch (e) {}
    }
    inMemoryStore.creations.unshift(item);
    return item;
  },

  // Vault Photos
  async getVaultPhotos(userId?: string) {
    if (pool && isConnected) {
      try {
        const query = userId ? 'SELECT * FROM vault_photos WHERE user_id = $1 ORDER BY created_at DESC' : 'SELECT * FROM vault_photos ORDER BY created_at DESC';
        const res = await pool.query(query, userId ? [userId] : []);
        return res.rows;
      } catch (e) {}
    }
    return inMemoryStore.vaultPhotos;
  },

  async saveVaultPhoto(photo: any) {
    const item = { ...photo, id: photo.id || `aura-${Date.now()}` };
    if (pool && isConnected) {
      try {
        await pool.query(
          `INSERT INTO vault_photos (id, user_id, image_url, caption, sender_name, sender_relation, location, date_sent, audio_transcription, audio_url, is_favorite, ai_enhanced_story, in_scrapbook)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)`,
          [item.id, item.userId, item.imageUrl, item.caption, item.senderName, item.senderRelation, item.location, item.dateSent, item.audioTranscription, item.audioUrl, item.isFavorite || false, item.aiEnhancedStory, item.inScrapbook || false]
        );
        return item;
      } catch (e) {}
    }
    inMemoryStore.vaultPhotos.unshift(item);
    return item;
  }
};
