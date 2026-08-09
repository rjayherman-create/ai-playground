import { IntroVideoLesson } from '../types';

export const introVideoLessons: IntroVideoLesson[] = [
  {
    id: 1,
    number: 1,
    title: 'What is AI?',
    subtitle: 'A friendly introduction without confusing jargon',
    duration: '2 min',
    description: 'Think of AI as a very friendly, patient assistant who has read millions of books and can help you write, remember, and create.',
    videoThumb: '🧠',
    transcript: [
      'Welcome to AI Playground! You might have heard people talking about "AI" on the news or from your children or grandchildren.',
      'AI stands for Artificial Intelligence. But you don\'t need to worry about the technical science.',
      'Just think of AI like a very polite, knowledgeable assistant sitting at the kitchen table with you.',
      'You can talk to it in plain English, ask it any question, ask it to help you write a birthday card, or remember a favorite recipe from your childhood.',
      'It never gets tired, it never rushes you, and you can try as many times as you like. Let\'s try something fun together!'
    ],
    takeaways: [
      'AI is just a friendly computer assistant that understands everyday language.',
      'You don\'t need to learn any special computer codes or technical words.',
      'You can talk to it just like talking to a friend over coffee.'
    ],
    immediateActivitySlug: 'ask-ai-anything',
    immediateActivityTitle: 'Try Asking AI Anything'
  },
  {
    id: 2,
    number: 2,
    title: 'What Can AI Do for Me?',
    subtitle: 'Everyday joys: trivia, stories, memories, and travel',
    duration: '2 min',
    description: 'Discover how AI can help you write a poem for a grandchild, explore famous cities, play 1960s trivia, or organize your recipes.',
    videoThumb: '✨',
    transcript: [
      'What can you actually do with AI here in the Playground?',
      'First, you can play! Test your memory with 1950s and 1960s television trivia, classic movies, and music from your favorite decades.',
      'Second, you can create. Want to tell a bedtime story starring your grandchild Uri and a funny baby dinosaur? AI can write it in seconds.',
      'Third, you can remember. Upload an old family photo, speak your memories into the microphone, and AI will turn it into a beautiful keepsake.',
      'And fourth, you can explore! Take a virtual tour of Rome, Paris, or Jerusalem from the comfort of your favorite armchair.'
    ],
    takeaways: [
      'Play trivia and brain games tailored to the decades you love.',
      'Create personalized stories, birthday cards, and poems for family.',
      'Preserve precious life stories and family recipes with your voice.'
    ],
    immediateActivitySlug: '1960s-trivia',
    immediateActivityTitle: 'Play 1960s Trivia Now'
  },
  {
    id: 3,
    number: 3,
    title: 'Just Talk to It',
    subtitle: 'Speaking to AI is just as easy as typing',
    duration: '2 min',
    description: 'Learn how easy it is to press the microphone button, speak naturally in your normal voice, and let AI do the rest.',
    videoThumb: '🎤',
    transcript: [
      'You do not have to be a fast typist to use AI Playground.',
      'Whenever you see the big green or gold microphone button labeled "JUST TALK TO ME", you can simply click it and speak.',
      'Say things like: "Tell me about baseball in the 1950s", or "Help me write a note to my daughter Sarah".',
      'After you speak, AI Playground shows you what it heard so you can check it. If it made a little mistake, you can easily fix it or try again.',
      'You are always in control, and typing is always available whenever you prefer.'
    ],
    takeaways: [
      'Press the microphone button and speak in your natural, everyday voice.',
      'AI Playground shows you what you said so you can confirm or edit.',
      'You can always switch between speaking and typing anytime.'
    ],
    immediateActivitySlug: 'remember-when',
    immediateActivityTitle: 'Try "Remember When?" by Voice'
  },
  {
    id: 4,
    number: 4,
    title: "Let's Have Some Fun with AI",
    subtitle: 'Creating pictures, silly stories, and games together',
    duration: '3 min',
    description: 'See how AI can turn your imagination into colorful pictures and entertaining stories for family and friends.',
    videoThumb: '🎨',
    transcript: [
      'One of the most magical things about AI is creating pictures together.',
      'You can ask for something realistic, like a watercolor painting of the Maine coast in autumn.',
      'Or something silly, like a group of retired superheroes relaxing at a swimming pool in Miami with sunglasses!',
      'You simply tell AI what details to add, and it creates a brand new image right before your eyes.',
      'You can print your creations, share them with family, or save them in your personal scrapbook.'
    ],
    takeaways: [
      'Describe any scene you can imagine, and AI creates a picture in seconds.',
      'Add fun details like hats, sunglasses, or favorite vacation spots.',
      'Save and print your artwork to share with grandchildren or friends.'
    ],
    immediateActivitySlug: 'create-a-picture',
    immediateActivityTitle: 'Create a Picture Right Now'
  },
  {
    id: 5,
    number: 5,
    title: 'Be Smart and Safe with AI',
    subtitle: 'Essential rules for staying safe, confident, and secure',
    duration: '3 min',
    description: 'Learn simple rules: never share passwords or bank details, how to spot suspicious calls or emails, and what AI can and cannot do.',
    videoThumb: '🛡️',
    transcript: [
      'Using AI is fun, but like anything with computers, it is important to know the golden safety rules.',
      'Rule number one: Never share private secrets with AI. Never type your passwords, Social Security number, credit cards, or bank pins.',
      'Rule number two: AI can sometimes make mistakes or get a fact wrong. Always double-check important dates or medical questions with your real doctor.',
      'Rule number three: Be aware of scams. If someone calls or texts pretending to be a grandchild in trouble asking for money or gift cards, stop, hang up, and call your family directly.',
      'We have a dedicated Scam Detective activity to help you practice and stay safe!'
    ],
    takeaways: [
      'NEVER give passwords, Social Security numbers, or banking details to AI.',
      'AI is for fun and learning, not for confidential medical or financial decisions.',
      'If you receive a suspicious phone call claiming an emergency, hang up and call family directly.'
    ],
    immediateActivitySlug: 'scam-detective',
    immediateActivityTitle: 'Try Scam Detective'
  }
];
