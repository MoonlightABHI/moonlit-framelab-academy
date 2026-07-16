import type { Badge, LevelRequirement } from './schema';

export const learningLevels = ['Beginner', 'Foundation', 'Intermediate', 'Advanced', 'Expert'] as const;

export const levelRequirements: LevelRequirement[] = [
  {
    level: 'Beginner',
    requiredLessons: 10,
    requiredPracticalShoots: 5,
    requiredQuizzes: 5,
    requiredSelfReview: 3,
    minimumScoreToUnlock: 65,
    badgeTitle: 'Phone Camera Starter',
    portfolioRequirement: 'Create one simple set: 5 clean daily-life photos and one 15-second video.'
  },
  {
    level: 'Foundation',
    requiredLessons: 14,
    requiredPracticalShoots: 7,
    requiredQuizzes: 8,
    requiredSelfReview: 5,
    minimumScoreToUnlock: 72,
    badgeTitle: 'Exposure and Composition Builder',
    portfolioRequirement: 'Add a balanced set with portrait, product, street/detail, nature, and one short B-roll sequence.'
  },
  {
    level: 'Intermediate',
    requiredLessons: 18,
    requiredPracticalShoots: 10,
    requiredQuizzes: 10,
    requiredSelfReview: 7,
    minimumScoreToUnlock: 78,
    badgeTitle: 'Intentional Mobile Creator',
    portfolioRequirement: 'Complete a themed photo series and one 30-60 second edited mobile video.'
  },
  {
    level: 'Advanced',
    requiredLessons: 20,
    requiredPracticalShoots: 12,
    requiredQuizzes: 12,
    requiredSelfReview: 10,
    minimumScoreToUnlock: 84,
    badgeTitle: 'Visual Story Designer',
    portfolioRequirement: 'Build a polished mini portfolio with consistent color, lighting, and story intent.'
  },
  {
    level: 'Expert',
    requiredLessons: 24,
    requiredPracticalShoots: 15,
    requiredQuizzes: 14,
    requiredSelfReview: 12,
    minimumScoreToUnlock: 90,
    badgeTitle: 'Moonlit FrameLab Expert',
    portfolioRequirement: 'Create a complete signature body of work: portfolio sequence, project notes, reel, and self-review.'
  }
];

export const badges: Badge[] = [
  { id: 'badge-beginner', title: 'Phone Camera Starter', level: 'Beginner', requirement: 'Complete the beginner lesson and practice requirements.', icon: '🌙' },
  { id: 'badge-foundation', title: 'Exposure Builder', level: 'Foundation', requirement: 'Pass foundation quizzes and complete practice shoots.', icon: '📐' },
  { id: 'badge-intermediate', title: 'Intentional Creator', level: 'Intermediate', requirement: 'Finish intermediate photo and cinema assignments.', icon: '🎬' },
  { id: 'badge-advanced', title: 'Visual Story Designer', level: 'Advanced', requirement: 'Build an advanced portfolio set and critique it.', icon: '✨' },
  { id: 'badge-expert', title: 'Moonlit Expert', level: 'Expert', requirement: 'Create a signature mobile photo/video project.', icon: '🏆' },
  { id: 'badge-color-1', title: 'Color Beginner', level: 'Color Beginner', requirement: 'Correct exposure, white balance, and saturation.', icon: '🎨' },
  { id: 'badge-color-2', title: 'Color Learner', level: 'Color Learner', requirement: 'Make a photo or video look natural and clean.', icon: '🌓' },
  { id: 'badge-color-3', title: 'Color Stylist', level: 'Color Stylist', requirement: 'Create warm, cold, cinematic, and moody looks.', icon: '🌈' },
  { id: 'badge-color-4', title: 'Color Grader', level: 'Color Grader', requirement: 'Use curves, HSL, color wheels, and LUTs intentionally.', icon: '🎛️' },
  { id: 'badge-color-5', title: 'Cinematic Color Artist', level: 'Cinematic Color Artist', requirement: 'Design a look based on story and emotion.', icon: '🎞️' },
  { id: 'badge-color-6', title: 'Expert Look Designer', level: 'Expert Look Designer', requirement: 'Match shots, build LUTs, and keep consistent visual identity.', icon: '🧪' }
];
