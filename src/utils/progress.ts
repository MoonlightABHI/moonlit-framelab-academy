import { allLessons, badges, colorProgressSkills, levelRequirements, practiceAssignments } from '../data';
import type { AppState, ContentType, LearningLevel, LearningRecommendation, SkillScore } from '../data/schema';

const pct = (value: number, total: number) => (total === 0 ? 0 : Math.round((value / total) * 100));

export function progressForType(state: AppState, type: ContentType | 'all') {
  const lessons = type === 'all' ? allLessons : allLessons.filter((lesson) => lesson.type === type || (type !== 'color' && lesson.type === 'both'));
  return pct(lessons.filter((lesson) => state.completedLessons.includes(lesson.id)).length, lessons.length);
}

export function practiceProgress(state: AppState) {
  return pct(state.completedPractices.length, practiceAssignments.length);
}

export function averageScore(scores: Record<string, number>) {
  const values = Object.values(scores);
  if (!values.length) return 0;
  return Math.round(values.reduce((sum, value) => sum + value, 0) / values.length);
}

export function completedQuizCount(state: AppState) {
  return Object.keys(state.quizScores).length;
}

export function getCurrentLevel(state: AppState): LearningLevel {
  const overall = progressForType(state, 'all');
  const avg = averageScore(state.quizScores);
  if (overall >= 85 && avg >= 85) return 'Expert';
  if (overall >= 65 && avg >= 78) return 'Advanced';
  if (overall >= 42 && avg >= 70) return 'Intermediate';
  if (overall >= 18 || state.completedLessons.length >= 12) return 'Foundation';
  return 'Beginner';
}

export function getColorLevel(state: AppState) {
  const colorPct = progressForType(state, 'color');
  const avgColor = averageScore(state.colorLabScores);
  if (colorPct >= 90 && avgColor >= 88) return 'Expert Look Designer';
  if (colorPct >= 75 && avgColor >= 82) return 'Cinematic Color Artist';
  if (colorPct >= 55 && avgColor >= 75) return 'Color Grader';
  if (colorPct >= 35) return 'Color Stylist';
  if (colorPct >= 15) return 'Color Learner';
  return 'Color Beginner';
}

export function getSkills(state: AppState): SkillScore[] {
  const composition = Math.max(18, Math.round((progressForType(state, 'photography') + averageScore(state.quizScores)) / 2));
  const cinema = Math.max(12, progressForType(state, 'cinematography'));
  const color = Math.max(8, progressForType(state, 'color'));
  const practice = Math.max(10, practiceProgress(state));
  const portfolio = Math.min(100, state.portfolioProjects.length * 18 + averageScore(state.selfAssessmentScores) / 3);
  const mapped: SkillScore[] = [
    { id: 'composition', label: 'Composition', type: 'photography', score: composition, level: composition > 80 ? 'Advanced' : composition > 55 ? 'Intermediate' : composition > 25 ? 'Foundation' : 'Beginner' },
    { id: 'cinematic-language', label: 'Cinematic Language', type: 'cinematography', score: cinema, level: cinema > 80 ? 'Advanced' : cinema > 55 ? 'Intermediate' : cinema > 25 ? 'Foundation' : 'Beginner' },
    { id: 'color-grading', label: 'Color Grading', type: 'color', score: color, level: getColorLevel(state) },
    { id: 'practice-consistency', label: 'Practice Consistency', type: 'both', score: practice, level: practice > 75 ? 'Advanced' : practice > 50 ? 'Intermediate' : practice > 25 ? 'Foundation' : 'Beginner' },
    { id: 'portfolio-readiness', label: 'Portfolio Readiness', type: 'both', score: Math.round(portfolio), level: portfolio > 80 ? 'Advanced' : portfolio > 55 ? 'Intermediate' : portfolio > 25 ? 'Foundation' : 'Beginner' }
  ];
  return mapped;
}

export function getWeakAreas(state: AppState) {
  return getSkills(state).filter((skill) => skill.score < 55).sort((a, b) => a.score - b.score);
}

export function getStrengths(state: AppState) {
  return getSkills(state).filter((skill) => skill.score >= 70).sort((a, b) => b.score - a.score);
}

export function getNextLesson(state: AppState) {
  return allLessons.find((lesson) => !state.completedLessons.includes(lesson.id)) ?? allLessons[0];
}

export function getNextPractice(state: AppState) {
  return practiceAssignments.find((assignment) => !state.completedPractices.includes(assignment.id)) ?? practiceAssignments[0];
}

export function getRecommendations(state: AppState): LearningRecommendation[] {
  const nextLesson = getNextLesson(state);
  const nextPractice = getNextPractice(state);
  const weak = getWeakAreas(state)[0];
  const recs: LearningRecommendation[] = [
    { id: 'rec-next-lesson', title: nextLesson.title, reason: 'Continue the next incomplete lesson in your structured path.', targetId: nextLesson.id, targetType: 'lesson', priority: 'high' },
    { id: 'rec-next-practice', title: nextPractice.title, reason: 'Practice turns the theory into visible skill.', targetId: nextPractice.id, targetType: 'practice', priority: 'high' }
  ];
  if (weak) {
    recs.push({ id: 'rec-weak-area', title: `Strengthen ${weak.label}`, reason: `Your current score is ${weak.score}%, so this is a high-return focus area.`, targetId: weak.id, targetType: weak.id.includes('color') ? 'color' : 'category', priority: 'medium' });
  }
  return recs;
}

export function unlockedBadges(state: AppState) {
  const level = getCurrentLevel(state);
  const colorLevel = getColorLevel(state);
  const levelOrder: LearningLevel[] = ['Beginner', 'Foundation', 'Intermediate', 'Advanced', 'Expert'];
  const levelIndex = levelOrder.indexOf(level);
  const colorOrder = ['Color Beginner', 'Color Learner', 'Color Stylist', 'Color Grader', 'Cinematic Color Artist', 'Expert Look Designer'];
  const colorIndex = colorOrder.indexOf(colorLevel);
  return badges.filter((badge) => {
    if (levelOrder.includes(badge.level as LearningLevel)) return levelOrder.indexOf(badge.level as LearningLevel) <= levelIndex;
    return colorOrder.indexOf(badge.level) <= colorIndex;
  });
}

export function currentRequirement(state: AppState) {
  return levelRequirements.find((req) => req.level === getCurrentLevel(state)) ?? levelRequirements[0];
}
