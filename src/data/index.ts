export * from './schema';
export * from './device';
export * from './levels';
export * from './curriculum';
export * from './categories';
export * from './glossary';
export * from './practice';
export * from './videos';
export * from './prompts';
export * from './colorLab';

import { coreLessons } from './curriculum';
import { colorGradingLessons } from './colorLab';

export const allLessons = [...coreLessons, ...colorGradingLessons];
