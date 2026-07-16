export type LearningLevel = 'Beginner' | 'Foundation' | 'Intermediate' | 'Advanced' | 'Expert';
export type ContentType = 'photography' | 'cinematography' | 'both' | 'color';
export type Difficulty = LearningLevel | 'Color Beginner' | 'Color Learner' | 'Color Stylist' | 'Color Grader' | 'Cinematic Color Artist' | 'Expert Look Designer';

export interface DeviceProfile {
  phone: string;
  rearCameras: string[];
  workflows: string[];
  defaultVideoGuidance: string[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  choices: string[];
  answerIndex: number;
  explanation: string;
}

export interface Lesson {
  id: string;
  title: string;
  level: LearningLevel;
  type: ContentType;
  category: string;
  estimatedTime: number;
  learningObjectives: string[];
  simpleExplanation: string;
  deepExplanation: string;
  phoneSpecificExplanation: string;
  examples: string[];
  commonMistakes: string[];
  practiceTask: string;
  checklist: string[];
  quiz: QuizQuestion[];
  relatedGlossaryTerms: string[];
  relatedVideos: string[];
  suggestedSearch: string;
  nextLessonIds: string[];
}

export interface CategoryStudy {
  id: string;
  name: string;
  type: 'photography' | 'videography';
  whatItMeans: string;
  whenUsed: string;
  gearNeeded?: string[];
  bestPhoneLensOrMode?: string;
  bestPhoneSettings?: string[];
  recommendedFrameRate?: string;
  recommendedResolution?: string;
  stabilizationTips?: string[];
  audioTips?: string[];
  compositionRules?: string[];
  lightingRules?: string[];
  shotTypesRequired?: string[];
  movementTypesRequired?: string[];
  commonMistakes: string[];
  beginnerPractice: string;
  intermediatePractice: string;
  advancedPractice: string;
  expertChallenge: string;
  editingWorkflow: string[];
  colorGradingWorkflow?: string[];
  soundDesignWorkflow?: string[];
  exampleShotList: string[];
  exampleStoryboard?: string[];
  youtubeSlots: YouTubeSlot[];
  selfAssessmentChecklist: string[];
}

export interface GlossaryTerm {
  id: string;
  term: string;
  type: ContentType;
  simpleExplanation: string;
  technicalExplanation: string;
  whyItMatters: string;
  phoneSpecificExample: string;
  commonMistake: string;
  practiceExercise: string;
  relatedConcepts: string[];
  suggestedVideoTopic: string;
  miniQuiz: QuizQuestion;
}

export interface PracticeAssignment {
  id: string;
  title: string;
  level: LearningLevel | 'Color Beginner' | 'Color Learner' | 'Color Stylist' | 'Color Grader' | 'Cinematic Color Artist' | 'Expert Look Designer';
  category: string;
  goal: string;
  requiredTime: string;
  requiredEnvironment: string;
  props: string[];
  phoneSettings: string[];
  lensOrModeRecommendation: string;
  shotList: string[];
  steps: string[];
  compositionRules: string[];
  lightingRules: string[];
  mistakesToAvoid: string[];
  whatToSubmit: string[];
  scoringRubric: RubricCriterion[];
  selfReviewQuestions: string[];
  unlocks: string[];
  nextChallenge: string;
}

export interface RubricCriterion {
  label: string;
  points: number;
  description: string;
}

export interface YouTubeSlot {
  id: string;
  title: string;
  searchPhrase: string;
  notes: string;
}

export interface YouTubeVideoRecord {
  id: string;
  videoId?: string;
  title: string;
  channel: string;
  duration: string;
  topic: string;
  difficulty: Difficulty;
  type: ContentType | 'category';
  notes: string;
  searchPhrase: string;
  relatedLessonIds: string[];
  timestampNotes: { time: string; note: string }[];
}

export interface Badge {
  id: string;
  title: string;
  level: Difficulty;
  requirement: string;
  icon: string;
}

export interface LevelRequirement {
  level: LearningLevel;
  requiredLessons: number;
  requiredPracticalShoots: number;
  requiredQuizzes: number;
  requiredSelfReview: number;
  minimumScoreToUnlock: number;
  badgeTitle: string;
  portfolioRequirement: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: string;
  date: string;
  goal: string;
  gearSettings: string;
  whatILearned: string;
  whatWentWrong: string;
  nextImprovement: string;
  beforeAfter: string;
  favoriteShots: string;
  bestFrameSelection: string;
  selfRating: number;
  aiCritiquePrompt: string;
  createdAt: string;
}

export interface NoteRecord {
  id: string;
  entityId: string;
  entityType: 'lesson' | 'practice' | 'portfolio' | 'video' | 'coach' | 'color';
  body: string;
  createdAt: string;
  updatedAt: string;
}

export interface LearningRecommendation {
  id: string;
  title: string;
  reason: string;
  targetId: string;
  targetType: 'lesson' | 'practice' | 'category' | 'glossary' | 'color';
  priority: 'low' | 'medium' | 'high';
}

export interface SkillScore {
  id: string;
  label: string;
  type: ContentType;
  score: number;
  level: Difficulty;
}

export interface AppState {
  completedLessons: string[];
  completedPractices: string[];
  watchedVideos: string[];
  savedVideos: string[];
  quizScores: Record<string, number>;
  selfAssessmentScores: Record<string, number>;
  notes: NoteRecord[];
  portfolioProjects: PortfolioProject[];
  manualVideos: YouTubeVideoRecord[];
  skillScores: Record<string, number>;
  colorLabScores: Record<string, number>;
  practiceHistory: { id: string; date: string; title: string; score: number }[];
  settings: {
    theme: 'dark' | 'light';
    compactMode: boolean;
    userName: string;
  };
}

export interface ColorRecipe {
  id: string;
  title: string;
  useCase: string;
  mood: string;
  shootingCondition: string;
  steps: string[];
  mistakesToAvoid: string[];
  finalSelfCheck: string[];
}

export interface ColorWorkflowStep {
  id: string;
  title: string;
  control: string;
  whatItDoes: string;
  whenToIncrease: string;
  whenToDecrease: string;
  beginnerMistake: string;
  tooFarSigns: string[];
}

export interface ColorPaletteGuide {
  id: string;
  name: string;
  mood: string;
  bestUseCase: string;
  shootingTips: string[];
  editingSteps: string[];
  commonMistakes: string[];
}

export interface ColorProject {
  id: string;
  title: string;
  brief: string;
  requiredShots: string[];
  colorMood: string;
  editingSteps: string[];
  exportSettings: string[];
  selfReviewChecklist: string[];
  aiFeedbackForm: string[];
  scoreCriteria: RubricCriterion[];
  levelRecommendation: string;
}
