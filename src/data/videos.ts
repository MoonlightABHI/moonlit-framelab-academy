import type { YouTubeVideoRecord } from './schema';

const seedSearches = [
  ['ISO shutter speed aperture mobile photography', 'Exposure basics', 'Beginner', 'photography'],
  ['rule of thirds photography beginner', 'Composition basics', 'Beginner', 'photography'],
  ['cinematic shots explained', 'Shot types', 'Foundation', 'cinematography'],
  ['camera shot sizes explained', 'Shot size grammar', 'Foundation', 'cinematography'],
  ['mobile filmmaking 24fps 60fps', 'Frame rate choices', 'Beginner', 'cinematography'],
  ['product photography with phone', 'Product phone photography', 'Intermediate', 'photography'],
  ['cinematic b-roll phone', 'Cinematic B-roll', 'Intermediate', 'cinematography'],
  ['wildlife photography mobile tips', 'Wildlife mobile basics', 'Intermediate', 'photography'],
  ['nature videography smartphone', 'Nature video on phone', 'Intermediate', 'cinematography'],
  ['vlogging with phone setup', 'Phone vlogging setup', 'Foundation', 'cinematography'],
  ['color correction for beginners', 'Color correction', 'Beginner', 'color'],
  ['color grading for beginners', 'Color grading basics', 'Beginner', 'color'],
  ['how to use color wheels', 'Color wheels', 'Intermediate', 'color'],
  ['lift gamma gain explained', 'Lift Gamma Gain', 'Intermediate', 'color'],
  ['color theory for filmmakers', 'Color theory', 'Intermediate', 'color'],
  ['LUTs explained for beginners', 'LUTs basics', 'Intermediate', 'color'],
  ['how to use LUTs properly', 'LUT workflow', 'Intermediate', 'color'],
  ['mobile color grading tutorial', 'Mobile color grading', 'Intermediate', 'color'],
  ['Lightroom Mobile color grading', 'Lightroom Mobile', 'Foundation', 'color'],
  ['DaVinci Resolve color grading basics', 'DaVinci basics', 'Foundation', 'color'],
  ['cinematic teal and orange color grade', 'Teal orange look', 'Advanced', 'color'],
  ['how to color grade phone footage', 'Phone footage grade', 'Intermediate', 'color'],
  ['how to grade flat footage', 'Flat footage correction', 'Intermediate', 'color'],
  ['how to match shots in color grading', 'Shot matching', 'Advanced', 'color'],
  ['how to create your own LUT', 'Create custom LUT', 'Expert', 'color']
] as const;

export const youtubeLearningRecords: YouTubeVideoRecord[] = seedSearches.map(([searchPhrase, title, difficulty, type], index) => ({
  id: `yt-seed-${index + 1}`,
  title,
  channel: 'Manual YouTube slot',
  duration: 'Add after choosing video',
  topic: searchPhrase,
  difficulty,
  type,
  notes: 'No video is downloaded, copied, scraped, or rehosted. Add an official YouTube video ID to embed it with the YouTube player.',
  searchPhrase,
  relatedLessonIds: [],
  timestampNotes: []
}));
