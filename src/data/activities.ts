import { ActivityDefinition } from '../types';

export const activitiesData: ActivityDefinition[] = [
  {
    id: 'book-club-discussion',
    slug: 'book-club-discussion',
    title: 'The Book & Story Club',
    category: 'learning',
    categoryLabel: 'Book Club',
    description: 'Discuss books you are reading — Agatha Christie mysteries, historical biographies, or classics like To Kill a Mockingbird and James Herriot.',
    icon: '📚',
    estimatedMinutes: 15,
    audience: 'all',
    groupCompatible: true,
    difficulty: 'relaxed',
    saveCapability: true,
    printCapability: true,
    featured: true,
    steps: [
      {
        id: 'book_title',
        title: 'What book would you like to discuss today?',
        promptQuestion: 'What book are you reading, or what all-time favorite book would you love to talk about?',
        speakHint: 'Speak the book title and author, or pick one below:',
        inputType: 'voice',
        placeholder: 'e.g., To Kill a Mockingbird by Harper Lee, Agatha Christie’s And Then There Were None, All Creatures Great and Small...',
        exampleAnswers: [
          'To Kill a Mockingbird by Harper Lee',
          'And Then There Were None by Agatha Christie',
          'All Creatures Great and Small by James Herriot',
          'The Great Gatsby by F. Scott Fitzgerald',
          'A Tree Grows in Brooklyn by Betty Smith',
          'Pride and Prejudice by Jane Austen'
        ],
        fieldKey: 'bookTitle'
      },
      {
        id: 'discussion_focus',
        title: 'What would you like to explore about it?',
        promptQuestion: 'What aspect of the book sounds most fun to discuss?',
        inputType: 'choice',
        choices: [
          { label: 'Character Debates & Life Lessons', value: 'characters', icon: '🎭', description: 'Who was your favorite character and what would you have done?' },
          { label: 'Plot Mystery & Best Twists', value: 'plot', icon: '🔍', description: 'Explore the mystery, turning points, and unforgettable moments' },
          { label: '3 Warm Group Discussion Questions', value: 'group_questions', icon: '💬', description: 'Thought-provoking prompts for a senior living book club' },
          { label: 'Recommend My Next Great Read', value: 'recommendations', icon: '✨', description: 'Similar cozy, uplifting, or thrilling books you will love' }
        ],
        fieldKey: 'focus'
      },
      {
        id: 'user_thoughts',
        title: 'What was your favorite moment or thought?',
        promptQuestion: 'What was a scene, quote, or feeling that stayed with you?',
        inputType: 'voice',
        placeholder: 'e.g., Atticus Finch talking on the porch, or the cozy English countryside descriptions...',
        fieldKey: 'userThoughts'
      }
    ],
    aiPromptTemplate: 'Act as an engaging, warm, insightful literary discussion companion for older adults. Book: {bookTitle}, Focus: {focus}, Senior thoughts: {userThoughts}. Provide rich discussion points, character insights, 3 engaging questions, and a warm quote without spoilers.',
    outputType: 'story'
  },
  {
    id: 'tv-programs-lounge',
    slug: 'tv-programs-lounge',
    title: 'Television Lounge & PBS Discussions',
    category: 'trivia',
    categoryLabel: 'TV Lounge',
    description: 'Talk about the TV shows you watch — from PBS Masterpiece, Nature, and Antiques Roadshow to classic comedies like Golden Girls, M*A*S*H, and Columbo.',
    icon: '📺',
    estimatedMinutes: 15,
    audience: 'all',
    groupCompatible: true,
    difficulty: 'relaxed',
    saveCapability: true,
    printCapability: true,
    featured: true,
    steps: [
      {
        id: 'show_title',
        title: 'What show are you watching or remembering?',
        promptQuestion: 'What television show or PBS series would you like to discuss today?',
        speakHint: 'Say the name of the show, like "All Creatures Great and Small on PBS" or "I Love Lucy".',
        inputType: 'voice',
        placeholder: 'e.g., PBS Masterpiece All Creatures Great and Small, The Golden Girls, M*A*S*H, Columbo, Jeopardy!, Antiques Roadshow...',
        exampleAnswers: [
          'PBS Masterpiece: All Creatures Great and Small',
          'The Golden Girls (Rose, Blanche, Dorothy & Sophia)',
          'M*A*S*H (Hawkeye, Radar & Colonel Potter)',
          'Columbo with Peter Falk',
          'PBS Antiques Roadshow',
          'I Love Lucy (The Grape Stomping & Chocolate Factory)'
        ],
        fieldKey: 'showTitle'
      },
      {
        id: 'discussion_type',
        title: 'What would you like to talk about?',
        promptQuestion: 'What sounds most fun to discuss about this program?',
        inputType: 'choice',
        choices: [
          { label: 'Funniest Moments & Best Scenes', value: 'funniest', icon: '😂', description: 'Scenes that made everyone laugh out loud' },
          { label: 'Behind-the-Scenes & Actor Trivia', value: 'trivia', icon: '🌟', description: 'Fascinating secrets about how the show was made' },
          { label: 'Room Conversation Questions', value: 'questions', icon: '💬', description: 'Friendly debate questions for your group' },
          { label: 'Similar Shows You Might Enjoy', value: 'similar', icon: '📺', description: 'Uplifting, high-quality series to watch next' }
        ],
        fieldKey: 'discussionType'
      },
      {
        id: 'resident_favorite',
        title: 'Who is your favorite character or episode?',
        promptQuestion: 'What is your favorite detail or memory from this show?',
        inputType: 'voice',
        placeholder: 'e.g., Sophia telling St. Olaf stories, or Columbo saying "Just one more thing..."',
        fieldKey: 'favoriteDetail'
      }
    ],
    aiPromptTemplate: 'Generate an entertaining, nostalgic television discussion for older adults and senior community groups. Show: {showTitle}, Discussion Type: {discussionType}, Favorite detail: {favoriteDetail}. Include behind-the-scenes trivia, character spotlights, and 3 lively room discussion questions.',
    outputType: 'story'
  },
  {
    id: 'classic-movies-matinee',
    slug: 'classic-movies-matinee',
    title: 'Silver Screen Movie Matinee',
    category: 'trivia',
    categoryLabel: 'Movie Club',
    description: 'Casablanca, Singin\' in the Rain, The Sound of Music, Roman Holiday, and classic Hollywood legends — discuss memorable scenes and actors.',
    icon: '🎬',
    estimatedMinutes: 15,
    audience: 'all',
    groupCompatible: true,
    difficulty: 'relaxed',
    saveCapability: true,
    printCapability: true,
    featured: true,
    steps: [
      {
        id: 'movie_title',
        title: 'Which movie shall we discuss today?',
        promptQuestion: 'What classic or current film would you love to talk about?',
        inputType: 'voice',
        placeholder: 'e.g., Casablanca (1942), The Sound of Music (1965), Roman Holiday, Some Like It Hot...',
        exampleAnswers: [
          'Casablanca (Humphrey Bogart & Ingrid Bergman)',
          'The Sound of Music (Julie Andrews in the Alps)',
          'Roman Holiday (Audrey Hepburn & Gregory Peck)',
          'Singin\' in the Rain (Gene Kelly & Debbie Reynolds)',
          'It\'s a Wonderful Life (James Stewart & Donna Reed)',
          'Rear Window (Alfred Hitchcock & Grace Kelly)'
        ],
        fieldKey: 'movieTitle'
      },
      {
        id: 'matinee_focus',
        title: 'What part of the movie would you like to explore?',
        promptQuestion: 'What interests you most about this film?',
        inputType: 'choice',
        choices: [
          { label: 'Unforgettable Scenes & Dialogue', value: 'scenes', icon: '🍿', description: 'Famous quotes and emotional moments' },
          { label: 'Hollywood Golden Era Secrets', value: 'hollywood_secrets', icon: '✨', description: 'Casting stories, costumes, and director secrets' },
          { label: 'Group Movie Review & Ratings', value: 'ratings', icon: '⭐', description: 'Give your 5-star review and room discussion' }
        ],
        fieldKey: 'matineeFocus'
      },
      {
        id: 'favorite_scene',
        title: 'What was your favorite moment or line?',
        promptQuestion: 'What scene gave you goosebumps or made you smile?',
        inputType: 'voice',
        placeholder: 'e.g., When they sing La Marseillaise in Casablanca, or Julie Andrews twirling on the green hilltop...',
        fieldKey: 'favoriteScene'
      }
    ],
    aiPromptTemplate: 'Create a delightful Silver Screen Movie Club discussion for older adults. Film: {movieTitle}, Focus: {matineeFocus}, Favorite scene: {favoriteScene}. Include iconic legal-safe quotes, behind-the-scenes Hollywood history, and 3 lively questions for the audience.',
    outputType: 'story'
  },
  {
    id: 'ask-ai-anything',
    slug: 'ask-ai-anything',
    title: 'Ask AI Anything',
    category: 'learning',
    categoryLabel: 'Ask Anything',
    description: 'Ask any question you have ever wondered about in plain language — like having a friendly encyclopedic friend.',
    icon: '✨',
    estimatedMinutes: 5,
    audience: 'all',
    groupCompatible: true,
    difficulty: 'relaxed',
    saveCapability: true,
    printCapability: true,
    steps: [
      {
        id: 'q1',
        title: 'What would you like to know?',
        promptQuestion: 'What have you always wondered about, or what would you like explained simply today?',
        speakHint: 'Press the microphone and ask your question naturally.',
        inputType: 'voice',
        placeholder: 'e.g., Why is the sky blue? How did the Panama Canal get built? What makes sourdough bread rise?',
        exampleAnswers: [
          'How does microwave heating work?',
          'Who invented the ice cream cone at the 1904 St. Louis World Fair?',
          'What is the history of the Brooklyn Dodgers in the 1950s?',
          'How do hummingbirds stay still in mid-air?'
        ],
        fieldKey: 'question'
      },
      {
        id: 'q2',
        title: 'How should we explain it?',
        promptQuestion: 'What kind of explanation would you prefer?',
        inputType: 'choice',
        choices: [
          { label: 'Simple & Clear (Short)', value: 'simple', icon: '🌱', description: 'Just the fun facts in 2-3 friendly paragraphs' },
          { label: 'Detailed Story', value: 'story', icon: '📖', description: 'An engaging historical or scientific story' },
          { label: 'Fun Facts List', value: 'bullets', icon: '✨', description: '5 fascinating takeaways' }
        ],
        fieldKey: 'style'
      }
    ],
    aiPromptTemplate: 'Explain the following topic for an older adult audience warmly, clearly, with zero technical jargon. Question: {question}. Format style: {style}.',
    outputType: 'story'
  },
  {
    id: '1960s-trivia',
    slug: '1960s-trivia',
    title: '1960s Trivia',
    category: 'trivia',
    categoryLabel: '1960s Trivia',
    description: 'Relive the grooviest decade with entertaining questions on television comedies, classic songs, and memorable headlines.',
    icon: '📺',
    estimatedMinutes: 10,
    audience: 'all',
    groupCompatible: true,
    difficulty: 'standard',
    saveCapability: true,
    printCapability: true,
    featured: true,
    steps: [
      {
        id: 'topic',
        title: 'Choose your 1960s topic',
        promptQuestion: 'Which 1960s topic sounds most fun right now?',
        inputType: 'choice',
        choices: [
          { label: 'Classic Television (Bewitched, Andy Griffith, Ed Sullivan)', value: 'tv', icon: '📺' },
          { label: 'Hit Songs (The Beatles, Motown, Simon & Garfunkel)', value: 'music', icon: '🎵' },
          { label: 'Movies & Broadway (Sound of Music, West Side Story)', value: 'movies', icon: '🎬' },
          { label: 'Everyday Life & Fads (Drive-ins, Prices, Food)', value: 'lifestyle', icon: '🍔' }
        ],
        fieldKey: 'topic'
      },
      {
        id: 'level',
        title: 'Difficulty level',
        promptQuestion: 'How challenging should these questions be?',
        inputType: 'choice',
        choices: [
          { label: 'Fun & Relaxed (Great for everyone)', value: 'relaxed', icon: '😊' },
          { label: 'Standard (Good mix)', value: 'standard', icon: '🧠' },
          { label: 'Super Trivia Fan (Challenging)', value: 'challenging', icon: '🏆' }
        ],
        fieldKey: 'difficulty'
      }
    ],
    aiPromptTemplate: 'Generate 5 engaging 1960s trivia questions with 4 multiple choice options, a correct answer, and an entertaining reminiscence nugget for topic: {topic}, difficulty: {difficulty}.',
    outputType: 'trivia_session'
  },
  {
    id: 'remember-when',
    slug: 'remember-when',
    title: 'Remember When?',
    category: 'memories',
    categoryLabel: 'Reminiscence',
    description: 'A signature reminiscence activity. There are no wrong answers — just warm memories of first cars, favorite songs, and neighborhood life.',
    icon: '📷',
    estimatedMinutes: 15,
    audience: 'all',
    groupCompatible: true,
    difficulty: 'relaxed',
    saveCapability: true,
    printCapability: true,
    featured: true,
    steps: [
      {
        id: 'decade',
        title: 'Pick a decade to visit',
        promptQuestion: 'Which decade would you love to talk about today?',
        inputType: 'choice',
        choices: [
          { label: 'The 1940s', value: '1940s', icon: '📻' },
          { label: 'The 1950s', value: '1950s', icon: '🎙️' },
          { label: 'The 1960s', value: '1960s', icon: '🎸' },
          { label: 'The 1970s', value: '1970s', icon: '🪩' },
          { label: 'The 1980s', value: '1980s', icon: '📼' }
        ],
        fieldKey: 'decade'
      },
      {
        id: 'theme',
        title: 'What memory topic sounds warm?',
        promptQuestion: 'What would you like to remember together?',
        inputType: 'choice',
        choices: [
          { label: 'My First Car & Saturday Nights', value: 'first_car', icon: '🚗' },
          { label: 'What Foods Remind You of Childhood?', value: 'food', icon: '🍲' },
          { label: 'Our Favorite Neighborhood Hangout', value: 'neighborhood', icon: '🏡' },
          { label: 'The Songs That Take You Immediately Back', value: 'music', icon: '🎶' },
          { label: 'What Did a Movie Ticket or Soda Cost?', value: 'prices', icon: '🎟️' }
        ],
        fieldKey: 'theme'
      },
      {
        id: 'user_story',
        title: 'Tell us a little piece of your memory',
        promptQuestion: 'What comes to your mind when you think of this? Speak or type whatever you remember.',
        speakHint: 'Just speak naturally — even one sentence is wonderful.',
        inputType: 'voice',
        placeholder: 'e.g., We had a 1957 Chevy Bel Air in turquoise, and on Friday nights we went to the drive-in diner for 15-cent milkshakes...',
        fieldKey: 'userStory'
      }
    ],
    aiPromptTemplate: 'Transform this reminiscence memory into a treasured, poetic keepsake story while preserving the user original voice: Decade {decade}, Theme {theme}, User memory: {userStory}.',
    outputType: 'story'
  },
  {
    id: 'group-story',
    slug: 'group-story',
    title: 'AI Creates Our Group Story',
    category: 'create',
    categoryLabel: 'Group Storytelling',
    description: 'The room calls out ideas — a city, a hero, a mystery suitcase — and AI weaves a hilarious or heartwarming story live!',
    icon: '🎭',
    estimatedMinutes: 15,
    audience: 'group',
    groupCompatible: true,
    difficulty: 'relaxed',
    saveCapability: true,
    printCapability: true,
    featured: true,
    steps: [
      {
        id: 'setting',
        title: 'Where should our story take place?',
        promptQuestion: 'Call out a city or setting for our adventure:',
        inputType: 'text',
        placeholder: 'e.g., Miami Beach, Brooklyn in 1962, Paris, A cruise ship in the Caribbean',
        exampleAnswers: ['Miami Beach', 'Catskills Summer Resort in 1968', 'Chicago Wrigley Field', 'Rome Italy'],
        fieldKey: 'setting'
      },
      {
        id: 'hero',
        title: 'Who is our main hero?',
        promptQuestion: 'Who should star in our story?',
        inputType: 'text',
        placeholder: 'e.g., A 92-year-old grandmother named Ruth who loves bowling',
        exampleAnswers: [
          'A 92-year-old grandmother named Ruth who secretly drives a Corvette',
          'Grandpa Joe, a retired baseball coach with a lucky silver dollar',
          'Two best friends, Evelyn and Mildred, on an unexpected road trip'
        ],
        fieldKey: 'hero'
      },
      {
        id: 'plot',
        title: 'What surprising thing happens?',
        promptQuestion: 'What mystery, surprise, or hilarious mix-up occurs?',
        inputType: 'text',
        placeholder: 'e.g., They discover a vintage suitcase full of diamonds and a map',
        exampleAnswers: [
          'They discover a vintage suitcase full of diamonds and a recipe for the world best cheesecake',
          'Their pet parrot enters and wins a singing contest at the senior center',
          'They accidentally get mistaken for visiting international spies at the airport'
        ],
        fieldKey: 'plot'
      },
      {
        id: 'tone',
        title: 'Story style',
        promptQuestion: 'How should the story feel?',
        inputType: 'choice',
        choices: [
          { label: 'Hilarious & Laugh-Out-Loud', value: 'funny', icon: '😂' },
          { label: 'Warm & Heartfelt', value: 'warm', icon: '❤️' },
          { label: 'Exciting Mystery & Adventure', value: 'adventure', icon: '🔍' }
        ],
        fieldKey: 'tone'
      }
    ],
    aiPromptTemplate: 'Create an engaging, easy-to-read, highly entertaining group story set in {setting}, starring {hero}, where {plot}. Style: {tone}. Include vivid dialogue and funny senior-friendly twists.',
    outputType: 'story'
  },
  {
    id: 'create-a-picture',
    slug: 'create-a-picture',
    title: 'Create a Picture Together',
    category: 'create',
    categoryLabel: 'AI Art',
    description: 'Ask AI to paint anything you imagine — from a vintage seaside boardwalk to retired superheroes relaxing by a pool in sunglasses.',
    icon: '🎨',
    estimatedMinutes: 10,
    audience: 'all',
    groupCompatible: true,
    difficulty: 'relaxed',
    saveCapability: true,
    printCapability: true,
    featured: true,
    steps: [
      {
        id: 'subject',
        title: 'What should we paint or create?',
        promptQuestion: 'What picture would you like AI to make for you?',
        inputType: 'voice',
        placeholder: 'e.g., A group of retired superheroes relaxing at a Florida swimming pool with sunglasses',
        exampleAnswers: [
          'A cozy cottage in Vermont with orange pumpkins and autumn maple trees',
          'A vintage 1950s red diner with a shiny jukebox on a rainy evening',
          'A group of retired superheroes relaxing at a Florida swimming pool wearing oversized sunglasses',
          'A golden retriever puppy reading the morning newspaper with reading glasses'
        ],
        fieldKey: 'subject'
      },
      {
        id: 'style',
        title: 'Choose the art style',
        promptQuestion: 'How should the artwork look?',
        inputType: 'choice',
        choices: [
          { label: 'Warm Watercolor Painting', value: 'watercolor', icon: '🖌️', description: 'Soft, gentle, luminous colors' },
          { label: 'Classic Oil Painting', value: 'oil_painting', icon: '🖼️', description: 'Rich, textured museum feel' },
          { label: 'Vintage 1950s Postcard', value: 'vintage_postcard', icon: '📮', description: 'Nostalgic retro travel style' },
          { label: 'Vibrant Storybook Illustration', value: 'storybook', icon: '📚', description: 'Whimsical, colorful and bright' }
        ],
        fieldKey: 'artStyle'
      },
      {
        id: 'extra_detail',
        title: 'Any special detail to add?',
        promptQuestion: 'Add one fun detail to make it unique:',
        inputType: 'text',
        placeholder: 'e.g., Put sunglasses on everyone, add a rainbow, make it sunset',
        exampleAnswers: ['Add everyone wearing funny sunglasses', 'Add a friendly calico cat sleeping nearby', 'Make it golden hour sunset lighting'],
        fieldKey: 'extraDetail'
      }
    ],
    aiPromptTemplate: 'Generate a rich, detailed visual description and illustration for: {subject} with extra details: {extraDetail} in the style of {artStyle}.',
    outputType: 'image'
  },
  {
    id: 'virtual-travel',
    slug: 'virtual-travel',
    title: 'Virtual Travel Club',
    category: 'explore',
    categoryLabel: 'Virtual Travel',
    description: 'Explore Rome, Paris, Jerusalem, Tokyo, or the Grand Canyon with your personal AI tour guide — complete with history, food, and trivia.',
    icon: '✈️',
    estimatedMinutes: 15,
    audience: 'all',
    groupCompatible: true,
    difficulty: 'relaxed',
    saveCapability: true,
    printCapability: true,
    featured: true,
    steps: [
      {
        id: 'destination',
        title: 'Where should we travel today?',
        promptQuestion: 'Select a destination for our armchair vacation:',
        inputType: 'choice',
        choices: [
          { label: 'Rome & The Amalfi Coast, Italy', value: 'Rome', icon: '🏛️' },
          { label: 'Paris & The Eiffel Tower, France', value: 'Paris', icon: '🗼' },
          { label: 'Jerusalem Old City & Western Wall', value: 'Jerusalem', icon: '🕊️' },
          { label: 'Hawaii & Honolulu Beaches', value: 'Hawaii', icon: '🌺' },
          { label: 'Tokyo & Cherry Blossoms, Japan', value: 'Tokyo', icon: '🌸' },
          { label: 'The Grand Canyon & Route 66', value: 'Grand Canyon', icon: '🏜️' }
        ],
        fieldKey: 'destination'
      },
      {
        id: 'focus',
        title: 'What would you like to experience most?',
        promptQuestion: 'What part of the visit excites you?',
        inputType: 'choice',
        choices: [
          { label: 'Famous Landmarks & History', value: 'history', icon: '🏰' },
          { label: 'Delicious Local Food & Cafes', value: 'food', icon: '🍝' },
          { label: 'Scenic Strolls & Secret Corners', value: 'scenic', icon: '🌿' }
        ],
        fieldKey: 'focus'
      }
    ],
    aiPromptTemplate: 'Act as a warm, delightful tour guide leading a senior group tour through {destination}, focusing on {focus}. Include: Welcome, 3 iconic stops, what food we would order at lunch, a fun local trivia question, and a conversation prompt for the group.',
    outputType: 'travel_guide'
  },
  {
    id: 'story-for-grandchild',
    slug: 'story-for-grandchild',
    title: 'Story for My Grandchild',
    category: 'family',
    categoryLabel: 'Family Story',
    description: 'Create a custom adventure or bedtime story starring your grandchild, their favorite animals, and a warm moral.',
    icon: '🧸',
    estimatedMinutes: 8,
    audience: 'family',
    groupCompatible: false,
    difficulty: 'relaxed',
    saveCapability: true,
    printCapability: true,
    steps: [
      {
        id: 'child_name',
        title: "What is your grandchild's name?",
        promptQuestion: 'Grandchild name and age:',
        speakHint: 'You can speak their name and age.',
        inputType: 'voice',
        placeholder: 'e.g., Uri, age 7 (or Maya, age 5)',
        exampleAnswers: ['Uri, age 7', 'Maya, age 5', 'Benjamin, age 9', 'Emma, age 4'],
        fieldKey: 'childName'
      },
      {
        id: 'interest',
        title: 'What does your grandchild love?',
        promptQuestion: 'Pick their favorite passion:',
        inputType: 'choice',
        choices: [
          { label: 'Dinosaurs & Fossils', value: 'dinosaurs', icon: '🦖' },
          { label: 'Animals & Puppies', value: 'animals', icon: '🐶' },
          { label: 'Outer Space & Rockets', value: 'space', icon: '🚀' },
          { label: 'Baseball & Sports', value: 'sports', icon: '⚾' },
          { label: 'Cars, Trains & Trucks', value: 'vehicles', icon: '🚂' },
          { label: 'Fairies, Magic & Castles', value: 'magic', icon: '✨' }
        ],
        fieldKey: 'interest'
      },
      {
        id: 'story_type',
        title: 'What kind of story?',
        promptQuestion: 'What tone would they love tonight?',
        inputType: 'choice',
        choices: [
          { label: 'Funny & Laughable', value: 'funny', icon: '😄' },
          { label: 'Gentle Bedtime Story (Sweet & Calming)', value: 'bedtime', icon: '🌙' },
          { label: 'Exciting Adventure', value: 'adventure', icon: '🌟' }
        ],
        fieldKey: 'storyType'
      }
    ],
    aiPromptTemplate: 'Write a delightful, personalized children story starring {childName}, featuring {interest}, written with a {storyType} tone. Add a special loving closing message from their grandparent.',
    outputType: 'story'
  },
  {
    id: 'photo-story',
    slug: 'photo-story',
    title: 'Tell the Story Behind This Photo',
    category: 'memories',
    categoryLabel: 'Photo Memory',
    description: 'Upload an old snapshot. Answer 5 friendly questions. AI turns your memory into a timeless heirloom.',
    icon: '🖼️',
    estimatedMinutes: 12,
    audience: 'all',
    groupCompatible: true,
    difficulty: 'relaxed',
    saveCapability: true,
    printCapability: true,
    steps: [
      {
        id: 'photo_upload',
        title: 'Select or take a photo',
        promptQuestion: 'Upload an old photograph from your computer or phone, or choose one of our vintage sample photos:',
        inputType: 'photo',
        fieldKey: 'photoUrl'
      },
      {
        id: 'who',
        title: 'Who is in this picture?',
        promptQuestion: 'Who are the people in this photograph?',
        speakHint: 'Say their names or relations, like "My mother Rose and my sister Shirley".',
        inputType: 'voice',
        placeholder: 'e.g., That was my husband Harry and me on our wedding day in Brooklyn...',
        fieldKey: 'who'
      },
      {
        id: 'where_when',
        title: 'Where and approximately what year was it?',
        promptQuestion: 'Where was this taken and about what year?',
        inputType: 'voice',
        placeholder: 'e.g., Lake George, New York, summer of 1964',
        fieldKey: 'whereWhen'
      },
      {
        id: 'what_happened',
        title: 'What do you remember most about that day?',
        promptQuestion: 'What was happening in that moment, or what funny or sweet detail do you recall?',
        inputType: 'voice',
        placeholder: 'e.g., It was so hot that the ice cream melted in Harry hands before we took the picture, and we could not stop laughing...',
        fieldKey: 'whatHappened'
      },
      {
        id: 'message',
        title: 'What would you want future generations to know?',
        promptQuestion: 'What lesson, feeling, or message would you love your grandchildren to know about this time?',
        inputType: 'voice',
        placeholder: 'e.g., We did not have much money back then, but we had so much love and laughter every single weekend.',
        fieldKey: 'messageForKids'
      }
    ],
    aiPromptTemplate: 'Create a polished, touching family keepsake story for this photograph. Who: {who}. Where/When: {whereWhen}. What happened: {whatHappened}. Message for grandchildren: {messageForKids}. Keep the original voice authentic.',
    outputType: 'memory_card'
  },
  {
    id: 'family-recipe-keeper',
    slug: 'family-recipe-keeper',
    title: 'Family Recipe Keeper',
    category: 'food',
    categoryLabel: 'Family Recipes',
    description: '“My mother used to make chicken soup…” Speak your recipe and memories. AI formats the ingredients, steps, and family story into Our Family Cookbook.',
    icon: '🍲',
    estimatedMinutes: 10,
    audience: 'all',
    groupCompatible: false,
    difficulty: 'relaxed',
    saveCapability: true,
    printCapability: true,
    steps: [
      {
        id: 'recipe_name',
        title: 'What is the recipe called?',
        promptQuestion: 'What is the name of this family dish?',
        inputType: 'voice',
        placeholder: 'e.g., Grandma Frieda Golden Matzo Ball Soup (or Aunt Marie Lasagna)',
        fieldKey: 'recipeName'
      },
      {
        id: 'origin',
        title: 'Who taught you to make it?',
        promptQuestion: 'Who did this recipe come from and what is special about it?',
        inputType: 'voice',
        placeholder: 'e.g., My mother Frieda, who made it every Friday night and for Passover seders.',
        fieldKey: 'originStory'
      },
      {
        id: 'ingredients',
        title: 'Tell us the ingredients you remember',
        promptQuestion: 'What ingredients go into it? (Don\'t worry about exact measurements if you pinch and taste!)',
        inputType: 'voice',
        placeholder: 'e.g., A whole chicken, carrots, celery, dill, parsnips, onions, salt, pepper, and seltzer water for fluffy matzo balls...',
        fieldKey: 'ingredients'
      },
      {
        id: 'instructions',
        title: 'How do you prepare it?',
        promptQuestion: 'How do you put it all together? Any special secrets or family tips?',
        inputType: 'voice',
        placeholder: 'e.g., Simmer on low heat for at least 3 hours. Secret: always chill the matzo ball batter for 30 minutes before rolling!',
        fieldKey: 'directions'
      }
    ],
    aiPromptTemplate: 'Organize this family recipe into a professional heirloom cookbook format: Recipe Name: {recipeName}, Heritage Story: {originStory}, Ingredients: {ingredients}, Preparation & Secrets: {directions}.',
    outputType: 'recipe'
  },
  {
    id: 'scam-detective',
    slug: 'scam-detective',
    title: 'Is This a Scam?',
    category: 'safety',
    categoryLabel: 'Scam Detective',
    description: 'Paste a suspicious text or upload an email screenshot. AI analyzes urgency, money requests, and gift cards to give you safe, clear advice.',
    icon: '🛡️',
    estimatedMinutes: 5,
    audience: 'all',
    groupCompatible: true,
    difficulty: 'relaxed',
    saveCapability: true,
    printCapability: true,
    featured: true,
    steps: [
      {
        id: 'input_text',
        title: 'Paste the message or describe what happened',
        promptQuestion: 'Paste the text message, email words, or describe what the caller said:',
        inputType: 'voice',
        placeholder: 'e.g., "URGENT: Your bank account is suspended. Click this link immediately to verify your SSN" or "Grandpa I got into an accident in Mexico send $1,000 Apple gift cards..."',
        exampleAnswers: [
          'Message from "Bank of America" saying my card is locked and to click a link with a code.',
          'Call saying I won a $2.5 million Publishers Clearing House sweepstakes but must pay $500 taxes in gift cards.',
          'Text saying a package is delayed and asking for my credit card to pay a $1.50 redelivery fee.'
        ],
        fieldKey: 'suspiciousText'
      }
    ],
    aiPromptTemplate: 'Analyze this message for scam signals: {suspiciousText}. Look for: Urgency, Money requests, Gift cards, Suspicious links, Threats, Private info requests, Impersonation. Provide: 1. Safety verdict (NO OBVIOUS WARNING SIGNS FOUND or THIS MAY BE SUSPICIOUS), 2. What I noticed, 3. Exactly what to do next.',
    outputType: 'scam_report'
  }
];

export const getCategoryIcon = (category: string): string => {
  switch (category) {
    case 'trivia': return '🧠';
    case 'memories': return '📷';
    case 'create': return '🎨';
    case 'games': return '🎲';
    case 'explore': return '✈️';
    case 'food': return '🍲';
    case 'hobbies': return '🌱';
    case 'family': return '👨‍👩‍👧';
    case 'learning': return '📚';
    case 'tech_help': return '📱';
    case 'safety': return '🛡️';
    default: return '✨';
  }
};
