# Moonlit FrameLab Academy

Moonlit FrameLab is a complete local-first photography and cinematography learning web app for a OnePlus 15 phone-first creator workflow. It teaches mobile photography, mobile cinematography, color grading, LUTs, visual style, practice planning, YouTube learning, AI coach prompts, progress tracking, and portfolio building.

The app is intentionally built around phone workflows rather than DSLR workflows. It assumes a phone with main, ultra-wide, and telephoto rear cameras and teaches how to use those lenses intentionally for daily life, home, street, product, people, pets, food, nature, wildlife, architecture, interiors, vlogs, B-roll, reels, documentaries, and short films.

## What is included

- Dashboard with current level, overall progress, photography progress, cinematography progress, color progress, weekly practice streak, skills, weak areas, strengths, recommendations, recent notes, upcoming practice, quick challenge, and AI coach entry points.
- Photography Academy with level-based curriculum from Beginner to Expert.
- Cinematography Academy with level-based curriculum from Beginner to Expert, including shot sizes, angles, camera movements, coverage, continuity, audio, editing, export, and professional mobile film planning.
- Color Grading, LUTs & Visual Style Lab with correction workflow, color wheels, color theory, LUT guidance, grade recipes, scopes education, tool mapping, exercises, final projects, and AI color grading coach format.
- Category Playbooks for photography and videography categories, each with what it means, when used, phone gear/settings, lens/mode guidance, lighting, mistakes, practice ladder, workflows, shot lists, YouTube slots, and self-assessment.
- Searchable glossary with simple explanation, technical explanation, phone-specific example, common mistake, practice task, related concepts, suggested video topic, and mini quiz.
- Practice Studio with real shooting assignments, step-by-step instructions, scoring rubrics, self-review, and local completion tracking.
- YouTube Learning Library using official YouTube embeds only. The app stores only IDs, titles, channel/duration metadata, topics, notes, timestamps, watched status, and save-for-later status.
- Portfolio Builder with project metadata, what was learned, what went wrong, before/after notes, favorite shots, best frame, self-rating, AI critique prompt, Markdown export, and print/PDF workflow.
- AI Coach Prompt Library for critique, composition, product shoots, shot lists, lighting, vlogging, shot identification, YouTube learning plans, and color grading review.
- Settings page with dark/light mode, local data export/import, and reset.

## Content scale

Current seed content validated by `npm run validate`:

- 246 lessons
- 143 glossary terms
- 27 practical assignments
- 39 category playbooks
- 25 YouTube learning seed records

## Tech stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Local-first browser storage with `localStorage`
- Component-based UI
- Data separated from UI in `src/data`

## Important YouTube rule

This app uses official YouTube embeds only through the standard iframe player URL format:

```text
https://www.youtube.com/embed/<video-id>
```

It does not download, copy, scrape, or rehost YouTube videos. The app stores only video IDs, titles, channel names, duration notes, topics, difficulty labels, learning notes, timestamp notes, watched status, save-for-later status, and lesson associations.

If YouTube API keys are not available, the app uses placeholder learning records with suggested search phrases and lets you manually attach video IDs to lessons.

## Getting started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open the local URL shown by Vite. The default is usually:

```text
http://localhost:5173
```

Validate seed data:

```bash
npm run validate
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

Run validation and build together:

```bash
npm test
```

## Deployment

The app is a static Vite build. After `npm run build`, deploy the `dist/` folder to any static hosting platform such as Vercel, Netlify, Cloudflare Pages, GitHub Pages, or a simple static server.

No backend is required for this version. Progress is stored locally in the browser. For a multi-device version, add authentication and a database layer later.

## Local data model

The core schema is in `src/data/schema.ts` and includes:

- User/app state
- Device profile
- Lessons
- Categories
- Glossary terms
- Practice assignments
- Quiz questions
- Progress records
- Skill scores
- YouTube video records
- Portfolio projects
- Notes
- Badges
- Recommendations
- Color recipes, palettes, workflows, and projects

## File structure

```text
src/
  App.tsx
  main.tsx
  index.css
  components/
    AppShell.tsx
    LessonDetail.tsx
    PracticeDetail.tsx
    ProgressRing.tsx
    QuizBlock.tsx
    VideoEmbed.tsx
    NoteBox.tsx
  data/
    schema.ts
    curriculum.ts
    categories.ts
    glossary.ts
    practice.ts
    colorLab.ts
    videos.ts
    prompts.ts
    levels.ts
    device.ts
    index.ts
  hooks/
    useAppState.ts
  pages/
    Dashboard.tsx
    AcademyPage.tsx
    CategoriesPage.tsx
    GlossaryPage.tsx
    PracticeStudioPage.tsx
    ColorLabPage.tsx
    YouTubeLibraryPage.tsx
    MyPathPage.tsx
    PortfolioPage.tsx
    AICoachPage.tsx
    SettingsPage.tsx
  utils/
    progress.ts
    export.ts
scripts/
  validate-data.ts
docs/
  ARCHITECTURE.md
  DEPLOYMENT.md
  TESTING_CHECKLIST.md
  ROADMAP.md
```

## Browser storage

The local state key is:

```text
moonlit-framelab-state-v1
```

Stored data includes completed lessons, completed practices, watched/saved videos, quiz scores, self-assessment scores, notes, portfolio projects, manual YouTube records, skill scores, color lab scores, practice history, and settings.

Use Settings → Export all progress JSON to back up your progress.

## Color grading teaching rule

The app constantly teaches color grading in this order:

1. Correction first
2. Mood second
3. Style third
4. Consistency fourth
5. Personal taste last

Core reminder:

> A good grade starts with a clean image. A LUT can help, but the artist controls the look.

## Testing status

Validated locally with:

```bash
npm test
```

This ran:

- TypeScript data validation
- Production TypeScript build
- Vite production build

Latest validation output:

```text
Validation passed: 246 lessons, 143 glossary terms, 27 assignments, 39 category playbooks, 25 YouTube records.
```
