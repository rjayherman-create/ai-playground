import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { initializeDatabase, dbService, getDbStatus } from './db.js';
import { storageBucketService, uploadMiddleware } from './storageBucket.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Initialize PostgreSQL and Database Schemas on Startup
initializeDatabase();

// -------------------------------------------------------------
// 1. Health & Diagnostic Endpoints
// -------------------------------------------------------------
app.get('/api/health', (req: Request, res: Response) => {
  res.json({
    status: 'ok',
    appName: 'AI Playground',
    version: '1.0.0',
    tagline: 'Discover. Create. Remember. Play.',
    environment: process.env.NODE_ENV || 'development',
    database: getDbStatus(),
    storage: storageBucketService.getStorageStatus()
  });
});

app.get('/api/db/health', (req: Request, res: Response) => {
  res.json(getDbStatus());
});

// -------------------------------------------------------------
// 2. Master Content Library Endpoints (TV Shows, AI Art, Games, Music, Programs)
// -------------------------------------------------------------
app.get('/api/db/content-library', async (req: Request, res: Response) => {
  try {
    const { type, decade, search } = req.query;
    const items = await dbService.getContentLibrary(
      type as string | undefined,
      decade as string | undefined,
      search as string | undefined
    );
    res.json({ success: true, count: items.length, items });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.post('/api/db/content-library', async (req: Request, res: Response) => {
  try {
    const item = req.body;
    if (!item.title || !item.contentType) {
      return res.status(400).json({ success: false, error: 'title and contentType are required' });
    }
    const saved = await dbService.addContentLibraryItem(item);
    res.json({ success: true, item: saved });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.delete('/api/db/content-library/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const deleted = await dbService.deleteContentLibraryItem(id);
    res.json({ success: deleted });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// -------------------------------------------------------------
// 3. Object Storage Bucket Endpoints (Music, Audio, Pictures, Programs)
// -------------------------------------------------------------
app.post('/api/storage/upload', uploadMiddleware.single('file'), async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, error: 'No file attached in multipart form' });
    }

    const folder = (req.body.folder as 'music' | 'pictures' | 'programs' | 'misc') || 'misc';
    const result = await storageBucketService.saveFile(
      req.file.buffer,
      req.file.originalname,
      req.file.mimetype,
      folder
    );

    res.json({
      success: true,
      fileKey: result.fileKey,
      url: result.url,
      originalName: result.originalName,
      mimeType: result.mimeType,
      size: result.size,
      driver: result.driver
    });
  } catch (error: any) {
    console.error('Storage upload error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/api/storage/files/:key', async (req: Request, res: Response) => {
  try {
    const fileKey = req.params.key;
    const localPath = await storageBucketService.getLocalFilePath(fileKey);
    if (localPath) {
      return res.sendFile(localPath);
    }
    res.status(404).json({ error: 'File not found' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// -------------------------------------------------------------
// 4. User Creations & Heirloom Photos DB Endpoints
// -------------------------------------------------------------
app.get('/api/db/creations', async (req: Request, res: Response) => {
  const userId = req.query.userId as string | undefined;
  const items = await dbService.getCreations(userId);
  res.json({ success: true, items });
});

app.post('/api/db/creations', async (req: Request, res: Response) => {
  const saved = await dbService.saveCreation(req.body);
  res.json({ success: true, item: saved });
});

app.get('/api/db/photos', async (req: Request, res: Response) => {
  const userId = req.query.userId as string | undefined;
  const items = await dbService.getVaultPhotos(userId);
  res.json({ success: true, items });
});

app.post('/api/db/photos', async (req: Request, res: Response) => {
  const saved = await dbService.saveVaultPhoto(req.body);
  res.json({ success: true, item: saved });
});

// -------------------------------------------------------------
// 5. AI Text & Voice Generation Endpoints
// -------------------------------------------------------------
app.post('/api/ai/generate-text', async (req: Request, res: Response) => {
  try {
    const { prompt, context } = req.body;
    const apiKey = process.env.OPENAI_API_KEY || process.env.GEMINI_API_KEY;

    if (apiKey && process.env.OPENAI_API_KEY) {
      const aiRes = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            {
              role: 'system',
              content: 'You are the gentle, warm, and highly engaging voice of AI Playground. You communicate with older adults, families, and activity directors in clear, friendly English without technical jargon.'
            },
            { role: 'user', content: prompt }
          ],
          temperature: 0.7,
          max_tokens: 800
        })
      });

      if (aiRes.ok) {
        const data = await aiRes.json();
        const generated = data.choices?.[0]?.message?.content;
        if (generated) {
          return res.json({ text: generated });
        }
      }
    }

    if (process.env.GEMINI_API_KEY) {
      const geminiRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: `You are the gentle, warm, and highly engaging voice of AI Playground for older adults, senior communities, and families. Communicate in clear, respectful, friendly English. Answer: ${prompt}`
                  }
                ]
              }
            ]
          })
        }
      );

      if (geminiRes.ok) {
        const geminiData = await geminiRes.json();
        const geminiText = geminiData.candidates?.[0]?.content?.parts?.[0]?.text;
        if (geminiText) {
          return res.json({ text: geminiText });
        }
      }
    }

    const reply = `Here is what AI Playground created for you:
${prompt.includes('recipe') ? 'A treasured family heirloom recipe organized with love, warmth, and step-by-step directions.' : 'A wonderful story and memory to share with your family and community.'}
Computers and AI are here to make your life more fun, creative, and memorable every single day!`;

    res.json({ text: reply });
  } catch (error) {
    console.error('Text generation error:', error);
    res.json({
      text: "Something didn't work. That's okay! We can easily try again.",
      status: 'graceful_fallback'
    });
  }
});

app.post('/api/voice/tts', async (req: Request, res: Response) => {
  try {
    const { text, voiceId } = req.body;
    const elevenKey = process.env.ELEVENLABS_API_KEY;

    if (elevenKey) {
      const selectedVoice = voiceId || '21m00Tcm4TlvDq8ikWAM';
      const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${selectedVoice}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'xi-api-key': elevenKey
        },
        body: JSON.stringify({
          text,
          model_id: 'eleven_monolingual_v1',
          voice_settings: {
            stability: 0.75,
            similarity_boost: 0.85
          }
        })
      });

      if (response.ok) {
        const audioBuffer = await response.arrayBuffer();
        res.set({
          'Content-Type': 'audio/mpeg',
          'Content-Length': audioBuffer.byteLength
        });
        return res.send(Buffer.from(audioBuffer));
      }
    }

    res.status(200).json({ status: 'use_client_speech' });
  } catch (e) {
    res.status(200).json({ status: 'use_client_speech' });
  }
});

// -------------------------------------------------------------
// 6. Production Static Assets & SPA Routing
// -------------------------------------------------------------
const distPath = path.join(process.cwd(), 'dist');
app.use(express.static(distPath));

app.get('*', (req: Request, res: Response) => {
  if (req.path.startsWith('/api')) {
    return res.status(404).json({ error: 'API endpoint not found' });
  }
  const indexPath = path.join(distPath, 'index.html');
  res.sendFile(indexPath);
});

app.listen(PORT, () => {
  console.log(`🚀 AI Playground Server running on port ${PORT}`);
  console.log(`🌐 Live app: http://localhost:${PORT}`);
});
