export interface CoachPrompt {
  id: string;
  title: string;
  category: string;
  prompt: string;
  useWhen: string;
}

export const aiCoachPrompts: CoachPrompt[] = [
  {
    id: 'analyze-photo-pro-mentor',
    title: 'Analyze this photo like a professional photography mentor.',
    category: 'Critique',
    useWhen: 'Use after uploading or describing a photo you want reviewed.',
    prompt: 'Analyze this photo like a professional photography mentor. Review subject clarity, composition, light, focus, exposure, color, background, story, editing, and portfolio potential. Give beginner-friendly advice first, then one advanced improvement.'
  },
  {
    id: 'composition-problems',
    title: 'Tell me what is wrong with my composition.',
    category: 'Composition',
    useWhen: 'Use when an image feels messy or weak but you do not know why.',
    prompt: 'Tell me what is wrong with my composition. Identify the subject, distractions, frame edges, balance, depth, lines, negative space, and what I should change next time using only my phone.'
  },
  {
    id: 'plan-product-shoot-phone',
    title: 'Help me plan a product shoot using only my phone.',
    category: 'Product',
    useWhen: 'Use before shooting a product at home.',
    prompt: 'Help me plan a product shoot using only my OnePlus phone and household items. Give a mood, light setup, props, background, lens choice, phone settings, shot list, editing workflow, and self-review checklist.'
  },
  {
    id: 'five-shot-sequence',
    title: 'Give me a 5-shot cinematic sequence for this scene.',
    category: 'Cinematography',
    useWhen: 'Use when you see a scene but do not know how to film it.',
    prompt: 'Give me a 5-shot cinematic sequence for this scene. Include shot size, angle, movement, lens choice, frame rate, lighting note, sound idea, and editing order.'
  },
  {
    id: 'lifestyle-reel-shot-list',
    title: 'Create a shot list for a lifestyle reel.',
    category: 'Lifestyle',
    useWhen: 'Use for social video planning.',
    prompt: 'Create a shot list for a lifestyle reel using only my OnePlus phone. Include hook, A-roll/B-roll, movement, audio, color mood, and export notes.'
  },
  {
    id: 'critique-lighting',
    title: 'Critique my lighting.',
    category: 'Lighting',
    useWhen: 'Use when a photo/video looks flat, harsh, or unclear.',
    prompt: 'Critique my lighting. Explain key light direction, shadow quality, contrast, subject separation, color temperature, exposure problems, and a practical fix I can do with window light, shade, lamp, paper, or a wall.'
  },
  {
    id: 'simple-camera-setting',
    title: 'Explain this camera setting in simple language.',
    category: 'Basics',
    useWhen: 'Use when a setting feels technical.',
    prompt: 'Explain this camera setting in simple language, then give a technical explanation, a OnePlus phone example, a common mistake, and a 10-minute practice task.'
  },
  {
    id: 'seven-day-practice-plan',
    title: 'Give me a 7-day practice plan.',
    category: 'Learning Path',
    useWhen: 'Use when you want weekly structure.',
    prompt: 'Give me a 7-day practice plan for mobile photography and cinematography. Include one lesson, one practical shoot, one self-review question, and one portfolio habit per day.'
  },
  {
    id: 'improve-vlogging-setup',
    title: 'Help me improve my vlogging setup.',
    category: 'Vlogging',
    useWhen: 'Use before or after recording yourself.',
    prompt: 'Help me improve my vlogging setup using my phone. Review framing, background, light, audio, script structure, B-roll, stabilization, and export settings.'
  },
  {
    id: 'boring-scene-cinematic',
    title: 'Turn this boring scene into a cinematic shot list.',
    category: 'Shot Design',
    useWhen: 'Use when an everyday place feels uninteresting.',
    prompt: 'Turn this boring scene into a cinematic shot list. Use only my phone, natural/available light, and simple movement. Include wide/medium/close/detail/reveal shots and a color mood.'
  },
  {
    id: 'product-path',
    title: 'Create a beginner-to-advanced practice path for product photography.',
    category: 'Product',
    useWhen: 'Use to specialize in a category.',
    prompt: 'Create a beginner-to-advanced practice path for product photography using only my phone. Include window light, backgrounds, reflectors, lens choice, editing, grading, portfolio projects, and scoring rubrics.'
  },
  {
    id: 'identify-shot-type',
    title: 'Tell me which shot type this is.',
    category: 'Shot Types',
    useWhen: 'Use while studying frames or videos.',
    prompt: 'Tell me which shot type this is. Explain whether it is wide, medium, close-up, detail, over-the-shoulder, POV, insert, cutaway, or another type, and why.'
  },
  {
    id: 'identify-shot-size',
    title: 'Help me identify whether this is wide, close-up, medium, or detail.',
    category: 'Shot Types',
    useWhen: 'Use to train shot grammar.',
    prompt: 'Help me identify whether this frame is a wide shot, close-up, medium shot, or detail shot. Explain the visual clues and how I could shoot a matching sequence.'
  },
  {
    id: 'youtube-plan-exposure',
    title: 'Give me a YouTube learning plan for ISO, shutter speed, and manual mode.',
    category: 'YouTube Learning',
    useWhen: 'Use before adding videos to lessons.',
    prompt: 'Give me a YouTube learning plan for ISO, shutter speed, and manual mode. Suggest search phrases, what to watch for, practice tasks after each video, and how to avoid DSLR-only advice.'
  },
  {
    id: 'color-coach-format',
    title: 'AI Color Grading Coach review format.',
    category: 'Color Grading',
    useWhen: 'Use inside the Color Lab after uploading or describing a frame.',
    prompt: 'Review my uploaded photo or video frame as a professional colorist, cinematographer, photo editor, film director, product photographer, mobile filmmaking expert, and visual style consultant. Answer in this format: 1. Current image/video analysis 2. What is working 3. What needs correction 4. Suggested color mood 5. Step-by-step grading plan 6. LUT recommendation, if useful 7. Mistakes to avoid 8. Final checklist 9. Skill score 10. Next practice task.'
  }
];
