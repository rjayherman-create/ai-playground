export interface HolidayProgram {
  id: string;
  name: string;
  category: 'holiday' | 'seasonal' | 'culture';
  month: string;
  season: 'Spring' | 'Summer' | 'Autumn' | 'Winter';
  suggestedTheme: string;
  activityTitle: string;
  description: string;
  recommendedDuration: number;
  highlightIcon: string;
}

export const seasonalCalendarEvents: HolidayProgram[] = [
  {
    id: 'valentines-day',
    name: "Valentine's Day & Love Stories",
    category: 'holiday',
    month: 'February',
    season: 'Winter',
    suggestedTheme: 'How We Met & Romantic Standards',
    activityTitle: 'Remembering How We Met & Frank Sinatra Love Ballads',
    description: 'A heartwarming session where residents share first dates, marriage memories, and favorite romantic songs.',
    recommendedDuration: 30,
    highlightIcon: '❤️'
  },
  {
    id: 'presidents-day',
    name: "Presidents' Day & American History",
    category: 'holiday',
    month: 'February',
    season: 'Winter',
    suggestedTheme: 'Famous Presidents, White House Trivia & Great Speeches',
    activityTitle: 'Who Said It? Presidential Quotes & History Trivia',
    description: 'Lincoln, FDR, JFK, and Eisenhower trivia and memories of where residents were during historic moments.',
    recommendedDuration: 30,
    highlightIcon: '🦅'
  },
  {
    id: 'purim',
    name: 'Purim Celebration',
    category: 'holiday',
    month: 'March',
    season: 'Spring',
    suggestedTheme: 'Hamantaschen, Costumes & Joyous Festivities',
    activityTitle: 'Purim Traditions & The Sweetest Hamantaschen Secrets',
    description: 'Celebrating courage, sweet bakery traditions, and humorous group stories.',
    recommendedDuration: 30,
    highlightIcon: '🎭'
  },
  {
    id: 'first-day-spring',
    name: 'First Day of Spring',
    category: 'seasonal',
    month: 'March',
    season: 'Spring',
    suggestedTheme: 'Gardens, Tulips & Springtime Memories',
    activityTitle: 'Spring Awakening & Creating Our Community Flower Garden',
    description: 'Welcoming the warm sunshine, cherry blossoms, and blooming gardens.',
    recommendedDuration: 20,
    highlightIcon: '🌷'
  },
  {
    id: 'baseball-opening',
    name: 'Baseball Opening Day',
    category: 'culture',
    month: 'April',
    season: 'Spring',
    suggestedTheme: 'Brooklyn Dodgers, Babe Ruth, Mickey Mantle & Hot Dogs',
    activityTitle: 'Take Me Out to the Ballgame: Classic Baseball Trivia',
    description: 'Relive the golden age of baseball, stadium snacks, and legendary pennant races.',
    recommendedDuration: 45,
    highlightIcon: '⚾'
  },
  {
    id: 'passover',
    name: 'Passover / Pesach',
    category: 'holiday',
    month: 'April',
    season: 'Spring',
    suggestedTheme: 'Family Seders, Four Questions & Grandma\'s Matzo Balls',
    activityTitle: 'Our Family Seder Memories & The Story of Freedom',
    description: 'Sharing traditions across generations, Passover songs, and favorite dishes.',
    recommendedDuration: 30,
    highlightIcon: '🍷'
  },
  {
    id: 'easter',
    name: 'Easter Joy',
    category: 'holiday',
    month: 'April',
    season: 'Spring',
    suggestedTheme: 'Easter Parades, Spring Bonnets & Family Dinners',
    activityTitle: 'The 5th Avenue Easter Parade & Classic Holiday Standards',
    description: 'Remembering Irving Berlin\'s Easter Parade, Sunday best outfits, and spring family brunches.',
    recommendedDuration: 30,
    highlightIcon: '🐣'
  },
  {
    id: 'mothers-day',
    name: "Mother's Day Keepsakes",
    category: 'holiday',
    month: 'May',
    season: 'Spring',
    suggestedTheme: 'Honoring Mothers, Grandmothers & Timeless Advice',
    activityTitle: 'Wise Words from Mom & Creating A Family Tribute Poem',
    description: 'Celebrating the women who raised us with stories of kindness, laughter, and family recipes.',
    recommendedDuration: 30,
    highlightIcon: '💐'
  },
  {
    id: 'memorial-day',
    name: 'Memorial Day Tribute',
    category: 'holiday',
    month: 'May',
    season: 'Spring',
    suggestedTheme: 'Honoring Service, Big Band Tunes & Hometown Parades',
    activityTitle: 'A Nation Remembers: Patriotic Tunes & Veteran Stories',
    description: 'Honoring military heroes and remembering community parades with brass bands.',
    recommendedDuration: 30,
    highlightIcon: '🎖️'
  },
  {
    id: 'fathers-day',
    name: "Father's Day Stories",
    category: 'holiday',
    month: 'June',
    season: 'Summer',
    suggestedTheme: 'Dad\'s First Car, Tool Benches & Fishing Trips',
    activityTitle: 'Dads, Grandpas & Favorite Lessons Learned',
    description: 'Remembering our fathers\' work ethic, gentle humor, and Saturday projects.',
    recommendedDuration: 30,
    highlightIcon: '🎣'
  },
  {
    id: 'fourth-of-july',
    name: 'Fourth of July Independence Day',
    category: 'holiday',
    month: 'July',
    season: 'Summer',
    suggestedTheme: 'Boardwalk Fireworks, Ice Cream & Sousa Marches',
    activityTitle: 'Stars & Stripes: American Summer Memories & Trivia',
    description: 'Watermelon slices, backyard cookouts, sparklers, and patriotic John Philip Sousa tunes.',
    recommendedDuration: 45,
    highlightIcon: '🎆'
  },
  {
    id: 'rosh-hashanah',
    name: 'Rosh Hashanah (Jewish New Year)',
    category: 'holiday',
    month: 'September',
    season: 'Autumn',
    suggestedTheme: 'Apples & Honey, The Shofar & New Beginnings',
    activityTitle: 'A Sweet New Year: Apple Cake Recipes & Holiday Blessings',
    description: 'Reflections on family gatherings, sounding the shofar, and sweet new beginnings.',
    recommendedDuration: 30,
    highlightIcon: '🍯'
  },
  {
    id: 'yom-kippur',
    name: 'Yom Kippur Reflection',
    category: 'holiday',
    month: 'September',
    season: 'Autumn',
    suggestedTheme: 'Contemplation, Forgiveness & Meaningful Traditions',
    activityTitle: 'Words of Wisdom & Lifelong Lessons on Kindness',
    description: 'A gentle, contemplative discussion on what matters most in life.',
    recommendedDuration: 20,
    highlightIcon: '🕊️'
  },
  {
    id: 'sukkot',
    name: 'Sukkot Harvest Celebration',
    category: 'holiday',
    month: 'October',
    season: 'Autumn',
    suggestedTheme: 'The Sukkah Under the Stars & Autumn Harvest',
    activityTitle: 'Building the Sukkah & Remembering Autumn Harvests',
    description: 'Autumn foliage, fruits, and hospitality under the stars.',
    recommendedDuration: 30,
    highlightIcon: '🌿'
  },
  {
    id: 'halloween',
    name: 'Halloween & Fall Costumes',
    category: 'holiday',
    month: 'October',
    season: 'Autumn',
    suggestedTheme: 'Classic Costumes, Trick-or-Treating in the 1950s',
    activityTitle: 'Homemade Costumes & Classic Monster Movie Fun',
    description: 'Remembering dime-store masks, popcorn balls, and Vincent Price movies.',
    recommendedDuration: 30,
    highlightIcon: '🎃'
  },
  {
    id: 'veterans-day',
    name: 'Veterans Day Tribute',
    category: 'holiday',
    month: 'November',
    season: 'Autumn',
    suggestedTheme: 'Honoring Courage, USO Shows & Glenn Miller Tunes',
    activityTitle: 'Echoes of Honor: Stories of Courage & Camaraderie',
    description: 'Saluting our resident veterans and listening to Boogie Woogie Bugle Boy.',
    recommendedDuration: 45,
    highlightIcon: '🇺🇸'
  },
  {
    id: 'thanksgiving',
    name: 'Thanksgiving & Gratitude',
    category: 'holiday',
    month: 'November',
    season: 'Autumn',
    suggestedTheme: 'Family Tables, Roast Turkey & The Macy\'s Parade',
    activityTitle: 'What We Are Thankful For & Macy\'s Thanksgiving Parade Trivia',
    description: 'Giant parade balloons, pumpkin pie secrets, and sharing blessings around the room.',
    recommendedDuration: 45,
    highlightIcon: '🦃'
  },
  {
    id: 'hanukkah',
    name: 'Hanukkah Festival of Lights',
    category: 'holiday',
    month: 'December',
    season: 'Winter',
    suggestedTheme: 'Menorahs, Crispy Latkes & The Dreidel Game',
    activityTitle: 'Festival of Lights: Latke Secrets & Hanukkah Songs',
    description: 'Lighting the candles, applesauce vs. sour cream debates, and cheerful songs.',
    recommendedDuration: 30,
    highlightIcon: '🕎'
  },
  {
    id: 'christmas',
    name: 'Christmas Memories',
    category: 'holiday',
    month: 'December',
    season: 'Winter',
    suggestedTheme: 'Nat King Cole, Bing Crosby & Tree Trimming',
    activityTitle: 'White Christmas: Classic Carols & Winter Traditions',
    description: 'Singing along to holiday standards, remembering department store windows, and warm cocoa.',
    recommendedDuration: 45,
    highlightIcon: '🎄'
  },
  {
    id: 'new-years',
    name: "New Year's Eve Celebration",
    category: 'holiday',
    month: 'December',
    season: 'Winter',
    suggestedTheme: 'Times Square Ball Drop & Guy Lombardo Big Band',
    activityTitle: 'Auld Lang Syne: Times Square Memories & Hopes for the Year Ahead',
    description: 'Confetti, noisemakers, Guy Lombardo and his Royal Canadians, and toasts to friendship.',
    recommendedDuration: 30,
    highlightIcon: '🥂'
  }
];
