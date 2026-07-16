# Testing Checklist

## Automated checks

Run:

```bash
npm test
```

This verifies:

- Curriculum data is deep enough to pass validation thresholds.
- Lesson IDs are unique.
- Lessons include objectives, explanations, phone-specific guidance, and quizzes.
- Assignments include shot lists, steps, and rubrics.
- Glossary terms include explanations and practice exercises.
- Production TypeScript build succeeds.
- Vite production build succeeds.

## Manual UI checklist

- Dashboard renders without error.
- Mobile bottom navigation works.
- Desktop sidebar navigation works.
- Photography Academy filters and lesson modal work.
- Cinematography Academy filters and lesson modal work.
- Lessons render objectives, explanations, phone workflow, examples, mistakes, practice task, checklist, quiz, YouTube slot, and notes.
- Quiz scoring saves locally.
- Mark lesson complete saves locally.
- Practice Studio filters and assignment modal work.
- Practice assignment scoring and completion save locally.
- Notes save and delete.
- Glossary search and mini quiz work.
- Category playbooks open and display full workflows.
- YouTube manual video ID embeds using official iframe URL.
- Watched and saved video toggles work.
- Color Lab tabs render: lessons, correction workflow, wheels/theory, LUTs, recipes, tools/scopes, exercises, projects, AI coach.
- Color Lab image preview accepts a local image file.
- Color Lab correction score saves locally.
- Portfolio project creation works.
- Portfolio Markdown export works.
- Print / Save PDF opens browser print.
- Settings dark/light mode works.
- Export/import progress JSON works.
- Reset clears local state.

## Mobile responsiveness checklist

- Sidebar is hidden on small screens.
- Bottom nav is visible and usable on phones.
- Cards wrap without horizontal overflow.
- Modals fit within viewport and scroll internally.
- Inputs and buttons are large enough for touch use.
- Lesson details remain readable on a phone.
- Color Lab comparison grid stacks or scrolls acceptably.

## YouTube compliance checklist

- No video files are downloaded.
- No YouTube scraping code exists.
- Embeds use `https://www.youtube.com/embed/<video-id>`.
- Manual video addition stores only metadata and ID.
- Seed records use search phrases when video IDs are unavailable.
