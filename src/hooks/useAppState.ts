import { useEffect, useMemo, useState } from 'react';
import type { AppState, NoteRecord, PortfolioProject, YouTubeVideoRecord } from '../data/schema';

const STORAGE_KEY = 'moonlit-framelab-state-v1';

export const defaultAppState: AppState = {
  completedLessons: [],
  completedPractices: [],
  watchedVideos: [],
  savedVideos: [],
  quizScores: {},
  selfAssessmentScores: {},
  notes: [],
  portfolioProjects: [],
  manualVideos: [],
  skillScores: {},
  colorLabScores: {},
  practiceHistory: [],
  settings: {
    theme: 'dark',
    compactMode: false,
    userName: 'Arjun'
  }
};

function loadState(): AppState {
  if (typeof window === 'undefined') return defaultAppState;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) return defaultAppState;
    const parsed = JSON.parse(saved) as Partial<AppState>;
    return {
      ...defaultAppState,
      ...parsed,
      settings: { ...defaultAppState.settings, ...(parsed.settings ?? {}) },
      quizScores: parsed.quizScores ?? {},
      selfAssessmentScores: parsed.selfAssessmentScores ?? {},
      skillScores: parsed.skillScores ?? {},
      colorLabScores: parsed.colorLabScores ?? {},
      notes: parsed.notes ?? [],
      portfolioProjects: parsed.portfolioProjects ?? [],
      manualVideos: parsed.manualVideos ?? [],
      practiceHistory: parsed.practiceHistory ?? []
    };
  } catch {
    return defaultAppState;
  }
}

export function useAppState() {
  const [state, setState] = useState<AppState>(() => loadState());

  useEffect(() => {
    document.documentElement.dataset.theme = state.settings.theme;
    document.documentElement.classList.toggle('dark', state.settings.theme === 'dark');
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const actions = useMemo(() => ({
    completeLesson(id: string) {
      setState((current) => ({
        ...current,
        completedLessons: current.completedLessons.includes(id) ? current.completedLessons : [...current.completedLessons, id]
      }));
    },
    toggleLesson(id: string) {
      setState((current) => ({
        ...current,
        completedLessons: current.completedLessons.includes(id)
          ? current.completedLessons.filter((item) => item !== id)
          : [...current.completedLessons, id]
      }));
    },
    completePractice(id: string, title: string, score = 70) {
      setState((current) => ({
        ...current,
        completedPractices: current.completedPractices.includes(id) ? current.completedPractices : [...current.completedPractices, id],
        selfAssessmentScores: { ...current.selfAssessmentScores, [id]: score },
        practiceHistory: [
          { id, title, score, date: new Date().toISOString() },
          ...current.practiceHistory.filter((item) => item.id !== id)
        ].slice(0, 80)
      }));
    },
    saveQuizScore(lessonId: string, score: number) {
      setState((current) => ({ ...current, quizScores: { ...current.quizScores, [lessonId]: score } }));
    },
    saveSkillScore(skillId: string, score: number) {
      setState((current) => ({ ...current, skillScores: { ...current.skillScores, [skillId]: score } }));
    },
    saveColorScore(skillId: string, score: number) {
      setState((current) => ({ ...current, colorLabScores: { ...current.colorLabScores, [skillId]: score } }));
    },
    addNote(entityId: string, entityType: NoteRecord['entityType'], body: string) {
      const now = new Date().toISOString();
      setState((current) => ({
        ...current,
        notes: [
          { id: `note-${Date.now()}`, entityId, entityType, body, createdAt: now, updatedAt: now },
          ...current.notes
        ]
      }));
    },
    deleteNote(id: string) {
      setState((current) => ({ ...current, notes: current.notes.filter((note) => note.id !== id) }));
    },
    addPortfolioProject(project: PortfolioProject) {
      setState((current) => ({ ...current, portfolioProjects: [project, ...current.portfolioProjects] }));
    },
    deletePortfolioProject(id: string) {
      setState((current) => ({ ...current, portfolioProjects: current.portfolioProjects.filter((project) => project.id !== id) }));
    },
    addManualVideo(video: YouTubeVideoRecord) {
      setState((current) => ({ ...current, manualVideos: [video, ...current.manualVideos] }));
    },
    toggleWatchedVideo(id: string) {
      setState((current) => ({
        ...current,
        watchedVideos: current.watchedVideos.includes(id)
          ? current.watchedVideos.filter((item) => item !== id)
          : [...current.watchedVideos, id]
      }));
    },
    toggleSavedVideo(id: string) {
      setState((current) => ({
        ...current,
        savedVideos: current.savedVideos.includes(id)
          ? current.savedVideos.filter((item) => item !== id)
          : [...current.savedVideos, id]
      }));
    },
    updateSettings(settings: Partial<AppState['settings']>) {
      setState((current) => ({ ...current, settings: { ...current.settings, ...settings } }));
    },
    importState(nextState: AppState) {
      setState({ ...defaultAppState, ...nextState, settings: { ...defaultAppState.settings, ...(nextState.settings ?? {}) } });
    },
    resetState() {
      setState(defaultAppState);
    }
  }), []);

  return { state, actions };
}
