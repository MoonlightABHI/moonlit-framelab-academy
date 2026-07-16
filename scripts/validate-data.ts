import { allCategories, allLessons, glossaryTerms, practiceAssignments, youtubeLearningRecords } from '../src/data/index.ts';

const errors: string[] = [];

function assert(condition: unknown, message: string) {
  if (!condition) errors.push(message);
}

const ids = new Set<string>();
for (const lesson of allLessons) {
  assert(lesson.id, `Lesson missing id: ${lesson.title}`);
  assert(!ids.has(lesson.id), `Duplicate lesson id: ${lesson.id}`);
  ids.add(lesson.id);
  assert(lesson.learningObjectives.length >= 3, `Lesson missing objectives: ${lesson.id}`);
  assert(lesson.simpleExplanation.length > 40, `Lesson shallow simple explanation: ${lesson.id}`);
  assert(lesson.deepExplanation.length > 120, `Lesson shallow deep explanation: ${lesson.id}`);
  assert(lesson.phoneSpecificExplanation.toLowerCase().includes('oneplus') || lesson.phoneSpecificExplanation.toLowerCase().includes('phone'), `Lesson missing phone-specific explanation: ${lesson.id}`);
  assert(lesson.quiz.length >= 1, `Lesson missing quiz: ${lesson.id}`);
}

assert(allLessons.length > 180, `Expected a deep curriculum, found ${allLessons.length} lessons.`);
assert(glossaryTerms.length > 120, `Expected a large glossary, found ${glossaryTerms.length} terms.`);
assert(practiceAssignments.length >= 25, `Expected at least 25 practice assignments, found ${practiceAssignments.length}.`);
assert(allCategories.length >= 35, `Expected category playbooks, found ${allCategories.length}.`);
assert(youtubeLearningRecords.length >= 20, `Expected YouTube seed records, found ${youtubeLearningRecords.length}.`);

for (const assignment of practiceAssignments) {
  assert(assignment.shotList.length >= 2, `Assignment needs shot list: ${assignment.id}`);
  assert(assignment.steps.length >= 3, `Assignment needs steps: ${assignment.id}`);
  assert(assignment.scoringRubric.length >= 3, `Assignment needs rubric: ${assignment.id}`);
}

for (const term of glossaryTerms) {
  assert(term.simpleExplanation.length > 20, `Term missing simple explanation: ${term.id}`);
  assert(term.technicalExplanation.length > 40, `Term missing technical explanation: ${term.id}`);
  assert(term.practiceExercise.length > 30, `Term missing practice exercise: ${term.id}`);
}

if (errors.length) {
  console.error('Validation failed:');
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`Validation passed: ${allLessons.length} lessons, ${glossaryTerms.length} glossary terms, ${practiceAssignments.length} assignments, ${allCategories.length} category playbooks, ${youtubeLearningRecords.length} YouTube records.`);
