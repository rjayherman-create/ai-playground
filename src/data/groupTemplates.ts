import { GroupSession } from '../types';

export const readyToRunSessions: GroupSession[] = [
  {
    id: 'session-30m-book-club',
    title: '30-Minute Community Book & Story Club',
    theme: 'Literature, Beloved Classics & Mysteries',
    decade: 'Golden Era & Current',
    totalMinutes: 30,
    currentStepIndex: 0,
    status: 'planning',
    difficulty: 'relaxed',
    createdAt: new Date().toISOString(),
    steps: [
      {
        id: 'b-step-1',
        type: 'welcome',
        title: '1. Welcome & Favorite Book Icebreaker',
        durationMinutes: 4,
        instructions: 'Ask the room what book, author, or mystery they have enjoyed most in their life.',
        promptText: 'Welcome to our Book & Story Club! To start: Who in the room loves mystery novels like Agatha Christie, cozy stories like James Herriot, or classics like To Kill a Mockingbird?'
      },
      {
        id: 'b-step-2',
        type: 'reminiscence',
        title: '2. The Books That Stayed with Us',
        durationMinutes: 8,
        instructions: 'Discuss favorite literary characters and settings.',
        promptText: 'In To Kill a Mockingbird, Atticus Finch said: "You never really understand a person until you consider things from his point of view... until you climb into his skin and walk around in it."',
        reminiscencePrompt: {
          decade: 'Literary Classics',
          primaryQuestion: 'What is a book or poem that gave you comfort or changed how you see the world?',
          followUpQuestions: [
            'Did you have a favorite local library or bookstore you visited as a child?',
            'What was the first big novel you remember staying up late to finish?'
          ],
          sampleStory: 'I remember getting lost in the pages of English country vet stories and laughing at the mischievous dogs!'
        }
      },
      {
        id: 'b-step-3',
        type: 'trivia_question',
        title: '3. Famous Authors & Mysteries Trivia',
        durationMinutes: 8,
        instructions: 'Read the question and discuss before revealing the answer.',
        promptText: 'Which legendary British author wrote 66 detective novels featuring Hercule Poirot and Miss Jane Marple?',
        triviaQuestion: {
          question: 'Which legendary mystery author created Hercule Poirot and Miss Marple?',
          options: [
            'A. Arthur Conan Doyle',
            'B. Agatha Christie',
            'C. Dorothy L. Sayers',
            'D. Mary Higgins Clark'
          ],
          correctAnswerIndex: 1,
          explanation: 'Agatha Christie is the best-selling fiction writer of all time, with over two billion copies sold worldwide.',
          historicalNugget: 'Did you know? Agatha Christie wrote her first detective story on a dare from her older sister!'
        }
      },
      {
        id: 'b-step-4',
        type: 'group_creation',
        title: '4. AI Creates Our Next Book Club Chapter',
        durationMinutes: 8,
        instructions: 'Ask the room for a character and mystery setting to weave a live short story.',
        promptText: 'Let\'s create a brand new cozy mystery story starring a wise detective in our room!',
        groupCreativePrompt: {
          activityTitle: 'The Mystery of the Missing Family Recipe',
          fields: [
            { label: 'Where does the mystery take place?', placeholder: 'e.g., A cozy country inn in Maine', defaultOption: 'A seaside cottage in Maine' },
            { label: 'Who is our sharp senior detective?', placeholder: 'e.g., Mildred and her reading glasses', defaultOption: 'Mildred and her golden retriever' }
          ],
          generatedStoryOrImage: 'On a misty autumn evening in Maine, Mildred noticed something curious: the antique cookbook had been moved from the kitchen shelf. With her magnifying glass and golden retriever by her side, she uncovered a secret handwritten note that brought the whole community together in laughter.'
        }
      },
      {
        id: 'b-step-5',
        type: 'closing',
        title: '5. Book Recommendations for Next Week',
        durationMinutes: 2,
        instructions: 'Take recommendations from residents on what book or topic to feature next.',
        promptText: 'Thank you for sharing your love of stories! Next week: Shall we discuss James Herriot or classic Broadway plays?'
      }
    ]
  },
  {
    id: 'session-30m-1960s',
    title: '30-Minute 1960s Fun & Memories',
    theme: '1960s Nostalgia, Television & Music',
    decade: '1960s',
    totalMinutes: 30,
    currentStepIndex: 0,
    status: 'planning',
    difficulty: 'standard',
    createdAt: new Date().toISOString(),
    steps: [
      {
        id: 'step-1',
        type: 'welcome',
        title: '1. Welcome Question & Warm-Up',
        durationMinutes: 3,
        instructions: 'Read this question to the room to get everyone smiling and chatting.',
        promptText: 'Welcome everyone! Today we are taking a trip back to the 1960s. To start: What was the first car you or your family owned in the 1960s, or where did you love to drive on Saturday nights?'
      },
      {
        id: 'step-2',
        type: 'reminiscence',
        title: '2. Remember When? 1960s Prices & Drive-Ins',
        durationMinutes: 5,
        instructions: 'Allow residents to share what they remember paying for everyday favorites.',
        promptText: 'In 1962, a movie ticket was around $1.00, a gallon of gas was 28 cents, and a McDonald\'s hamburger was 15 cents!',
        reminiscencePrompt: {
          decade: '1960s',
          primaryQuestion: 'What did a soda or a Saturday matinee cost when you were a teenager or young adult?',
          followUpQuestions: [
            'Who remembers going to a drive-in movie in your neighborhood?',
            'What was your favorite snack from the concession stand?'
          ],
          sampleStory: 'In 1964, our local drive-in charged $1 per carload, so we packed five friends into the station wagon!'
        }
      },
      {
        id: 'step-3',
        type: 'trivia_question',
        title: '3. 1960s Television Trivia: Bewitched',
        durationMinutes: 8,
        instructions: 'Read the question aloud. Allow the room to debate before showing the answer.',
        promptText: 'Which popular 1960s television comedy featured a friendly witch named Samantha who wiggled her nose to perform magic?',
        triviaQuestion: {
          question: 'Which 1960s television comedy featured a witch named Samantha married to an advertising executive named Darrin?',
          options: [
            'A. I Dream of Jeannie',
            'B. Bewitched',
            'C. The Patty Duke Show',
            'D. Green Acres'
          ],
          correctAnswerIndex: 1,
          explanation: 'Bewitched ran on ABC from 1964 to 1972 starring Elizabeth Montgomery and Dick York (later Dick Sargent).',
          historicalNugget: 'Did you know? Elizabeth Montgomery’s famous nose wiggle was actually achieved with camera stop-motion tricks and quick finger movements!'
        }
      },
      {
        id: 'step-4',
        type: 'music_challenge',
        title: '4. Music Challenge: Finish the Song Title',
        durationMinutes: 7,
        instructions: 'Call out the first half of the title and have the room sing or call out the rest!',
        promptText: 'Let\'s finish these famous 1960s hit titles:',
        triviaQuestion: {
          question: 'The Supremes 1965 #1 Hit: "Stop! In the Name of..."',
          options: [
            'A. Love',
            'B. The Law',
            'C. Detroit',
            'D. Motown'
          ],
          correctAnswerIndex: 0,
          explanation: 'Stop! In the Name of Love was recorded by The Supremes in 1965 and became an international anthem with its iconic hand gesture.',
          historicalNugget: 'The famous choreography with one palm facing forward was invented in London right before their television appearance!'
        }
      },
      {
        id: 'step-5',
        type: 'group_creation',
        title: '5. AI Creates Our Group Story',
        durationMinutes: 5,
        instructions: 'Ask the room for 3 quick answers, then press "Create Story" to generate live.',
        promptText: 'Let\'s create a brand new story together starring our room!',
        groupCreativePrompt: {
          activityTitle: 'Our 1965 Road Trip Adventure',
          fields: [
            { label: 'What city do we start in?', placeholder: 'e.g., Brooklyn or Chicago', defaultOption: 'Brooklyn, NY' },
            { label: 'Who is driving our vintage car?', placeholder: 'e.g., Ruth and her silver convertible', defaultOption: 'Ruth in her turquoise Cadillac' },
            { label: 'What surprise do they find in the trunk?', placeholder: 'e.g., A vintage jukebox or secret family recipe', defaultOption: 'A box of classic vinyl records and world-famous cookies' }
          ],
          generatedStoryOrImage: 'On a sunny June morning in 1965, Ruth revved the engine of her turquoise Cadillac in Brooklyn. In the backseat sat a mysterious vintage box. When she pulled into the beach parking lot and opened the trunk, out popped a vintage jukebox playing The Temptations! The whole boardwalk gathered to dance under the summer sun.'
        }
      },
      {
        id: 'step-6',
        type: 'closing',
        title: '6. Closing Question & Thank You',
        durationMinutes: 2,
        instructions: 'Thank everyone for participating and ask what they would like to explore next week.',
        promptText: 'What a fun half hour! Thank you for sharing your memories. What decade or theme should we explore together next week — 1950s Rock & Roll or Virtual Travel to Italy?'
      }
    ]
  },
  {
    id: 'session-20m-italy',
    title: '20-Minute Virtual Tour: Rome & The Amalfi Coast',
    theme: 'Armchair Travel, History & Italian Treats',
    totalMinutes: 20,
    currentStepIndex: 0,
    status: 'planning',
    difficulty: 'relaxed',
    createdAt: new Date().toISOString(),
    steps: [
      {
        id: 'step-1',
        type: 'welcome',
        title: '1. Welcome to Italy',
        durationMinutes: 3,
        instructions: 'Welcome the travel club and set the mood with Italian sights.',
        promptText: 'Benvenuti! Today our travel club arrives in Rome, the Eternal City. Who in the room has ever visited Italy, or has family roots in the Mediterranean?'
      },
      {
        id: 'step-2',
        type: 'travel_stop',
        title: '2. Stop 1: The Trevi Fountain & Coin Toss',
        durationMinutes: 6,
        instructions: 'Describe the Trevi Fountain tradition and ask the room what they would wish for.',
        promptText: 'Legend says if you throw a coin with your right hand over your left shoulder into the Trevi Fountain, you are guaranteed to return to Rome. Over $1.5 million in coins is collected each year and donated to feed families in need!'
      },
      {
        id: 'step-3',
        type: 'trivia_question',
        title: '3. Rome Trivia: The Colosseum',
        durationMinutes: 5,
        instructions: 'Ask the room before revealing the interesting historical nugget.',
        promptText: 'Approximately how many spectators could fit inside Rome\'s ancient Colosseum for games and chariot spectacles?',
        triviaQuestion: {
          question: 'How many spectators could the ancient Roman Colosseum seat at its peak?',
          options: [
            'A. 5,000 spectators',
            'B. 15,000 spectators',
            'C. Over 50,000 to 70,000 spectators',
            'D. 250,000 spectators'
          ],
          correctAnswerIndex: 2,
          explanation: 'The Colosseum could comfortably seat between 50,000 and 70,000 people and had 80 arched entrances to clear the entire stadium in minutes!',
          historicalNugget: 'They even had a giant retractable fabric roof called the velarium to shield spectators from the hot Mediterranean sun!'
        }
      },
      {
        id: 'step-4',
        type: 'reminiscence',
        title: '4. The Trattoria Lunch: What Would You Order?',
        durationMinutes: 4,
        instructions: 'Ask the room what fresh Italian meal they would order right now.',
        promptText: 'We sit down at a cozy sidewalk cafe in the Trastevere district. The waiter brings warm crusty bread with extra virgin olive oil. Would you order handmade fettuccine Alfredo, authentic wood-fired Margherita pizza, or fresh cannoli with pistachio gelato?'
      },
      {
        id: 'step-5',
        type: 'closing',
        title: '5. Vote on Next Week\'s Destination',
        durationMinutes: 2,
        instructions: 'Take a quick vote: Paris, Jerusalem, or Hawaii?',
        promptText: 'Where should the AI Playground Virtual Travel Club visit next: Paris, Jerusalem, or Hawaii?'
      }
    ]
  },
  {
    id: 'session-45m-ny-memories',
    title: '45-Minute New York Memories & Broadway',
    theme: 'New York City, Radio City, Brooklyn Dodgers & Broadway Melodies',
    totalMinutes: 45,
    currentStepIndex: 0,
    status: 'planning',
    difficulty: 'standard',
    createdAt: new Date().toISOString(),
    steps: [
      {
        id: 'step-1',
        type: 'welcome',
        title: '1. Welcome: The Big Apple',
        durationMinutes: 5,
        instructions: 'Ask who in the room grew up in or visited New York.',
        promptText: 'Welcome everyone! Today we celebrate New York memories. Who remembers taking the subway, visiting Coney Island, or seeing a show on Broadway?'
      },
      {
        id: 'step-2',
        type: 'reminiscence',
        title: '2. Coney Island, Egg Creams & Delis',
        durationMinutes: 10,
        instructions: 'Ask about the famous foods of New York.',
        promptText: 'What was your favorite treat — a true Brooklyn egg cream (which has neither eggs nor cream!), pastrami on rye, or hot knishes?'
      },
      {
        id: 'step-3',
        type: 'trivia_question',
        title: '3. Radio City Music Hall Trivia',
        durationMinutes: 10,
        instructions: 'Discuss the famous precision dance troupe.',
        promptText: 'What is the name of the world-famous precision dance troupe that has performed at Radio City Music Hall since 1932?',
        triviaQuestion: {
          question: 'What is the name of Radio City Music Hall famous precision dance troupe?',
          options: [
            'A. The Broadway Dancers',
            'B. The Rockettes',
            'C. The Goldwyn Girls',
            'D. The Manhattan Steppers'
          ],
          correctAnswerIndex: 1,
          explanation: 'The Rockettes were founded in 1925 in St. Louis and moved to Radio City Music Hall in 1932.',
          historicalNugget: 'Each dancer must perform up to 300 eye-level kicks per show with millimeter accuracy!'
        }
      },
      {
        id: 'step-4',
        type: 'music_challenge',
        title: '4. Classic Broadway Sing-Along',
        durationMinutes: 10,
        instructions: 'Hum or sing these famous Broadway tunes together: "Oh, What a Beautiful Mornin\'" from Oklahoma! or "My Favorite Things" from The Sound of Music.',
        promptText: 'Let\'s name the musical: "There\'s no business like show business, like no business I know..." (Answer: Annie Get Your Gun!)'
      },
      {
        id: 'step-5',
        type: 'group_creation',
        title: '5. AI Creates Our NYC Postcard',
        durationMinutes: 8,
        instructions: 'Ask the room what vintage NYC scene we should paint with AI.',
        promptText: 'Let\'s paint a 1950s Broadway theater street lined with vintage yellow cabs under glowing neon marquee lights.',
        groupCreativePrompt: {
          activityTitle: 'Vintage Broadway Marquee',
          fields: [
            { label: 'What show is on the marquee?', placeholder: 'e.g., Guys and Dolls or South Pacific', defaultOption: 'Guys and Dolls' },
            { label: 'What season and weather?', placeholder: 'e.g., Crisp autumn evening with light rain reflections', defaultOption: 'Crisp autumn evening' }
          ],
          generatedStoryOrImage: 'A luminous vintage oil painting of 1953 Times Square at dusk. Warm yellow taxicabs reflect in wet cobblestone streets as the glowing neon marquee for Guys and Dolls illuminates theatregoers in elegant fedoras and evening coats.'
        }
      },
      {
        id: 'step-6',
        type: 'closing',
        title: '6. Farewell & Next Week',
        durationMinutes: 2,
        instructions: 'Thank the residents and note how much everyone loved the Broadway trivia.',
        promptText: 'Thank you all for a fabulous Broadway afternoon!'
      }
    ]
  }
];

export const generateCustomGroupSession = (
  minutes: number,
  theme: string,
  ageRange: string = '75-90',
  interests: string[] = ['Trivia', 'Music', 'Memories']
): GroupSession => {
  const steps: any[] = [];
  
  // Step 1: Welcome
  steps.push({
    id: 's1',
    type: 'welcome',
    title: `1. Welcome & Introduction (${Math.max(2, Math.round(minutes * 0.1))} min)`,
    durationMinutes: Math.max(2, Math.round(minutes * 0.1)),
    instructions: `Welcome the group warmly and announce today's theme: ${theme}.`,
    promptText: `Good morning everyone! Today we have a wonderful ${minutes}-minute program celebrating ${theme}. Let's start with a warm opening question!`
  });

  // Step 2: Reminiscence
  steps.push({
    id: 's2',
    type: 'reminiscence',
    title: `2. Remember When? Conversation (${Math.max(4, Math.round(minutes * 0.25))} min)`,
    durationMinutes: Math.max(4, Math.round(minutes * 0.25)),
    instructions: 'There are no wrong answers. Encourage anyone who wishes to share a memory.',
    promptText: `When you think about ${theme.toLowerCase()}, what is the very first memory, song, or person that comes to mind?`,
    reminiscencePrompt: {
      decade: 'Golden Era',
      primaryQuestion: `What was your favorite memory connected with ${theme.toLowerCase()}?`,
      followUpQuestions: [
        'Who was with you when that happened?',
        'What was the best food or music playing?'
      ],
      sampleStory: 'Everyone has a unique story, and sharing it brings our group closer together.'
    }
  });

  // Step 3: Trivia
  steps.push({
    id: 's3',
    type: 'trivia_question',
    title: `3. Interactive Trivia Challenge (${Math.max(4, Math.round(minutes * 0.3))} min)`,
    durationMinutes: Math.max(4, Math.round(minutes * 0.3)),
    instructions: 'Read the question and let the room vote together before showing the answer.',
    promptText: `Here is our featured question on ${theme}:`,
    triviaQuestion: {
      question: `What legendary moment or personality is most famously celebrated in ${theme}?`,
      options: [
        'A. Classic Golden Standard',
        'B. The Record-Breaking Champion',
        'C. The Iconic Crowd Favorite',
        'D. The Surprise Sensation'
      ],
      correctAnswerIndex: 2,
      explanation: 'This iconic choice captured the hearts of millions across North America and remains beloved today!',
      historicalNugget: 'Did you know? Over 80% of families gathered around their living room television or radio every week for this!'
    }
  });

  // Step 4: AI Group Creation
  if (minutes >= 20) {
    steps.push({
      id: 's4',
      type: 'group_creation',
      title: `4. AI Creates Our Group Story & Art (${Math.max(4, Math.round(minutes * 0.25))} min)`,
      durationMinutes: Math.max(4, Math.round(minutes * 0.25)),
      instructions: 'Call out ideas from the room and let AI generate our personalized group masterpiece.',
      promptText: `Let's make something unique together based on ${theme}!`,
      groupCreativePrompt: {
        activityTitle: `Our ${theme} Adventure`,
        fields: [
          { label: 'Where should our adventure happen?', placeholder: 'e.g., A seaside boardwalk', defaultOption: 'A sunny garden terrace' },
          { label: 'Who is our star hero?', placeholder: 'e.g., Our group table', defaultOption: 'Our delightful activity group' }
        ],
        generatedStoryOrImage: `Together under the afternoon sunshine, our wonderful community gathered to celebrate ${theme}. With laughter echoing across the room, memories came alive in vivid detail, reminding us of the joy of discovery and friendship.`
      }
    });
  }

  // Step 5: Closing
  steps.push({
    id: 's-end',
    type: 'closing',
    title: `5. Closing & Next Week Preview (2 min)`,
    durationMinutes: 2,
    instructions: 'Thank the residents, take after-session notes, and preview next week.',
    promptText: `Thank you for sharing your stories and smiles today! We will see you at our next AI Playground group activity!`
  });

  return {
    id: `custom-session-${Date.now()}`,
    title: `${minutes}-Minute ${theme}`,
    theme: theme,
    totalMinutes: minutes,
    currentStepIndex: 0,
    status: 'planning',
    difficulty: 'standard',
    createdAt: new Date().toISOString(),
    steps
  };
};
