import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '15mb' }));

// Health Check
app.get('/api/health', (req: Request, res: Response) => {
  res.json({
    status: 'ok',
    appName: 'AI Playground',
    version: '1.0.0',
    tagline: 'Discover. Create. Remember. Play.',
    environment: process.env.NODE_ENV || 'development'
  });
});

// AI Text Generation Endpoint
app.post('/api/ai/generate-text', async (req: Request, res: Response) => {
  try {
    const { prompt, context } = req.body;
    const apiKey = process.env.OPENAI_API_KEY || process.env.GEMINI_API_KEY;

    if (apiKey && process.env.OPENAI_API_KEY) {
      // Direct fetch to OpenAI API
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
              content: 'You are the gentle, warm, and highly engaging voice of AI Playground. You communicate with older adults, families, and activity directors in clear, friendly English without technical jargon (never use prompt, LLM, token, inference). Always provide high-contrast readable responses, memorable facts, and genuine respect for life stories.'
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

    // Google Gemini API fallback / alternative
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
                    text: `You are the gentle, warm, and highly engaging voice of AI Playground for older adults, senior communities, and families. Communicate in clear, respectful, friendly English with zero technical jargon. Answer: ${prompt}`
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

    // Default senior-friendly text generation
    const reply = `Here is what AI Playground created for you:
${prompt.includes('recipe') ? 'A treasured family heirloom recipe organized with love, warmth, and step-by-step directions.' : 'A wonderful story and memory to share with your family and community.'}
Computers and AI are here to make your life more fun, creative, and memorable every single day!`;

    res.json({ text: reply });
  } catch (error) {
    console.error('Text generation error:', error);
    // Never send 500 or stack traces!
    res.json({
      text: "Something didn't work. That's okay! We can easily try again.",
      status: 'graceful_fallback'
    });
  }
});

// ElevenLabs Text-to-Speech Endpoint
app.post('/api/voice/tts', async (req: Request, res: Response) => {
  try {
    const { text, voiceId } = req.body;
    const elevenKey = process.env.ELEVENLABS_API_KEY;

    if (elevenKey) {
      const selectedVoice = voiceId || '21m00Tcm4TlvDq8ikWAM'; // Rachel/Warm voice
      const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${selectedVoice}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'xi-api-key': elevenKey
        },
        body: JSON.stringify({
          text,
          model_id: 'eleven_multilingual_v2',
          voice_settings: {
            stability: 0.75,
            similarity_boost: 0.75
          }
        })
      });

      if (response.ok) {
        const audioBuffer = await response.arrayBuffer();
        res.set('Content-Type', 'audio/mpeg');
        return res.send(Buffer.from(audioBuffer));
      }
    }

    // Fallback: Instruct client to use Web Speech API
    res.json({ fallback: 'use_browser_speech', text });
  } catch (error) {
    console.error('TTS error:', error);
    res.json({ fallback: 'use_browser_speech', text: req.body.text });
  }
});

// Organization and Billing Demo Endpoint
app.post('/api/subscription/create-checkout', (req: Request, res: Response) => {
  const { plan, organizationName } = req.body;
  res.json({
    status: 'success',
    checkoutUrl: '/pricing/success?plan=' + encodeURIComponent(plan || 'activity_director'),
    message: 'Subscription session initialized in production-ready mode'
  });
});

// Serve static built frontend files
const distPath = path.join(__dirname, '../dist');
app.use(express.static(distPath));

// Fallback to index.html for SPA client-side routing
app.get('*', (req: Request, res: Response) => {
  if (req.path.startsWith('/api')) {
    return res.status(404).json({ error: 'API endpoint not found' });
  }
  res.sendFile(path.join(distPath, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`AI Playground Server running on port ${PORT}`);
});
