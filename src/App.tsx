import React, { useState } from 'react';
import { AccessibilityProvider, useAccessibility } from './context/AccessibilityContext';
import { AccessibilityBar } from './components/accessibility/AccessibilityBar';
import { Header } from './components/common/Header';
import { Footer } from './components/common/Footer';
import { CaptionsBar } from './components/common/CaptionsBar';
import { VoiceModal } from './components/common/VoiceModal';
import { AccountSetupModal } from './components/auth/AccountSetupModal';
import { FloatingSeniorHelper } from './components/common/FloatingSeniorHelper';
import { TvModeBanner } from './components/common/TvModeBanner';

// Pages
import { HomePage } from './pages/HomePage';
import { IndividualPage } from './pages/IndividualPage';
import { DirectorDashboardPage } from './pages/DirectorDashboardPage';
import { HomeHealthDashboardPage } from './pages/HomeHealthDashboardPage';
import { DirectorLibraryPage } from './pages/DirectorLibraryPage';
import { DirectorSalesPage } from './pages/DirectorSalesPage';
import { FamilyPage } from './pages/FamilyPage';
import { SafetyPage } from './pages/SafetyPage';
import { IntroVideosPage } from './pages/IntroVideosPage';
import { MyStuffPage } from './pages/MyStuffPage';
import { PricingPage } from './pages/PricingPage';
import { AdminPage } from './pages/AdminPage';

// Aura & Scrapbooking Components
import { AuraSlideShow } from './components/aura/AuraSlideShow';
import { FamilyUploadPortal } from './components/aura/FamilyUploadPortal';
import { DigitalScrapbookStudio } from './components/aura/DigitalScrapbookStudio';
import { MediaDiscussionClub } from './components/activities/MediaDiscussionClub';
import { ExerciseMovementStudio } from './components/activities/ExerciseMovementStudio';
import { DailyGazetteComponent } from './components/gazette/DailyGazetteComponent';
import { ClassicTvTheater } from './components/media/ClassicTvTheater';
import { GoldenJukeboxMusic } from './components/media/GoldenJukeboxMusic';
import { StreamingHubComponent } from './components/media/StreamingHubComponent';
import { ConnectedMusicHubComponent } from './components/media/ConnectedMusicHubComponent';
import { PublicDomainKaraokeStudio } from './components/media/PublicDomainKaraokeStudio';
import { ClassicGamesStudio } from './components/games/ClassicGamesStudio';
import { BingoHallStudio } from './components/games/BingoHallStudio';
import { PrintablePressStudio } from './components/printables/PrintablePressStudio';
import { SundowningCalmingStudio } from './components/wellness/SundowningCalmingStudio';
import { MonthlyCalendarPosterGenerator } from './components/director/MonthlyCalendarPosterGenerator';
import { GrandparentWisdomPodcast } from './components/family/GrandparentWisdomPodcast';
import { LoungeTvAutoPilot } from './components/media/LoungeTvAutoPilot';
import { ContentLibraryManager } from './components/admin/ContentLibraryManager';

// Components
import { ActivityRunner } from './components/activities/ActivityRunner';
import { SessionPresenter } from './components/director/SessionPresenter';
import { activitiesData } from './data/activities';
import { GroupSession, ActivityDefinition } from './types';

export const AppContent: React.FC = () => {
  const { settings, toggleTvMode } = useAccessibility();
  const [currentView, setCurrentView] = useState<string>('home');
  const [activeActivitySlug, setActiveActivitySlug] = useState<string | null>(null);
  const [activeGroupSession, setActiveGroupSession] = useState<GroupSession | null>(null);
  const [isVoiceModalOpen, setIsVoiceModalOpen] = useState<boolean>(false);
  const [isAccountSetupOpen, setIsAccountSetupOpen] = useState<boolean>(false);

  const handleSelectActivitySlug = (slug: string) => {
    setActiveActivitySlug(slug);
    setCurrentView('activity-runner');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartGroupSession = (session: GroupSession) => {
    setActiveGroupSession(session);
    setCurrentView('presentation-mode');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (view: string) => {
    setActiveActivitySlug(null);
    setActiveGroupSession(null);
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectRole = (role: 'director' | 'home_health' | 'individual') => {
    if (role === 'director') handleNavigate('director');
    else if (role === 'home_health') handleNavigate('home-health');
    else handleNavigate('individual');
  };

  // If in Presentation Mode (TV / Large Display), render full-screen presentation UI without standard headers
  if (currentView === 'presentation-mode' && activeGroupSession) {
    return (
      <SessionPresenter
        session={activeGroupSession}
        onEndSession={() => handleNavigate('director')}
      />
    );
  }

  // If in Aura Living Frame Mode (Ambient full screen frame)
  if (currentView === 'aura-slideshow') {
    return (
      <AuraSlideShow
        onOpenScrapbook={() => handleNavigate('scrapbook')}
        onOpenUploadPortal={() => handleNavigate('aura-upload')}
        onBack={() => handleNavigate('home')}
      />
    );
  }

  const currentActivityDef: ActivityDefinition | undefined = activitiesData.find(
    (a) => a.slug === activeActivitySlug
  ) || activitiesData[0];

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#1E293B]">
      {/* Top Accessibility Bar */}
      <AccessibilityBar />

      {/* Main Header with Just Talk to Me + 3 Account Types */}
      <Header
        currentView={currentView}
        onNavigate={handleNavigate}
        onOpenVoiceModal={() => setIsVoiceModalOpen(true)}
        onOpenAccountSetup={() => setIsAccountSetupOpen(true)}
      />

      {/* View Router */}
      <main className="flex-1">
        {currentView === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onSelectActivitySlug={handleSelectActivitySlug}
          />
        )}

        {currentView === 'director' && (
          <DirectorDashboardPage
            onStartSession={handleStartGroupSession}
            onOpenLibrary={() => setCurrentView('director-library')}
          />
        )}

        {currentView === 'home-health' && (
          <HomeHealthDashboardPage
            onSelectActivitySlug={handleSelectActivitySlug}
            onOpenExercise={() => handleNavigate('exercise')}
          />
        )}

        {currentView === 'individual' && (
          <IndividualPage
            onSelectActivitySlug={handleSelectActivitySlug}
            onOpenVoiceModal={() => setIsVoiceModalOpen(true)}
          />
        )}

        {currentView === 'exercise' && (
          <ExerciseMovementStudio
            onBack={() => handleNavigate('home')}
          />
        )}

        {currentView === 'gazette' && (
          <DailyGazetteComponent
            onBack={() => handleNavigate('home')}
          />
        )}

        {currentView === 'tv-theater' && (
          <ClassicTvTheater
            onBack={() => handleNavigate('home')}
          />
        )}

        {currentView === 'jukebox' && (
          <GoldenJukeboxMusic
            onBack={() => handleNavigate('home')}
          />
        )}

        {currentView === 'streaming' && (
          <StreamingHubComponent
            onBack={() => handleNavigate('home')}
          />
        )}

        {currentView === 'music-services' && (
          <ConnectedMusicHubComponent
            onBack={() => handleNavigate('home')}
          />
        )}

        {currentView === 'karaoke' && (
          <PublicDomainKaraokeStudio
            onBack={() => handleNavigate('home')}
          />
        )}

        {currentView === 'games' && (
          <ClassicGamesStudio
            onBack={() => handleNavigate('home')}
          />
        )}

        {currentView === 'bingo' && (
          <BingoHallStudio
            onBack={() => handleNavigate('home')}
          />
        )}

        {currentView === 'printables' && (
          <PrintablePressStudio
            onBack={() => handleNavigate('home')}
          />
        )}

        {currentView === 'calming' && (
          <SundowningCalmingStudio
            onBack={() => handleNavigate('home')}
          />
        )}

        {currentView === 'calendar-poster' && (
          <MonthlyCalendarPosterGenerator
            onBack={() => handleNavigate('director')}
          />
        )}

        {currentView === 'wisdom-podcast' && (
          <GrandparentWisdomPodcast
            onBack={() => handleNavigate('family')}
          />
        )}

        {currentView === 'lounge-tv' && (
          <LoungeTvAutoPilot
            onBack={() => handleNavigate('home')}
          />
        )}

        {currentView === 'media-club' && (
          <MediaDiscussionClub
            onBack={() => handleNavigate('home')}
          />
        )}

        {currentView === 'aura-upload' && (
          <FamilyUploadPortal
            onBack={() => handleNavigate('aura-slideshow')}
            onPhotoAdded={() => handleNavigate('aura-slideshow')}
          />
        )}

        {currentView === 'scrapbook' && (
          <DigitalScrapbookStudio
            onBack={() => handleNavigate('home')}
          />
        )}

        {currentView === 'director-sales' && (
          <DirectorSalesPage
            onStartSession={handleStartGroupSession}
            onNavigate={handleNavigate}
          />
        )}

        {currentView === 'director-library' && (
          <DirectorLibraryPage
            onSelectActivitySlug={handleSelectActivitySlug}
            onBackToDashboard={() => setCurrentView('director')}
          />
        )}

        {currentView === 'family' && (
          <FamilyPage
            onSelectActivitySlug={handleSelectActivitySlug}
          />
        )}

        {currentView === 'safety' && (
          <SafetyPage
            onSelectActivitySlug={handleSelectActivitySlug}
          />
        )}

        {currentView === 'intro' && (
          <IntroVideosPage
            onSelectActivitySlug={handleSelectActivitySlug}
          />
        )}

        {currentView === 'my-stuff' && (
          <MyStuffPage />
        )}

        {currentView === 'pricing' && (
          <PricingPage />
        )}

        {currentView === 'admin' && (
          <AdminPage />
        )}

        {currentView === 'content-library' && (
          <ContentLibraryManager
            onBack={() => handleNavigate('home')}
          />
        )}

        {currentView === 'activity-runner' && currentActivityDef && (
          <ActivityRunner
            activity={currentActivityDef}
            onBack={() => handleNavigate('home')}
            onViewMyStuff={() => handleNavigate('my-stuff')}
          />
        )}
      </main>

      {/* Live Captions Subtitle Bar */}
      <CaptionsBar />

      {/* Floating Quick Access Helper (Back to Top & Speak) */}
      <FloatingSeniorHelper onOpenVoiceModal={() => setIsVoiceModalOpen(true)} />

      {/* Smart TV Remote Banner & Fullscreen Guide */}
      <TvModeBanner isTvMode={!!settings.isTvMode} onToggleTvMode={toggleTvMode} />

      {/* 3 Account Types Setup Modal */}
      <AccountSetupModal
        isOpen={isAccountSetupOpen}
        onClose={() => setIsAccountSetupOpen(false)}
        onSelectRole={handleSelectRole}
      />

      {/* Voice Recognition Modal */}
      <VoiceModal
        isOpen={isVoiceModalOpen}
        onClose={() => setIsVoiceModalOpen(false)}
        onSelectActivity={(slug) => {
          handleSelectActivitySlug(slug);
        }}
      />

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AccessibilityProvider>
      <AppContent />
    </AccessibilityProvider>
  );
};

export default App;
