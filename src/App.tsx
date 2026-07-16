import { useEffect, useState } from 'react';
import { AppShell, type PageKey } from './components/AppShell';
import { Dashboard } from './pages/Dashboard';
import { AcademyPage } from './pages/AcademyPage';
import { CategoriesPage } from './pages/CategoriesPage';
import { GlossaryPage } from './pages/GlossaryPage';
import { PracticeStudioPage } from './pages/PracticeStudioPage';
import { ColorLabPage } from './pages/ColorLabPage';
import { YouTubeLibraryPage } from './pages/YouTubeLibraryPage';
import { MyPathPage } from './pages/MyPathPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { AICoachPage } from './pages/AICoachPage';
import { SettingsPage } from './pages/SettingsPage';
import { useAppState } from './hooks/useAppState';

function pageFromHash(): PageKey {
  const value = window.location.hash.replace('#', '') as PageKey;
  const valid: PageKey[] = ['dashboard', 'photography', 'cinematography', 'categories', 'glossary', 'practice', 'colorlab', 'youtube', 'path', 'portfolio', 'coach', 'settings'];
  return valid.includes(value) ? value : 'dashboard';
}

export default function App() {
  const { state, actions } = useAppState();
  const [page, setPage] = useState<PageKey>(() => (typeof window === 'undefined' ? 'dashboard' : pageFromHash()));

  useEffect(() => {
    const listener = () => setPage(pageFromHash());
    window.addEventListener('hashchange', listener);
    return () => window.removeEventListener('hashchange', listener);
  }, []);

  const navigate = (next: PageKey) => {
    window.location.hash = next;
    setPage(next);
  };

  return (
    <AppShell active={page} onNavigate={navigate} state={state}>
      {page === 'dashboard' && <Dashboard state={state} onNavigate={navigate} />}
      {page === 'photography' && (
        <AcademyPage
          type="photography"
          state={state}
          onCompleteLesson={actions.completeLesson}
          onQuizScore={actions.saveQuizScore}
          onAddNote={actions.addNote}
          onDeleteNote={actions.deleteNote}
          onAddVideo={actions.addManualVideo}
          onToggleWatched={actions.toggleWatchedVideo}
          onToggleSaved={actions.toggleSavedVideo}
        />
      )}
      {page === 'cinematography' && (
        <AcademyPage
          type="cinematography"
          state={state}
          onCompleteLesson={actions.completeLesson}
          onQuizScore={actions.saveQuizScore}
          onAddNote={actions.addNote}
          onDeleteNote={actions.deleteNote}
          onAddVideo={actions.addManualVideo}
          onToggleWatched={actions.toggleWatchedVideo}
          onToggleSaved={actions.toggleSavedVideo}
        />
      )}
      {page === 'categories' && <CategoriesPage />}
      {page === 'glossary' && <GlossaryPage quizScores={state.quizScores} onQuizScore={actions.saveQuizScore} />}
      {page === 'practice' && <PracticeStudioPage state={state} onComplete={actions.completePractice} onAddNote={actions.addNote} onDeleteNote={actions.deleteNote} />}
      {page === 'colorlab' && (
        <ColorLabPage
          state={state}
          onCompleteLesson={actions.completeLesson}
          onQuizScore={actions.saveQuizScore}
          onAddNote={actions.addNote}
          onDeleteNote={actions.deleteNote}
          onAddVideo={actions.addManualVideo}
          onToggleWatched={actions.toggleWatchedVideo}
          onToggleSaved={actions.toggleSavedVideo}
          onCompletePractice={actions.completePractice}
          onColorScore={actions.saveColorScore}
        />
      )}
      {page === 'youtube' && <YouTubeLibraryPage state={state} onAddVideo={actions.addManualVideo} onToggleWatched={actions.toggleWatchedVideo} onToggleSaved={actions.toggleSavedVideo} />}
      {page === 'path' && <MyPathPage state={state} />}
      {page === 'portfolio' && <PortfolioPage state={state} onAddProject={actions.addPortfolioProject} onDeleteProject={actions.deletePortfolioProject} />}
      {page === 'coach' && <AICoachPage state={state} onAddNote={actions.addNote} />}
      {page === 'settings' && <SettingsPage state={state} onUpdateSettings={actions.updateSettings} onImportState={actions.importState} onReset={actions.resetState} />}
    </AppShell>
  );
}
