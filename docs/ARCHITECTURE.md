# Architecture

Moonlit FrameLab is a local-first React + TypeScript + Vite app. The app separates curriculum/content data from UI code so lessons, categories, glossary terms, practice missions, color recipes, and YouTube seed records can be expanded without rewriting components.

## Main design decisions

## Local-first

The app stores progress in browser `localStorage`. This keeps the personal academy private and easy to run without a backend. It also makes the app deployable as static files.

## Data-driven curriculum

All lesson, category, glossary, practice, video, badge, and color lab content lives under `src/data`. UI components render this content generically.

## Component model

Reusable components include:

- `AppShell` for desktop sidebar and mobile bottom nav
- `LessonDetail` for lesson rendering, quizzes, notes, and YouTube embeds
- `PracticeDetail` for assignment workflows and scoring rubrics
- `QuizBlock` for local quiz scoring
- `VideoEmbed` for manual YouTube ID entry and official iframe embedding
- `ProgressRing`, `StatCard`, `Modal`, `NoteBox`, and `EmptyState`

## Pages

- Dashboard
- Photography Academy
- Cinematography Academy
- Color Grading, LUTs & Visual Style Lab
- Practice Studio
- Category Playbooks
- Glossary
- YouTube Library
- My Path
- Portfolio Builder
- AI Coach Prompts
- Settings

## Progress system

`src/utils/progress.ts` calculates:

- Overall progress
- Photography progress
- Cinematography progress
- Color grading progress
- Practice progress
- Current level
- Current color level
- Skill scores
- Weak areas
- Strengths
- Next lesson
- Next assignment
- Recommendations
- Unlocked badges

## Extending the app

To add content:

1. Add lesson data to `src/data/curriculum.ts` or `src/data/colorLab.ts`.
2. Add category playbooks to `src/data/categories.ts`.
3. Add glossary terms to `src/data/glossary.ts`.
4. Add assignments to `src/data/practice.ts` or `colorLab.ts`.
5. Run `npm run validate`.
6. Run `npm run build`.

## Future backend option

A multi-device version could add:

- Auth
- Cloud database
- Media upload storage
- AI critique backend
- YouTube Data API integration
- Server-side recommendations
- PDF generation endpoint
