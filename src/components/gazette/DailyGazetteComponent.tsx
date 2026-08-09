import React, { useState } from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { aiProvider } from '../../services/aiProvider';
import {
  Newspaper,
  Sun,
  CloudSun,
  CloudRain,
  Cloud,
  Wind,
  Trophy,
  Volume2,
  Printer,
  Sparkles,
  MapPin,
  Calendar,
  ArrowLeft,
  ChevronRight,
  TrendingUp,
  Award,
  Clock,
  RefreshCw,
  Search
} from 'lucide-react';

interface NewsItem {
  id: string;
  category: 'World' | 'Good News' | 'Science & Nature' | 'Community & Arts';
  headline: string;
  summary: string;
  source: string;
  timeAgo: string;
  icon: string;
}

interface SportsGame {
  id: string;
  league: 'MLB' | 'NFL' | 'NBA' | 'Golf' | 'Classic History';
  teams: string;
  scoreOrDetail: string;
  status: string;
  nugget: string;
}

export const DailyGazetteComponent: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { speakText, isSpeaking, stopSpeaking } = useAccessibility();

  const [selectedCity, setSelectedCity] = useState('New York, NY');
  const [customCityInput, setCustomCityInput] = useState('');
  const [currentWeather, setCurrentWeather] = useState({
    city: 'New York, NY',
    temp: '74°F',
    condition: 'Mostly Sunny & Gentle Breeze',
    highLow: 'High 78° • Low 62°',
    humidity: '48%',
    wind: '7 mph SW',
    advice: 'A delightful afternoon for sitting out on the garden patio or taking a brisk stroll!',
    icon: '☀️'
  });

  const [sportsCategory, setSportsCategory] = useState<'all' | 'MLB' | 'NFL' | 'Golf' | 'history'>('all');

  const popularCities = [
    { city: 'New York, NY', temp: '74°F', cond: 'Mostly Sunny', icon: '☀️', highLow: 'H: 78° L: 62°', advice: 'Pleasant summer breeze in the shade.' },
    { city: 'Boca Raton, FL', temp: '86°F', cond: 'Warm & Sunny', icon: '🌴', highLow: 'H: 89° L: 76°', advice: 'Drink plenty of cold water and enjoy the air-conditioned lounge!' },
    { city: 'Chicago, IL', temp: '71°F', cond: 'Clear Lakefront Skies', icon: '🌤️', highLow: 'H: 75° L: 58°', advice: 'Light cardigan recommended for early morning.' },
    { city: 'Los Angeles, CA', temp: '78°F', cond: 'Golden Sunshine', icon: '☀️', highLow: 'H: 82° L: 64°', advice: 'A gorgeous afternoon with crystal blue skies.' },
    { city: 'Denver, CO', temp: '69°F', cond: 'Crisp Mountain Breeze', icon: '🏔️', highLow: 'H: 74° L: 52°', advice: 'Fresh clean air and beautiful sunshine.' }
  ];

  const newsHeadlines: NewsItem[] = [
    {
      id: 'n-1',
      category: 'Good News',
      headline: 'Historic Restored 1920s Carousel Reopens on Waterfront with Century-Old Brass Ring Game',
      summary: 'Volunteers and master woodcarvers spent three years painstakingly restoring 54 hand-carved wooden horses and sea dragons to celebrate a century of family joy.',
      source: 'Daily Gazette Heritage',
      timeAgo: '1 hour ago',
      icon: '🎠'
    },
    {
      id: 'n-2',
      category: 'Science & Nature',
      headline: 'Monarch Butterfly Migration Reaches Peak Along Eastern Coastline with Record Numbers',
      summary: 'Biologists report millions of vibrant orange butterflies fluttering through wildflower sanctuaries on their annual 2,500-mile journey south.',
      source: 'Nature & Wildlife Daily',
      timeAgo: '3 hours ago',
      icon: '🦋'
    },
    {
      id: 'n-3',
      category: 'Community & Arts',
      headline: 'Community Orchestra Delights 500 Residents with Beloved Broadway Classics in the Park',
      summary: 'From The Sound of Music and Fiddler on the Roof to West Side Story, generations joined together in a joyful sing-along under the afternoon trees.',
      source: 'Arts & Culture Dispatch',
      timeAgo: '4 hours ago',
      icon: '🎻'
    },
    {
      id: 'n-4',
      category: 'World',
      headline: 'New High-Speed Scenic Railway Line Opens Across Swiss Alps with Panoramic Glass Cars',
      summary: 'Travelers can now glide past glacial lakes, snowcapped peaks, and wildflower meadows with zero emissions.',
      source: 'Global Travel Desk',
      timeAgo: '6 hours ago',
      icon: '🏔️'
    }
  ];

  const sportsHighlights: SportsGame[] = [
    {
      id: 's-1',
      league: 'MLB',
      teams: 'New York Yankees vs. Boston Red Sox',
      scoreOrDetail: 'Yankees win 5 - 3 in 9th Inning Rally',
      status: 'Final Score',
      nugget: 'A thrilling 2-run home run into the right-field bleachers sealed the classic rivalry victory.'
    },
    {
      id: 's-2',
      league: 'MLB',
      teams: 'Chicago Cubs vs. St. Louis Cardinals',
      scoreOrDetail: 'Cubs lead 4 - 2 (Bot 7th)',
      status: 'Live Game',
      nugget: 'Beautiful sunshine at Wrigley Field with ivy in full green bloom.'
    },
    {
      id: 's-3',
      league: 'Golf',
      teams: 'The Masters & PGA Highlights',
      scoreOrDetail: 'Legendary Veteran Sinks 40-Foot Birdie Putt',
      status: 'PGA Tour',
      nugget: 'A masterclass in short-game finesse on the pristine greens of Augusta.'
    },
    {
      id: 's-4',
      league: 'Classic History',
      teams: 'This Day in Sports History: Mickey Mantle (1956)',
      scoreOrDetail: 'The 565-Foot Home Run Legend',
      status: 'Golden Era Heritage',
      nugget: 'On this week in baseball history, Mickey Mantle hit one of the longest home runs in major league history, clear over the stadium roof.'
    },
    {
      id: 's-5',
      league: 'NFL',
      teams: 'Green Bay Packers & Sunday Football Preview',
      scoreOrDetail: 'Training Camp & Hall of Fame Game',
      status: 'Football Season',
      nugget: 'Teams prepare with crisp autumn morning scrimmages and classic running drills.'
    }
  ];

  const filteredSports = sportsHighlights.filter((s) => {
    if (sportsCategory === 'all') return true;
    if (sportsCategory === 'history') return s.league === 'Classic History';
    return s.league === sportsCategory;
  });

  const handleCitySelect = (cityObj: typeof popularCities[0]) => {
    setSelectedCity(cityObj.city);
    setCurrentWeather({
      city: cityObj.city,
      temp: cityObj.temp,
      condition: cityObj.cond,
      highLow: cityObj.highLow,
      humidity: '50%',
      wind: '8 mph',
      advice: cityObj.advice,
      icon: cityObj.icon
    });
    speakText(`Weather for ${cityObj.city}: ${cityObj.temp}, ${cityObj.cond}. ${cityObj.advice}`);
  };

  const handleReadAloudGazette = () => {
    const fullText = `Good morning! Here is today's Daily Gazette. 
    First, local weather in ${currentWeather.city}: It is currently ${currentWeather.temp} and ${currentWeather.condition}. ${currentWeather.advice}
    In top news: ${newsHeadlines[0].headline}.
    In sports: ${sportsHighlights[0].teams}. ${sportsHighlights[0].scoreOrDetail}.
    Have a wonderful and blessed day!`;
    speakText(fullText);
  };

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 space-y-8 select-none">
      {/* Newspaper Masthead */}
      <div className="border-b-4 border-double border-stone-800 pb-4 text-center space-y-2">
        <div className="flex flex-wrap items-center justify-between text-xs sm:text-sm font-bold uppercase tracking-widest text-stone-600 border-b border-stone-300 pb-2">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-amber-700" />
            <span>{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</span>
          </div>
          <span className="hidden sm:inline font-serif italic text-stone-800">
            “Good Morning to Our Readers Across the Nation”
          </span>
          <div className="flex items-center gap-2">
            <span className="bg-amber-100 text-stone-950 px-2.5 py-0.5 rounded-full border border-amber-300">
              Edition No. 1,482
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          <button
            onClick={onBack}
            className="btn-senior bg-stone-200 text-stone-800 hover:bg-stone-300 text-xs font-bold no-print"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </button>

          <h1 className="text-3xl sm:text-6xl font-black font-serif tracking-tight text-navy-950">
            THE DAILY GAZETTE
          </h1>

          <div className="flex items-center gap-2 no-print">
            <button
              onClick={handleReadAloudGazette}
              className="btn-senior bg-emerald-700 text-white hover:bg-emerald-800 text-xs font-bold shadow-md"
            >
              <Volume2 className="w-4 h-4 text-amber-300" />
              {isSpeaking ? 'Reading Gazette...' : 'Read Aloud'}
            </button>
            <button
              onClick={() => window.print()}
              className="btn-senior bg-stone-800 text-white hover:bg-stone-900 text-xs font-bold print-keep"
            >
              <Printer className="w-4 h-4" /> Print Edition
            </button>
          </div>
        </div>
      </div>

      {/* Top Banner: Weather & Climate Station */}
      <div className="card-senior border-4 border-amber-400 bg-gradient-to-r from-amber-50 via-white to-sky-50 p-6 sm:p-8 shadow-warm-lg space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-3">
          <div className="flex items-center gap-3">
            <span className="text-4xl">{currentWeather.icon}</span>
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-amber-900">
                Weather & Comfort Forecast
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-950">
                {currentWeather.city} • {currentWeather.temp}
              </h2>
            </div>
          </div>

          {/* Quick Popular City Switchers */}
          <div className="flex flex-wrap gap-1.5 no-print">
            {popularCities.map((pc, idx) => (
              <button
                key={idx}
                onClick={() => handleCitySelect(pc)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                  selectedCity === pc.city
                    ? 'bg-navy-950 text-white border-navy-950 shadow-sm'
                    : 'bg-white text-stone-700 border-stone-300 hover:bg-amber-100'
                }`}
              >
                {pc.city.split(',')[0]} ({pc.temp})
              </button>
            ))}
          </div>
        </div>

        {/* Detailed Weather Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center sm:text-left">
          <div className="bg-white/80 p-4 rounded-2xl border border-stone-200 space-y-1">
            <span className="text-xs font-bold text-stone-500 uppercase">Outlook</span>
            <div className="text-lg font-black text-navy-950">{currentWeather.condition}</div>
            <div className="text-xs text-stone-600 font-bold">{currentWeather.highLow}</div>
          </div>

          <div className="bg-white/80 p-4 rounded-2xl border border-stone-200 space-y-1">
            <span className="text-xs font-bold text-stone-500 uppercase">Breeze & Air</span>
            <div className="text-lg font-black text-navy-950">{currentWeather.wind}</div>
            <div className="text-xs text-stone-600 font-bold">Humidity {currentWeather.humidity}</div>
          </div>

          <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-300 space-y-1 sm:col-span-1">
            <span className="text-xs font-bold text-emerald-800 uppercase flex items-center gap-1">
              <Sun className="w-3.5 h-3.5" /> Senior Comfort Tip
            </span>
            <p className="text-xs sm:text-sm font-serif italic text-emerald-950 leading-snug">
              “{currentWeather.advice}”
            </p>
          </div>
        </div>
      </div>

      {/* Main Newspaper Grid: 2 Columns (Headlines Left, Sports & History Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Columns: Top Headlines & Good News */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between border-b-2 border-stone-800 pb-2">
            <h2 className="text-2xl sm:text-3xl font-black font-serif text-navy-950 flex items-center gap-2">
              <Newspaper className="w-6 h-6 text-amber-700" />
              Today’s Top Stories & Uplifting News
            </h2>
            <span className="text-xs font-bold uppercase text-stone-500">
              Positive & Verified
            </span>
          </div>

          {/* Lead Story */}
          <div className="card-senior border-3 border-stone-300 bg-white p-6 sm:p-8 space-y-3 shadow-warm-md">
            <div className="flex items-center gap-2">
              <span className="text-2xl">{newsHeadlines[0].icon}</span>
              <span className="text-xs font-black uppercase text-amber-900 bg-amber-100 px-2.5 py-0.5 rounded-full">
                {newsHeadlines[0].category}
              </span>
              <span className="text-xs text-stone-500 font-bold ml-auto">{newsHeadlines[0].timeAgo}</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-black font-serif text-navy-950 leading-tight">
              {newsHeadlines[0].headline}
            </h3>

            <p className="text-stone-700 text-base sm:text-lg font-serif leading-relaxed">
              {newsHeadlines[0].summary}
            </p>

            <div className="pt-2 flex items-center justify-between text-xs text-stone-500 font-bold border-t">
              <span>Source: {newsHeadlines[0].source}</span>
              <button
                onClick={() => speakText(newsHeadlines[0].summary)}
                className="text-emerald-800 flex items-center gap-1 hover:underline no-print"
              >
                <Volume2 className="w-3.5 h-3.5" /> Listen to Story
              </button>
            </div>
          </div>

          {/* Secondary Stories Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {newsHeadlines.slice(1).map((news) => (
              <div
                key={news.id}
                className="card-senior border-2 border-stone-200 bg-white p-5 space-y-2.5 shadow-sm hover:border-amber-400 transition-all flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{news.icon}</span>
                    <span className="text-[10px] font-black uppercase text-sky-900 bg-sky-100 px-2 py-0.5 rounded-full">
                      {news.category}
                    </span>
                  </div>

                  <h4 className="font-serif font-black text-navy-950 text-lg leading-snug">
                    {news.headline}
                  </h4>

                  <p className="text-xs sm:text-sm text-stone-600 font-serif leading-relaxed">
                    {news.summary}
                  </p>
                </div>

                <div className="pt-2 border-t flex items-center justify-between text-[11px] text-stone-500 font-bold">
                  <span>{news.source}</span>
                  <button
                    onClick={() => speakText(news.summary)}
                    className="text-emerald-800 flex items-center gap-1 hover:underline no-print"
                  >
                    <Volume2 className="w-3 h-3" /> Listen
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right 1 Column: Sports Center & Golden Era History */}
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b-2 border-stone-800 pb-2">
            <h2 className="text-2xl font-black font-serif text-navy-950 flex items-center gap-2">
              <Trophy className="w-6 h-6 text-amber-600" />
              Sports Center & Legends
            </h2>
          </div>

          {/* Sports Filter Chips */}
          <div className="flex flex-wrap gap-1.5 no-print">
            {[
              { id: 'all', label: 'All Sports' },
              { id: 'MLB', label: '⚾ Baseball' },
              { id: 'NFL', label: '🏈 Football' },
              { id: 'Golf', label: '⛳ Golf' },
              { id: 'history', label: '🌟 History' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSportsCategory(tab.id as any)}
                className={`px-3 py-1 rounded-full text-xs font-bold border transition-all ${
                  sportsCategory === tab.id
                    ? 'bg-amber-500 text-stone-950 border-amber-600 font-black shadow-sm'
                    : 'bg-white text-stone-700 border-stone-300 hover:bg-stone-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Sports Cards Stack */}
          <div className="space-y-4">
            {filteredSports.map((sport) => (
              <div
                key={sport.id}
                className="card-senior border-2 border-stone-200 bg-white p-4 space-y-2 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase text-amber-900 bg-amber-100 px-2 py-0.5 rounded-full border border-amber-300">
                    {sport.league}
                  </span>
                  <span className="text-[11px] font-bold text-emerald-800">
                    {sport.status}
                  </span>
                </div>

                <h4 className="font-extrabold text-navy-950 text-base">
                  {sport.teams}
                </h4>

                <div className="bg-stone-50 p-2.5 rounded-xl text-xs font-bold text-stone-800 border">
                  {sport.scoreOrDetail}
                </div>

                <p className="text-xs text-stone-600 font-serif italic">
                  “{sport.nugget}”
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
