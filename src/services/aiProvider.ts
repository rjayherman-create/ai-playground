import { ScamReport, ScamSignal } from '../types';

export interface AIProviderOptions {
  apiKey?: string;
  endpoint?: string;
  model?: string;
}

export class AIProviderService {
  private apiKey: string = '';

  constructor(options?: AIProviderOptions) {
    if (options?.apiKey) {
      this.apiKey = options.apiKey;
    }
  }

  // 1. Text Generation with Warm Senior-Friendly Tone
  async generateText(prompt: string, context?: string): Promise<string> {
    // If backend proxy is available, attempt network call
    try {
      const res = await fetch('/api/ai/generate-text', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, context }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.text) return data.text;
      }
    } catch (e) {
      // Fallback gracefully to smart client generation
    }

    return this.fallbackTextGenerator(prompt);
  }

  // 2. Structured JSON Generation
  async generateStructuredOutput<T = any>(prompt: string, schemaDescription: string): Promise<T> {
    try {
      const res = await fetch('/api/ai/generate-json', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, schemaDescription }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.result) return data.result as T;
      }
    } catch (e) {
      // Fallback
    }

    return this.fallbackStructuredGenerator(prompt) as T;
  }

  // 3. AI Art / Image Generation
  async generateImage(prompt: string, style: string = 'watercolor'): Promise<{ imageUrl: string; prompt: string; caption: string }> {
    try {
      const res = await fetch('/api/ai/generate-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, style }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.imageUrl) return data;
      }
    } catch (e) {
      // Fallback
    }

    // High Quality Dynamic SVG / Canvas generator representation
    const svgDataUrl = this.generateIllustratedArtSVG(prompt, style);
    return {
      imageUrl: svgDataUrl,
      prompt: prompt,
      caption: `AI Artwork in ${style.replace('_', ' ')} style: "${prompt.slice(0, 70)}..."`
    };
  }

  // 4. Scam Detective Analysis
  async analyzeScam(text: string): Promise<ScamReport> {
    const lower = text.toLowerCase();
    const signals: ScamSignal[] = [];
    let isHighRisk = false;
    let isSuspicious = false;

    // Check for urgency
    if (lower.includes('immediately') || lower.includes('urgent') || lower.includes('24 hours') || lower.includes('arrested') || lower.includes('right now') || lower.includes('act now') || lower.includes('suspended')) {
      signals.push({
        category: 'Extreme Urgency & Pressure',
        detail: 'The message tries to create panic or hurry you so you don\'t have time to stop and think.',
        severity: 'high',
        icon: '⚠️'
      });
      isSuspicious = true;
    }

    // Check for gift cards
    if (lower.includes('gift card') || lower.includes('apple card') || lower.includes('target card') || lower.includes('steam') || lower.includes('vanilla visa')) {
      signals.push({
        category: 'Gift Card Payment Request',
        detail: 'Asking for payment or bail in gift cards is a 100% guarantee of a scam. No legitimate company, court, or police ever takes gift cards.',
        severity: 'high',
        icon: '💳'
      });
      isHighRisk = true;
    }

    // Check for money / wire / crypto
    if (lower.includes('wire transfer') || lower.includes('bitcoin') || lower.includes('zelle') || lower.includes('send $') || lower.includes('bail') || lower.includes('ransom') || lower.includes('venmo')) {
      signals.push({
        category: 'Untraceable Money Request',
        detail: 'Requests to wire funds, use Bitcoin ATMs, or send non-refundable payments.',
        severity: 'high',
        icon: '💸'
      });
      isSuspicious = true;
    }

    // Check for secrecy
    if (lower.includes("don't tell") || lower.includes("dont tell mom") || lower.includes("keep this secret") || lower.includes("confidential")) {
      signals.push({
        category: 'Demand for Secrecy',
        detail: 'Telling you not to contact your family or children so no one can warn you.',
        severity: 'high',
        icon: '🤫'
      });
      isHighRisk = true;
    }

    // Check for private info / credentials
    if (lower.includes('ssn') || lower.includes('social security') || lower.includes('password') || lower.includes('bank account') || lower.includes('pin') || lower.includes('verification code') || lower.includes('passcode')) {
      signals.push({
        category: 'Sensitive Private Information Request',
        detail: 'Asks for passwords, Social Security numbers, or one-time codes that belong only to you.',
        severity: 'high',
        icon: '🔒'
      });
      isHighRisk = true;
    }

    // Check for suspicious link
    if (lower.includes('http') || lower.includes('.xyz') || lower.includes('bit.ly') || lower.includes('tinyurl') || lower.includes('click here') || lower.includes('verify your account')) {
      signals.push({
        category: 'Suspicious Link',
        detail: 'Contains a link that may lead to a spoofed fake website designed to steal your logins.',
        severity: 'medium',
        icon: '🔗'
      });
      isSuspicious = true;
    }

    let safetyLevel: 'no_obvious_signs' | 'suspicious' | 'high_risk' = 'no_obvious_signs';
    let safetyHeadline = 'NO OBVIOUS WARNING SIGNS FOUND';

    if (isHighRisk || signals.length >= 2) {
      safetyLevel = 'high_risk';
      safetyHeadline = 'THIS MAY BE SUSPICIOUS (HIGH RISK SIGNALS DETECTED)';
    } else if (isSuspicious || signals.length === 1) {
      safetyLevel = 'suspicious';
      safetyHeadline = 'THIS MAY BE SUSPICIOUS (PROCEED WITH CAUTION)';
    }

    if (signals.length === 0) {
      signals.push({
        category: 'General Assessment',
        detail: 'No typical high-pressure keywords, gift card demands, or secret money requests were detected in this excerpt.',
        severity: 'low',
        icon: 'ℹ️'
      });
    }

    return {
      id: `scam-report-${Date.now()}`,
      safetyLevel,
      safetyHeadline,
      scannedText: text,
      noticedSignals: signals,
      whatToNext: [
        '1. STOP and take a slow, deep breath. Do not click any links or send money.',
        '2. If someone claimed to be a grandchild or bank, HANG UP and call them directly on a phone number you already know in your contacts.',
        '3. NEVER purchase gift cards, crypto, or wire money based on an urgent text or call.',
        '4. Show this message to a trusted family member, activity director, or community staff before responding.'
      ],
      safetyRules: [
        'Rule 1: AI and scammers can easily imitate voices and fake phone numbers.',
        'Rule 2: Never give anyone your passwords, bank PINs, or Social Security number.',
        'Rule 3: Establish a Family Safe Word with your children and grandchildren for real emergencies.'
      ],
      createdAt: new Date().toISOString()
    };
  }

  // Fallback Text Generator (Warm, human, polite)
  private fallbackTextGenerator(prompt: string): string {
    const lower = prompt.toLowerCase();

    if (lower.includes('grandchild') || lower.includes('uri') || lower.includes('story')) {
      return `Once upon a sunny afternoon, a delightful 7-year-old explorer named Uri put on his favorite silver adventure hat and set out into the backyard. To his amazement, peeking out from behind the green hydrangea bush was a friendly baby dinosaur with purple polka dots! The dinosaur didn't roar — instead, it gave a soft little chirp and offered Uri a warm chocolate chip cookie. Together, they spent the whole afternoon discovering hidden treasures and laughing under the shade of the big maple tree. And as the sun began to set, Uri's grandparent gave them both a warm hug, reminding Uri that the greatest adventures always end in love and sweet dreams.`;
    }

    if (lower.includes('recipe') || lower.includes('soup')) {
      return `This cherished family soup begins with a whole roasting chicken simmered gently with golden onions, crisp carrots, celery, fresh dill, and sweet parsnips. The secret that has been handed down through generations is to let the broth simmer slowly on the lowest burner for at least three full hours so the golden richness develops naturally. For extra fluffy matzo balls, always add a splash of cold seltzer water to the batter and chill it in the icebox for 30 minutes before rolling. Serve piping hot with a sprinkle of fresh chopped parsley and a room full of smiles.`;
    }

    if (lower.includes('rome') || lower.includes('italy') || lower.includes('travel')) {
      return `Welcome to Rome! As our morning tour begins, the scent of freshly roasted espresso and warm cornetti pastries drifts from the cobblestone alleyways of the Piazza Navona. Ahead of us stands the majestic Pantheon, its ancient 2,000-year-old dome allowing a soft beam of golden sunlight to illuminate the marble floor. Later, we will stroll over to the Trevi Fountain, where we each toss a coin with our right hand over our left shoulder to ensure our return to Italy. For lunch, our table awaits at a sunny trattoria serving handmade fettuccine with fresh basil, sweet pomodoro sauce, and warm crusty bread.`;
    }

    if (lower.includes('1960s') || lower.includes('tv') || lower.includes('trivia')) {
      return `In the 1960s, American television brought families together every single evening. From Samantha Stevens wiggling her nose on Bewitched to Andy Griffith whistling on the dirt roads of Mayberry, classic comedies filled living rooms with laughter. An evening ticket to the local cinema was just one dollar, a hamburger was fifteen cents, and families tuned in every Sunday night to see who Ed Sullivan would introduce on his stage.`;
    }

    return `AI Playground has gathered this wonderful information for you in plain, easy-to-read language. Computers and AI are here to be your friendly assistant — helping you remember favorite stories, write notes to loved ones, explore fascinating places across the world, and share smiles with your friends and community every single day.`;
  }

  private fallbackStructuredGenerator(prompt: string): any {
    const lower = prompt.toLowerCase();
    if (lower.includes('trivia') || lower.includes('1960s')) {
      return [
        {
          question: 'Which television comedy featured a witch named Samantha married to an ad executive named Darrin?',
          options: ['A. I Dream of Jeannie', 'B. Bewitched', 'C. The Patty Duke Show', 'D. Green Acres'],
          correctAnswerIndex: 1,
          explanation: 'Bewitched aired on ABC from 1964 to 1972 starring Elizabeth Montgomery.',
          historicalNugget: 'Did you know? The famous nose wiggle was actually accompanied by a xylophone chime!'
        },
        {
          question: 'What was the famous 1964 hit song by The Beatles that kicked off the British Invasion in America?',
          options: ['A. I Want to Hold Your Hand', 'B. Hound Dog', 'C. Rock Around the Clock', 'D. Good Vibrations'],
          correctAnswerIndex: 0,
          explanation: 'I Want to Hold Your Hand reached #1 on the US Billboard chart in February 1964 right before their Ed Sullivan appearance.',
          historicalNugget: 'An estimated 73 million Americans watched The Beatles on Ed Sullivan that Sunday evening!'
        }
      ];
    }
    return {};
  }

  // Generates warm, aesthetic, high-contrast illustrated SVG data URLs
  private generateIllustratedArtSVG(prompt: string, style: string): string {
    const isWaterColor = style === 'watercolor';
    const isPostcard = style === 'vintage_postcard';
    const primaryColor = isWaterColor ? '#3B82F6' : isPostcard ? '#C2410C' : '#D97706';
    const secondaryColor = isWaterColor ? '#10B981' : '#F59E0B';
    const bgGradientStart = isPostcard ? '#FEF3C7' : '#F0F9FF';
    const bgGradientEnd = isPostcard ? '#FDE68A' : '#E0F2FE';

    const safeTitle = prompt.length > 50 ? prompt.slice(0, 48) + '...' : prompt;

    const svgString = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="100%" height="100%">
        <defs>
          <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="${bgGradientStart}" />
            <stop offset="100%" stop-color="${bgGradientEnd}" />
          </linearGradient>
          <linearGradient id="sunGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#FCD34D" />
            <stop offset="100%" stop-color="#F59E0B" />
          </linearGradient>
          <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>
        
        <!-- Background Sky -->
        <rect width="800" height="600" fill="url(#skyGrad)" />
        
        <!-- Sun / Glow -->
        <circle cx="650" cy="150" r="85" fill="url(#sunGrad)" filter="url(#softGlow)" opacity="0.85" />
        
        <!-- Mountains / Landscape -->
        <path d="M0 450 Q 200 320 400 420 T 800 380 L 800 600 L 0 600 Z" fill="${secondaryColor}" opacity="0.4" />
        <path d="M0 480 Q 250 400 500 460 T 800 440 L 800 600 L 0 600 Z" fill="${primaryColor}" opacity="0.75" />
        
        <!-- Warm Horizon / Water -->
        <rect y="500" width="800" height="100" fill="#0284C7" opacity="0.6" />
        
        <!-- Decorative Vintage Border -->
        <rect x="25" y="25" width="750" height="550" rx="16" fill="none" stroke="${isPostcard ? '#92400E' : '#0369A1'}" stroke-width="4" stroke-dasharray="12,6" opacity="0.6" />
        
        <!-- Caption Card -->
        <rect x="80" y="440" width="640" height="90" rx="14" fill="#FFFFFF" opacity="0.92" filter="url(#softGlow)" />
        <text x="400" y="478" font-family="Plus Jakarta Sans, sans-serif" font-size="22" font-weight="bold" fill="#0F172A" text-anchor="middle">
          ${safeTitle}
        </text>
        <text x="400" y="508" font-family="Outfit, sans-serif" font-size="16" fill="#64748B" text-anchor="middle">
          AI Playground Creation • Style: ${style.replace('_', ' ').toUpperCase()}
        </text>
      </svg>
    `;

    return `data:image/svg+xml;utf8,${encodeURIComponent(svgString)}`;
  }
}

export const aiProvider = new AIProviderService();
