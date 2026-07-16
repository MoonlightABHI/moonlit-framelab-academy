import type { ContentType, LearningLevel, Lesson, QuizQuestion } from './schema';

interface LessonSeed {
  title: string;
  level: LearningLevel;
  type: ContentType;
  category: string;
  focus?: string;
  phoneTip?: string;
  practice?: string;
  suggestedSearch?: string;
  terms?: string[];
}

const slug = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 80);

const coreMistakes = (title: string, type: ContentType) => [
  `Treating ${title.toLowerCase()} as a random setting instead of a creative decision.`,
  'Using digital zoom before trying the telephoto lens or physically moving closer.',
  'Letting the phone auto-adjust focus, exposure, or white balance when consistency matters.',
  type === 'cinematography'
    ? 'Moving the phone before the shot has a clear beginning, middle, and end.'
    : 'Taking one frame and leaving before testing angle, background, light, and distance.',
  'Skipping self-review, so repeated mistakes stay invisible.'
];

const makeQuiz = (seed: LessonSeed, index: number): QuizQuestion[] => [
  {
    id: `${slug(seed.title)}-q1`,
    question: `What is the main purpose of learning ${seed.title.toLowerCase()} on a phone-first workflow?`,
    choices: [
      'To blindly copy DSLR settings',
      'To make intentional visual decisions using the phone camera you actually carry',
      'To avoid practice and rely on automatic filters',
      'To always use the ultra-wide lens'
    ],
    answerIndex: 1,
    explanation: 'Phone-first learning translates the idea into focus, exposure, lens choice, movement, light, and editing decisions that work on your OnePlus camera.'
  },
  {
    id: `${slug(seed.title)}-q2`,
    question: `Which habit improves ${seed.title.toLowerCase()} fastest?`,
    choices: [
      'Shoot one version and move on',
      'Compare at least three variations, review what changed, and write one note',
      'Use maximum saturation and sharpening',
      'Use only digital zoom'
    ],
    answerIndex: 1,
    explanation: 'Variation plus review trains your eye. The app stores completion, notes, quiz scores, and practice history so improvement becomes visible.'
  }
];

function makeLesson(seed: LessonSeed, index: number, seeds: LessonSeed[]): Lesson {
  const id = `${seed.type}-${seed.level.toLowerCase().replace(/\s+/g, '-')}-${slug(seed.title)}`;
  const next = seeds[index + 1]
    ? [`${seeds[index + 1].type}-${seeds[index + 1].level.toLowerCase().replace(/\s+/g, '-')}-${slug(seeds[index + 1].title)}`]
    : [];

  const modeSentence = seed.type === 'photography'
    ? 'For stills, slow down before tapping the shutter: clean the lens, choose main/ultra-wide/telephoto intentionally, lock focus when needed, and review the frame edges.'
    : seed.type === 'cinematography'
      ? 'For video, decide frame rate, resolution, stabilization, audio, and the start/end position of movement before recording.'
      : 'For color, correct first, create mood second, apply style third, match consistency fourth, and let personal taste guide the final polish.';

  const explanation = seed.focus ?? `${seed.title} teaches you to control one important part of image-making instead of hoping the automatic camera app guesses your intent.`;
  const phoneExplanation = seed.phoneTip
    ? (seed.phoneTip.toLowerCase().includes('phone') || seed.phoneTip.includes('OnePlus') ? seed.phoneTip : `On the OnePlus 15, ${seed.phoneTip.charAt(0).toLowerCase()}${seed.phoneTip.slice(1)}`)
    : `On the OnePlus 15, start with the main camera for the cleanest file, use the ultra-wide when space or scale matters, and use the telephoto when you need compression, background separation, or details. Avoid digital zoom unless the moment is more important than quality.`;

  return {
    id,
    title: seed.title,
    level: seed.level,
    type: seed.type,
    category: seed.category,
    estimatedTime: seed.level === 'Beginner' ? 12 : seed.level === 'Foundation' ? 16 : seed.level === 'Intermediate' ? 22 : seed.level === 'Advanced' ? 32 : 45,
    learningObjectives: [
      `Explain ${seed.title.toLowerCase()} in simple language.`,
      `Use ${seed.title.toLowerCase()} intentionally with the OnePlus 15 main, ultra-wide, or telephoto camera.`,
      `Complete a short practical exercise and judge the result with a checklist.`
    ],
    simpleExplanation: explanation,
    deepExplanation: `${seed.title} becomes useful when you connect it to subject, light, lens choice, background, motion, and story. The technical idea is only half the lesson; the other half is deciding what the viewer should feel and where the eye should go. ${modeSentence} On a phone, the small sensor, computational processing, HDR, stabilization, and lens switching can change the result quickly, so you learn to test, lock, compare, and review instead of trusting one automatic pass.`,
    phoneSpecificExplanation: phoneExplanation,
    examples: [
      `Daily-life example: use ${seed.title.toLowerCase()} while photographing a cup, window light, or a person at home.`,
      `Outdoor example: repeat the same subject with main, ultra-wide, and telephoto lenses and write how perspective, background, and mood changed.`,
      `Portfolio example: choose the strongest version and explain why it communicates the idea more clearly.`
    ],
    commonMistakes: coreMistakes(seed.title, seed.type),
    practiceTask: seed.practice ?? `Create a 10-minute drill: shoot or record the same subject three ways while changing only one variable related to ${seed.title.toLowerCase()}. Save the best result and write one sentence about what improved.`,
    checklist: [
      'Lens is clean and lens/mode choice is intentional.',
      'Focus is placed on the subject and exposure protects important highlights.',
      'Background supports the subject instead of competing with it.',
      'The result was compared against at least one alternate version.',
      'A note was added about what to repeat or avoid next time.'
    ],
    quiz: makeQuiz(seed, index),
    relatedGlossaryTerms: seed.terms ?? [seed.title.split(':')[0], 'Exposure', 'Composition'],
    relatedVideos: [],
    suggestedSearch: seed.suggestedSearch ?? `${seed.title} phone photography cinematography tutorial`,
    nextLessonIds: next
  };
}

const photoSeeds: LessonSeed[] = [
  { title: 'What Photography Is', level: 'Beginner', type: 'photography', category: 'Core Basics', focus: 'Photography is the practice of using light, timing, framing, and meaning to make a still image that tells the viewer what to notice.', practice: 'Photograph the same ordinary object as evidence, memory, design, and mood. Compare how framing changes meaning.', terms: ['Composition', 'Exposure'] },
  { title: 'How Phone Cameras Work', level: 'Beginner', type: 'photography', category: 'Phone Camera Basics', focus: 'Your phone combines a lens, small sensor, image processor, HDR, sharpening, noise reduction, and software choices to create the final file.', terms: ['HDR', 'Dynamic range', 'Sharpness'] },
  { title: 'Lens Basics: Wide, Ultra-Wide, Telephoto, and Digital Zoom', level: 'Beginner', type: 'photography', category: 'Phone Lenses', focus: 'The lens changes perspective, background size, edge distortion, and how close you need to stand.', phoneTip: 'Use main for quality, ultra-wide for space and dramatic foregrounds, telephoto for portraits/details/compression, and digital zoom only when there is no time to move.', terms: ['Focal length', 'Optical zoom', 'Digital zoom', 'Telephoto compression'] },
  { title: 'Tap to Focus', level: 'Beginner', type: 'photography', category: 'Focus', focus: 'Tap to focus tells the phone what must be sharp and often influences exposure too.', terms: ['Focus', 'Sharpness'] },
  { title: 'Exposure Basics', level: 'Beginner', type: 'photography', category: 'Exposure', focus: 'Exposure is how bright or dark the image is. Good exposure protects important detail and supports the mood.', terms: ['Exposure', 'Highlights', 'Shadows'] },
  { title: 'Brightness Control and Exposure Compensation', level: 'Beginner', type: 'photography', category: 'Exposure', focus: 'Brightness control is your quick way to override the phone when it makes snow, windows, faces, or night scenes too bright or too dark.', terms: ['Exposure compensation', 'Metering'] },
  { title: 'Grid Lines', level: 'Beginner', type: 'photography', category: 'Composition', focus: 'Grid lines help keep horizons level and place subjects intentionally.', terms: ['Composition', 'Rule of thirds'] },
  { title: 'Rule of Thirds', level: 'Beginner', type: 'photography', category: 'Composition', focus: 'The rule of thirds places key elements near grid intersections to create balance and direction.', terms: ['Rule of thirds', 'Composition'] },
  { title: 'Subject and Background Separation', level: 'Beginner', type: 'photography', category: 'Composition', focus: 'Separation makes the subject easy to read by controlling distance, lens choice, light, contrast, and background clutter.', terms: ['Background', 'Depth of field', 'Bokeh'] },
  { title: 'Portrait vs Landscape Orientation', level: 'Beginner', type: 'photography', category: 'Framing', focus: 'Orientation changes how the viewer travels through the frame and where the image will be used.', terms: ['Aspect ratio', 'Framing'] },
  { title: 'Clean Backgrounds', level: 'Beginner', type: 'photography', category: 'Composition', focus: 'A clean background removes distractions so the subject becomes obvious even on a small phone screen.', terms: ['Background', 'Negative space'] },
  { title: 'Framing', level: 'Beginner', type: 'photography', category: 'Composition', focus: 'Framing uses edges, doorways, windows, shadows, people, or objects to guide attention.', terms: ['Framing', 'Composition'] },
  { title: 'Basic Composition', level: 'Beginner', type: 'photography', category: 'Composition', focus: 'Composition is the arrangement of subject, background, lines, space, and light inside the frame.', terms: ['Composition', 'Leading lines', 'Symmetry'] },
  { title: 'Basic Editing', level: 'Beginner', type: 'photography', category: 'Editing', focus: 'Basic editing means correction first: crop, exposure, white balance, highlights, shadows, contrast, and natural color before style.', terms: ['Exposure', 'White balance', 'Contrast'] },
  { title: 'How to Avoid Blurry Photos', level: 'Beginner', type: 'photography', category: 'Sharpness', focus: 'Blur comes from subject movement, shaky hands, missed focus, dirty lenses, low light, or too much digital zoom.', terms: ['Shutter speed', 'Focus', 'Sharpness'] },
  { title: 'How to Hold the Phone Steadily', level: 'Beginner', type: 'photography', category: 'Stability', focus: 'Steady holding improves sharpness and lets the phone use cleaner processing in low light.', terms: ['Stabilization', 'Shutter speed'] },
  { title: 'When to Use Main, Ultra-Wide, and Telephoto Lenses', level: 'Beginner', type: 'photography', category: 'Phone Lenses', focus: 'Lens choice is a storytelling decision: main for clean normal view, ultra-wide for space, telephoto for compression and focus.', terms: ['Focal length', 'Telephoto compression'] },

  { title: 'ISO for Phone Photography', level: 'Foundation', type: 'photography', category: 'Exposure', focus: 'ISO controls sensor gain. Higher ISO brightens the image but usually increases noise and smears detail after phone noise reduction.', phoneTip: 'In Pro mode, keep ISO low whenever possible and add light or stabilize before raising ISO. At night, compare auto mode and Pro mode to see how noise reduction changes texture.', terms: ['ISO', 'Noise', 'Exposure triangle'] },
  { title: 'Shutter Speed for Still Photos', level: 'Foundation', type: 'photography', category: 'Exposure', focus: 'Shutter speed controls how long light is collected and whether movement freezes or blurs.', phoneTip: 'Use faster shutter for pets, people, or street movement; use a tripod/steady surface for slow shutter and long exposure.', terms: ['Shutter speed', 'Motion blur', 'Long exposure'] },
  { title: 'Phone Aperture and Why It Differs from DSLR Aperture', level: 'Foundation', type: 'photography', category: 'Exposure', focus: 'Most phone lenses have fixed physical apertures, so depth and brightness are controlled more by lens choice, subject distance, software portrait mode, ISO, shutter, and processing.', terms: ['Aperture', 'Depth of field', 'Bokeh'] },
  { title: 'Exposure Triangle Adapted for Phones', level: 'Foundation', type: 'photography', category: 'Exposure', focus: 'On phones, exposure is still ISO, shutter, and aperture, but aperture is mostly fixed and computational HDR strongly influences the final look.', terms: ['Exposure', 'ISO', 'Shutter speed', 'Aperture'] },
  { title: 'White Balance', level: 'Foundation', type: 'photography', category: 'Color', focus: 'White balance keeps neutral objects neutral and skin believable by correcting the color temperature and tint of light.', terms: ['White balance', 'Temperature', 'Tint'] },
  { title: 'Focus Lock', level: 'Foundation', type: 'photography', category: 'Focus', focus: 'Focus lock keeps the phone from refocusing when the subject, background, or light changes.', terms: ['Focus', 'Sharpness'] },
  { title: 'Exposure Lock', level: 'Foundation', type: 'photography', category: 'Exposure', focus: 'Exposure lock prevents the phone from brightening or darkening while you reframe or wait for a moment.', terms: ['Exposure', 'Metering'] },
  { title: 'HDR and When to Use It', level: 'Foundation', type: 'photography', category: 'Dynamic Range', focus: 'HDR combines or processes exposures to preserve bright and dark detail, especially in skies, windows, and backlit scenes.', terms: ['HDR', 'Dynamic range', 'Highlights', 'Shadows'] },
  { title: 'Dynamic Range', level: 'Foundation', type: 'photography', category: 'Dynamic Range', focus: 'Dynamic range is how much bright and dark detail the camera can hold at once.', terms: ['Dynamic range', 'Highlights', 'Shadows'] },
  { title: 'Highlights and Shadows', level: 'Foundation', type: 'photography', category: 'Exposure', focus: 'Highlights are bright tones, shadows are dark tones, and both must keep useful detail unless the mood demands otherwise.', terms: ['Highlights', 'Shadows', 'Histogram'] },
  { title: 'Natural Light', level: 'Foundation', type: 'photography', category: 'Lighting', focus: 'Natural light changes direction, softness, color, and intensity throughout the day.', terms: ['Natural light', 'Soft light', 'Hard light'] },
  { title: 'Golden Hour', level: 'Foundation', type: 'photography', category: 'Lighting', focus: 'Golden hour gives low-angle warm light, long shadows, and flattering portraits or landscapes.', terms: ['Golden hour', 'Backlight'] },
  { title: 'Blue Hour', level: 'Foundation', type: 'photography', category: 'Lighting', focus: 'Blue hour gives soft cool ambient light that can mix beautifully with warm street or window lights.', terms: ['Blue hour', 'White balance'] },
  { title: 'Backlighting', level: 'Foundation', type: 'photography', category: 'Lighting', focus: 'Backlighting places the light behind the subject for glow, silhouettes, rim light, and depth.', terms: ['Backlight', 'Rim light', 'Silhouette'] },
  { title: 'Side Lighting', level: 'Foundation', type: 'photography', category: 'Lighting', focus: 'Side light reveals shape, texture, and mood by creating one bright side and one shadow side.', terms: ['Key light', 'Shadows', 'Contrast'] },
  { title: 'Soft Light vs Hard Light', level: 'Foundation', type: 'photography', category: 'Lighting', focus: 'Soft light has gentle transitions; hard light has sharp shadows and stronger contrast.', terms: ['Soft light', 'Hard light', 'Contrast'] },
  { title: 'Reflections', level: 'Foundation', type: 'photography', category: 'Composition', focus: 'Reflections add symmetry, layers, depth, and visual surprise.', terms: ['Symmetry', 'Framing'] },
  { title: 'Leading Lines', level: 'Foundation', type: 'photography', category: 'Composition', focus: 'Leading lines guide the viewer toward the subject or through the frame.', terms: ['Leading lines', 'Composition'] },
  { title: 'Symmetry', level: 'Foundation', type: 'photography', category: 'Composition', focus: 'Symmetry creates balance, calm, formality, or graphic impact.', terms: ['Symmetry', 'Architecture photography'] },
  { title: 'Patterns', level: 'Foundation', type: 'photography', category: 'Composition', focus: 'Patterns create rhythm and make a photo visually satisfying, especially when one element breaks the pattern.', terms: ['Patterns', 'Composition'] },
  { title: 'Negative Space', level: 'Foundation', type: 'photography', category: 'Composition', focus: 'Negative space gives the subject breathing room and can create calm, isolation, or luxury.', terms: ['Negative space', 'Composition'] },
  { title: 'Depth: Foreground, Midground, Background', level: 'Foundation', type: 'photography', category: 'Composition', focus: 'Depth makes a phone image feel less flat by layering objects at different distances.', terms: ['Foreground', 'Background', 'Depth'] },
  { title: 'Basic Color Theory', level: 'Foundation', type: 'photography', category: 'Color', focus: 'Color theory helps you choose backgrounds, clothing, props, and edits that support the mood instead of fighting it.', terms: ['Color harmony', 'Saturation', 'Contrast'] },
  { title: 'Cropping and Aspect Ratios', level: 'Foundation', type: 'photography', category: 'Editing', focus: 'Cropping changes emphasis and aspect ratio determines how the image fits Instagram, YouTube thumbnails, websites, and print.', terms: ['Aspect ratio', 'Cropping'] },
  { title: 'Photo File Organization', level: 'Foundation', type: 'photography', category: 'Workflow', focus: 'File organization helps you find, compare, edit, and build a portfolio instead of losing work in a camera roll.', terms: ['Workflow', 'Portfolio'] },

  { title: 'Manual/Pro Mode', level: 'Intermediate', type: 'photography', category: 'Pro Mode', focus: 'Manual/Pro mode lets you control ISO, shutter, focus, white balance, exposure compensation, and sometimes RAW capture.', terms: ['ISO', 'Shutter speed', 'White balance', 'RAW'] },
  { title: 'RAW vs JPEG/HEIF', level: 'Intermediate', type: 'photography', category: 'File Formats', focus: 'RAW gives more editing flexibility; JPEG/HEIF are processed and convenient but less tolerant of heavy edits.', terms: ['RAW', 'JPEG', 'HEIF'] },
  { title: 'Long Exposure', level: 'Intermediate', type: 'photography', category: 'Creative Exposure', focus: 'Long exposure records movement over time, turning water, clouds, lights, and people into streaks or soft blur.', terms: ['Long exposure', 'Shutter speed', 'Motion blur'] },
  { title: 'Motion Blur', level: 'Intermediate', type: 'photography', category: 'Creative Exposure', focus: 'Motion blur can show energy, speed, or softness when the subject moves during the exposure.', terms: ['Motion blur', 'Shutter speed'] },
  { title: 'Panning', level: 'Intermediate', type: 'photography', category: 'Creative Exposure', focus: 'Panning follows a moving subject so the subject stays clearer while the background streaks.', terms: ['Panning', 'Motion blur'] },
  { title: 'Silhouettes', level: 'Intermediate', type: 'photography', category: 'Lighting', focus: 'A silhouette exposes for a bright background so the subject becomes a dark readable shape.', terms: ['Silhouette', 'Backlight', 'Exposure'] },
  { title: 'Low-Light Photography', level: 'Intermediate', type: 'photography', category: 'Night', focus: 'Low-light photography balances noise, shutter speed, stabilization, subject movement, and artificial light color.', terms: ['Noise', 'ISO', 'Shutter speed'] },
  { title: 'Night Photography', level: 'Intermediate', type: 'photography', category: 'Night', focus: 'Night photography uses contrast, light sources, reflections, and stable technique to create atmosphere after dark.', terms: ['Night photography', 'Highlights', 'Shadows'] },
  { title: 'Street Photography', level: 'Intermediate', type: 'photography', category: 'Street', focus: 'Street photography observes gesture, light, layers, moments, and human context in public spaces.', terms: ['Composition', 'Decisive moment'] },
  { title: 'Portrait Lighting', level: 'Intermediate', type: 'photography', category: 'Portrait', focus: 'Portrait lighting shapes the face, controls mood, and separates the subject from the background.', terms: ['Key light', 'Fill light', 'Rim light'] },
  { title: 'Product Photography Setup at Home', level: 'Intermediate', type: 'photography', category: 'Product', focus: 'Product photography uses clean surfaces, controlled light, accurate color, and thoughtful props to make an object desirable.', terms: ['Product photography', 'White balance'] },
  { title: 'Food Photography', level: 'Intermediate', type: 'photography', category: 'Food', focus: 'Food photography makes texture, freshness, color, and context appetizing.', terms: ['Food photography', 'Soft light'] },
  { title: 'Architecture Photography', level: 'Intermediate', type: 'photography', category: 'Architecture', focus: 'Architecture photography uses lines, symmetry, perspective control, scale, and light to show a built space clearly.', terms: ['Architecture photography', 'Leading lines', 'Symmetry'] },
  { title: 'Nature Photography', level: 'Intermediate', type: 'photography', category: 'Nature', focus: 'Nature photography observes weather, light, texture, pattern, scale, and living details.', terms: ['Nature photography', 'Golden hour'] },
  { title: 'Wildlife Basics', level: 'Intermediate', type: 'photography', category: 'Wildlife', focus: 'Wildlife basics prioritize patience, distance, ethical behavior, fast shutter, telephoto perspective, and observation.', terms: ['Wildlife photography', 'Telephoto compression'] },
  { title: 'Event Photography', level: 'Intermediate', type: 'photography', category: 'Event', focus: 'Event photography captures atmosphere, people, details, action, and emotional moments while staying unobtrusive.', terms: ['Event photography', 'Storytelling'] },
  { title: 'Storytelling Through Photo Series', level: 'Intermediate', type: 'photography', category: 'Storytelling', focus: 'A photo series uses sequence, variety, rhythm, and contrast to communicate more than one isolated image can.', terms: ['Storytelling', 'Shot list'] },
  { title: 'Editing Workflow', level: 'Intermediate', type: 'photography', category: 'Editing', focus: 'A clean editing workflow moves from selection to correction to style to export, without destroying the original.', terms: ['Workflow', 'Color correction'] },
  { title: 'Color Grading Photos', level: 'Intermediate', type: 'photography', category: 'Color', focus: 'Photo grading gives mood through contrast, color balance, saturation, curves, HSL, and local adjustments after correction.', terms: ['Color grading', 'HSL', 'Curves'] },
  { title: 'Building Visual Style', level: 'Intermediate', type: 'photography', category: 'Style', focus: 'Visual style is repeated decision-making in light, subjects, colors, composition, contrast, and editing.', terms: ['Visual style', 'Color grading'] },
  { title: 'Shooting With Constraints', level: 'Intermediate', type: 'photography', category: 'Practice Method', focus: 'Constraints force creativity by limiting lens, location, color, time, subject, or composition rule.', terms: ['Composition', 'Practice'] },

  { title: 'Advanced Composition', level: 'Advanced', type: 'photography', category: 'Composition', focus: 'Advanced composition balances hierarchy, tension, rhythm, layers, geometry, color, and visual weight.', terms: ['Composition', 'Visual hierarchy'] },
  { title: 'Visual Hierarchy', level: 'Advanced', type: 'photography', category: 'Composition', focus: 'Visual hierarchy decides what the viewer sees first, second, and third using size, contrast, sharpness, color, and placement.', terms: ['Visual hierarchy', 'Contrast'] },
  { title: 'Gestalt Principles', level: 'Advanced', type: 'photography', category: 'Composition', focus: 'Gestalt principles explain how viewers group shapes, lines, proximity, similarity, closure, and figure-ground relationships.', terms: ['Gestalt principles', 'Framing'] },
  { title: 'Layering', level: 'Advanced', type: 'photography', category: 'Composition', focus: 'Layering uses foreground, midground, and background activity to create depth and complex storytelling.', terms: ['Layering', 'Foreground', 'Background'] },
  { title: 'Juxtaposition', level: 'Advanced', type: 'photography', category: 'Storytelling', focus: 'Juxtaposition places contrasting subjects, ideas, colors, or scales together to create meaning.', terms: ['Juxtaposition', 'Storytelling'] },
  { title: 'Mood Creation', level: 'Advanced', type: 'photography', category: 'Style', focus: 'Mood comes from light, color, contrast, subject expression, weather, texture, and editing restraint.', terms: ['Mood', 'Color grading'] },
  { title: 'Lens Compression Using Telephoto', level: 'Advanced', type: 'photography', category: 'Phone Lenses', focus: 'Telephoto compression makes background elements appear larger and closer, useful for portraits, streets, mountains, and product details.', terms: ['Telephoto compression', 'Focal length'] },
  { title: 'Environmental Portraits', level: 'Advanced', type: 'photography', category: 'Portrait', focus: 'Environmental portraits show a person and the context that reveals identity, work, mood, or story.', terms: ['Portrait photography', 'Storytelling'] },
  { title: 'Editorial-Style Product Photography', level: 'Advanced', type: 'photography', category: 'Product', focus: 'Editorial product images sell a story, lifestyle, and mood, not just the object.', terms: ['Product photography', 'Moodboard'] },
  { title: 'Commercial Product Lighting', level: 'Advanced', type: 'photography', category: 'Product', focus: 'Commercial product lighting controls reflections, edges, surfaces, color accuracy, and brand feel.', terms: ['Key light', 'Fill light', 'Product photography'] },
  { title: 'Lifestyle Brand Photography', level: 'Advanced', type: 'photography', category: 'Lifestyle', focus: 'Lifestyle brand photography makes a product, place, or activity feel naturally desirable in real life.', terms: ['Lifestyle photography', 'Brand campaign'] },
  { title: 'Advanced Mobile RAW Workflow', level: 'Advanced', type: 'photography', category: 'Editing', focus: 'Advanced RAW workflow protects highlight detail, manages noise, uses local adjustments, and preserves natural texture.', terms: ['RAW', 'Histogram', 'Noise'] },
  { title: 'Advanced Night Photography', level: 'Advanced', type: 'photography', category: 'Night', focus: 'Advanced night work uses light pools, silhouettes, reflections, color contrast, stable support, and careful noise control.', terms: ['Night photography', 'Noise', 'Color contrast'] },
  { title: 'Creative Long Exposure', level: 'Advanced', type: 'photography', category: 'Creative Exposure', focus: 'Creative long exposure uses time as a design element for traffic trails, water, crowds, sky, or intentional blur.', terms: ['Long exposure', 'Motion blur'] },
  { title: 'Intentional Camera Movement', level: 'Advanced', type: 'photography', category: 'Creative Exposure', focus: 'Intentional camera movement turns blur into painterly rhythm through direction, speed, and subject contrast.', terms: ['Intentional camera movement', 'Motion blur'] },
  { title: 'Advanced Color Grading', level: 'Advanced', type: 'photography', category: 'Color', focus: 'Advanced grading uses curves, HSL, masks, color wheels, and consistency checks to create a repeatable look.', terms: ['Color grading', 'Curves', 'HSL', 'LUT'] },
  { title: 'Creating a Photo Essay', level: 'Advanced', type: 'photography', category: 'Storytelling', focus: 'A photo essay uses opening, context, detail, action, emotion, transition, and closing images to communicate a complete idea.', terms: ['Photo essay', 'Storytelling'] },
  { title: 'Building a Portfolio', level: 'Advanced', type: 'photography', category: 'Portfolio', focus: 'A portfolio is a curated sequence that shows consistency, range, taste, and decision-making.', terms: ['Portfolio', 'Sequencing'] },
  { title: 'Client-Style Briefs', level: 'Advanced', type: 'photography', category: 'Professional Workflow', focus: 'A client-style brief defines objective, audience, mood, deliverables, constraints, references, and success criteria.', terms: ['Brief', 'Shot list'] },
  { title: 'Pre-Production Planning for Photo Shoots', level: 'Advanced', type: 'photography', category: 'Professional Workflow', focus: 'Pre-production turns inspiration into location, light, props, shot list, schedule, and backup plan.', terms: ['Pre-production', 'Moodboard', 'Shot list'] },
  { title: 'Shot Lists for Photography', level: 'Advanced', type: 'photography', category: 'Professional Workflow', focus: 'A shot list prevents missed coverage and helps you capture wide, medium, detail, action, portrait, and closing frames.', terms: ['Shot list', 'Coverage'] },

  { title: 'Developing a Signature Visual Style', level: 'Expert', type: 'photography', category: 'Style', focus: 'A signature style emerges from repeated choices in subject, light, color, contrast, composition, pacing, and editing restraint.', terms: ['Visual style', 'Portfolio'] },
  { title: 'Creating Professional Photo Stories', level: 'Expert', type: 'photography', category: 'Storytelling', focus: 'Professional photo stories combine research, access, narrative structure, visual consistency, and ethical editing.', terms: ['Documentary storytelling', 'Photo essay'] },
  { title: 'Brand Campaign Photography', level: 'Expert', type: 'photography', category: 'Commercial', focus: 'Brand campaign photography aligns creative concept, audience, product truth, usage context, and deliverables.', terms: ['Brand campaign', 'Brief'] },
  { title: 'Cinematic Still Photography', level: 'Expert', type: 'photography', category: 'Cinematic Style', focus: 'Cinematic stills borrow from film language: motivated light, blocking, frame tension, color palette, and implied before/after action.', terms: ['Cinematic language', 'Color palette'] },
  { title: 'Documentary Storytelling', level: 'Expert', type: 'photography', category: 'Documentary', focus: 'Documentary storytelling requires observation, honesty, context, patience, sequence, and respect for subjects.', terms: ['Documentary storytelling', 'Ethics'] },
  { title: 'Advanced Critique', level: 'Expert', type: 'photography', category: 'Critique', focus: 'Advanced critique separates intention, execution, emotional impact, technical control, originality, and next iteration.', terms: ['Critique', 'Self-review'] },
  { title: 'Portfolio Sequencing', level: 'Expert', type: 'photography', category: 'Portfolio', focus: 'Sequencing controls rhythm, contrast, progression, surprise, and the memory the viewer keeps after the final image.', terms: ['Portfolio', 'Sequencing'] },
  { title: 'Visual Consistency', level: 'Expert', type: 'photography', category: 'Style', focus: 'Consistency means images feel related through color, contrast, subject distance, editing, and emotional tone while avoiding sameness.', terms: ['Visual consistency', 'Color grading'] },
  { title: 'Working With Briefs', level: 'Expert', type: 'photography', category: 'Professional Workflow', focus: 'Working with briefs means translating goals into visual decisions, shot lists, deadlines, exports, and review criteria.', terms: ['Brief', 'Deliverables'] },
  { title: 'Creating Moodboards', level: 'Expert', type: 'photography', category: 'Pre-Production', focus: 'Moodboards define color, light, texture, styling, composition, and emotion before the shoot begins.', terms: ['Moodboard', 'Color palette'] },
  { title: 'Creating Lighting Diagrams', level: 'Expert', type: 'photography', category: 'Lighting', focus: 'Lighting diagrams record subject position, light direction, modifiers, background, camera angle, and result.', terms: ['Lighting diagram', 'Key light', 'Fill light'] },
  { title: 'Planning Shoots Like a Professional', level: 'Expert', type: 'photography', category: 'Professional Workflow', focus: 'Professional planning balances creative intent with time, location, weather, props, people, battery, storage, permissions, and backup ideas.', terms: ['Pre-production', 'Shot list'] },
  { title: 'Exporting for Instagram, YouTube Thumbnails, Websites, Print, and Portfolio', level: 'Expert', type: 'photography', category: 'Export', focus: 'Exporting adapts size, aspect ratio, sharpening, color profile, file format, and naming to the final destination.', terms: ['Export', 'Aspect ratio'] },
  { title: 'Building a Professional Photography Workflow', level: 'Expert', type: 'photography', category: 'Workflow', focus: 'A professional workflow covers plan, shoot, backup, select, edit, sequence, export, archive, and review.', terms: ['Workflow', 'Portfolio'] },
  { title: 'Self-Review System', level: 'Expert', type: 'photography', category: 'Critique', focus: 'Self-review turns taste into repeatable improvement by scoring intention, light, composition, focus, color, story, and edit quality.', terms: ['Self-review', 'Critique'] },
  { title: 'How to Teach Others', level: 'Expert', type: 'photography', category: 'Teaching', focus: 'Teaching others proves mastery because you must explain simply, demonstrate clearly, and create useful practice loops.', terms: ['Mentoring', 'Practice'] }
];

const shotTypes = [
  'Extreme Wide Shot', 'Wide Shot', 'Full Shot', 'Medium Full Shot', 'Medium Shot', 'Medium Close-Up', 'Close-Up', 'Extreme Close-Up', 'Insert Shot', 'Cutaway Shot', 'Establishing Shot', 'Over-the-Shoulder Shot', 'POV Shot', 'Two-Shot', 'Reaction Shot', 'Detail Shot', 'Hero Shot', 'Beauty Shot', 'Product Shot', 'B-Roll', 'A-Roll', 'Talking Head', 'Vlogging Shot', 'Walk-and-Talk Shot'
];
const cameraAngles = ['Eye-Level Angle', 'Low Angle', 'High Angle', 'Dutch Angle', 'Overhead Angle', 'Worm’s-Eye Angle', 'Bird’s-Eye View', 'Shoulder-Level Angle', 'Hip-Level Angle', 'Ground-Level Angle'];
const cameraMovements = ['Pan', 'Tilt', 'Push-In', 'Pull-Out', 'Dolly-In', 'Dolly-Out', 'Truck Left/Right', 'Pedestal Up/Down', 'Arc Shot', 'Orbit Shot', 'Reveal Shot', 'Tracking Shot', 'Follow Shot', 'Handheld Shot', 'Static Shot', 'Whip Pan', 'Rack Focus', 'Zoom vs Physical Movement', 'Parallax Movement'];

const cinemaSeeds: LessonSeed[] = [
  { title: 'What Cinematography Is', level: 'Beginner', type: 'cinematography', category: 'Core Basics', focus: 'Cinematography is the art of using camera, light, movement, composition, color, and lens choice to support a moving story.', terms: ['Cinematic language', 'Composition'] },
  { title: 'Photography vs Cinematography', level: 'Beginner', type: 'cinematography', category: 'Core Basics', focus: 'Photography freezes one decisive frame; cinematography designs a sequence of frames, motion, time, sound, and continuity.', terms: ['A-roll', 'B-roll', 'Continuity'] },
  { title: 'Video Resolution', level: 'Beginner', type: 'cinematography', category: 'Video Settings', focus: 'Resolution is frame size. Higher resolution gives more detail and cropping flexibility but uses more storage and processing.', terms: ['Resolution', 'Aspect ratio'] },
  { title: 'Frame Rate', level: 'Beginner', type: 'cinematography', category: 'Video Settings', focus: 'Frame rate is how many frames are recorded per second and it changes motion feel.', terms: ['Frame rate', '24fps look', '60fps motion'] },
  { title: '24fps, 30fps, 60fps, and 120fps', level: 'Beginner', type: 'cinematography', category: 'Video Settings', focus: '24fps feels cinematic, 30fps feels standard and clear, 60fps feels smooth and can slow down, and 120fps is for short dramatic slow motion.', terms: ['24fps look', '30fps video', '60fps motion', '120fps slow motion'] },
  { title: 'Shutter Speed for Video', level: 'Beginner', type: 'cinematography', category: 'Video Exposure', focus: 'Video shutter speed controls motion blur in each frame and must work with frame rate.', terms: ['Shutter speed', 'Motion blur'] },
  { title: '180-Degree Shutter Rule for Phone Users', level: 'Beginner', type: 'cinematography', category: 'Video Exposure', focus: 'The 180-degree shutter rule suggests shutter speed around double the frame rate for natural motion blur.', phoneTip: 'When Pro Video allows it, try 1/48 at 24fps or 1/60 at 30fps. In bright daylight, you may need to accept faster shutter unless you use an ND filter.', terms: ['180-degree shutter rule', 'Shutter speed'] },
  { title: 'Stabilization', level: 'Beginner', type: 'cinematography', category: 'Camera Handling', focus: 'Stabilization reduces shake but cannot fix unclear movement intent.', terms: ['Stabilization', 'OIS', 'EIS'] },
  { title: 'How to Hold the Phone for Video', level: 'Beginner', type: 'cinematography', category: 'Camera Handling', focus: 'Good handheld video uses two hands, tucked elbows, slow steps, and a planned end frame.', terms: ['Stabilization', 'Handheld shot'] },
  { title: 'Landscape vs Vertical Video', level: 'Beginner', type: 'cinematography', category: 'Framing', focus: 'Orientation should match the platform and story: landscape for cinematic/YouTube, vertical for reels/shorts/stories.', terms: ['Aspect ratio', 'Framing'] },
  { title: 'Focus and Exposure Lock for Video', level: 'Beginner', type: 'cinematography', category: 'Camera Control', focus: 'Locking focus and exposure prevents pulsing, hunting, and brightness shifts during a shot.', terms: ['Focus', 'Exposure lock'] },
  { title: 'Basic Video Composition', level: 'Beginner', type: 'cinematography', category: 'Composition', focus: 'Video composition includes frame balance, headroom, look room, leading lines, background, and movement space.', terms: ['Composition', 'Framing'] },
  { title: 'Basic Camera Movement', level: 'Beginner', type: 'cinematography', category: 'Movement', focus: 'Camera movement must have a reason: reveal, follow, emphasize, transition, or create emotion.', terms: ['Motivated movement', 'Tracking shot'] },
  { title: 'Basic Storytelling', level: 'Beginner', type: 'cinematography', category: 'Storytelling', focus: 'A simple video needs a beginning, change, and ending, even if it is only 15 seconds long.', terms: ['Storyboard', 'Shot list'] },
  { title: 'Clean Audio Basics', level: 'Beginner', type: 'cinematography', category: 'Audio', focus: 'Clean audio starts with reducing distance, wind, echo, noise, and handling sounds.', terms: ['Room tone', 'Voiceover', 'Sound design'] },
  ...shotTypes.map((title) => ({ title: `${title} Explained`, level: 'Foundation' as const, type: 'cinematography' as const, category: 'Shot Types', focus: `${title} is a standard framing choice that controls scale, emotion, information, and what the viewer notices in the scene.`, practice: `Record a 5-second ${title.toLowerCase()} of a person, object, or place. Then record a second version with a different lens and compare the emotion.`, suggestedSearch: `${title} camera shot explained filmmaking`, terms: ['Shot size', title.replace(' Explained', '')] })),
  ...cameraAngles.map((title) => ({ title: `${title} Explained`, level: 'Foundation' as const, type: 'cinematography' as const, category: 'Camera Angles', focus: `${title} changes power, intimacy, tension, scale, and the viewer's relationship to the subject.`, practice: `Film one object or person from ${title.toLowerCase()}, then repeat at eye level. Write which one feels stronger and why.`, suggestedSearch: `${title} camera angle explained`, terms: ['Camera angle', title] })),
  ...cameraMovements.map((title) => ({ title: `${title} Movement`, level: 'Foundation' as const, type: 'cinematography' as const, category: 'Camera Movements', focus: `${title} is a movement tool. Use it only when it reveals information, follows action, creates emotion, or improves rhythm.`, practice: `Create a 5-second ${title.toLowerCase()} with a clear start frame, smooth middle, and stable end frame.`, suggestedSearch: `${title} camera movement phone filmmaking`, terms: ['Camera movement', title] })),

  { title: 'Scene Coverage', level: 'Intermediate', type: 'cinematography', category: 'Coverage', focus: 'Coverage means recording enough angles, sizes, cutaways, and details to edit a complete scene.', terms: ['Coverage', 'Shot list'] },
  { title: 'Continuity', level: 'Intermediate', type: 'cinematography', category: 'Editing Grammar', focus: 'Continuity keeps screen direction, action, props, eyelines, lighting, and timing believable between shots.', terms: ['Continuity', 'Screen direction'] },
  { title: '180-Degree Rule', level: 'Intermediate', type: 'cinematography', category: 'Editing Grammar', focus: 'The 180-degree rule keeps camera positions on one side of an imaginary line so screen direction stays clear.', terms: ['180-degree rule', 'Screen direction'] },
  { title: '30-Degree Rule', level: 'Intermediate', type: 'cinematography', category: 'Editing Grammar', focus: 'The 30-degree rule avoids awkward jump cuts by changing camera angle or size enough between cuts.', terms: ['30-degree rule', 'Jump cut'] },
  { title: 'Match Cuts', level: 'Intermediate', type: 'cinematography', category: 'Editing Grammar', focus: 'A match cut connects shots through similar shape, movement, color, or action.', terms: ['Match cut', 'Editing rhythm'] },
  { title: 'J-Cuts and L-Cuts', level: 'Intermediate', type: 'cinematography', category: 'Editing Grammar', focus: 'J-cuts and L-cuts let audio lead or trail video, making edits smoother and more emotional.', terms: ['J-cut', 'L-cut'] },
  { title: 'Shot Reverse Shot', level: 'Intermediate', type: 'cinematography', category: 'Editing Grammar', focus: 'Shot reverse shot covers conversation or reaction by alternating compatible angles.', terms: ['Shot reverse shot', 'Eyeline match'] },
  { title: 'Eyeline Match', level: 'Intermediate', type: 'cinematography', category: 'Editing Grammar', focus: 'Eyeline match makes viewers believe a person is looking at the object, person, or direction shown in the next shot.', terms: ['Eyeline match', 'Continuity'] },
  { title: 'Screen Direction', level: 'Intermediate', type: 'cinematography', category: 'Editing Grammar', focus: 'Screen direction keeps movement left-to-right or right-to-left consistent so geography is clear.', terms: ['Screen direction', 'Continuity'] },
  { title: 'Motivated Camera Movement', level: 'Intermediate', type: 'cinematography', category: 'Movement', focus: 'Motivated movement starts because the subject, emotion, reveal, or story needs it.', terms: ['Motivated movement', 'Camera movement'] },
  { title: 'Lighting for Video', level: 'Intermediate', type: 'cinematography', category: 'Lighting', focus: 'Video lighting must stay consistent through time, movement, and coverage.', terms: ['Key light', 'Fill light', 'Rim light'] },
  { title: 'Natural Light Video', level: 'Intermediate', type: 'cinematography', category: 'Lighting', focus: 'Natural light video uses window direction, time of day, shade, bounce, and background brightness.', terms: ['Natural light', 'Dynamic range'] },
  { title: 'Product Video', level: 'Intermediate', type: 'cinematography', category: 'Product', focus: 'Product video combines hero shot, details, use-case, movement, lighting, and benefit-driven editing.', terms: ['Product shot', 'Hero shot', 'B-roll'] },
  { title: 'Vlogging', level: 'Intermediate', type: 'cinematography', category: 'Vlogging', focus: 'Vlogging blends story, personality, talking head, B-roll, clean audio, and pacing.', terms: ['Talking head', 'A-roll', 'B-roll'] },
  { title: 'Travel Video', level: 'Intermediate', type: 'cinematography', category: 'Travel', focus: 'Travel video creates place, movement, detail, food, people, transition, and emotion through sequence.', terms: ['Establishing shot', 'B-roll'] },
  { title: 'Nature Video', level: 'Intermediate', type: 'cinematography', category: 'Nature', focus: 'Nature video depends on patience, stable shots, sound texture, light changes, and sequences of wide/medium/detail frames.', terms: ['Nature videography', 'B-roll'] },
  { title: 'Wildlife Video Basics', level: 'Intermediate', type: 'cinematography', category: 'Wildlife', focus: 'Wildlife video prioritizes ethical distance, patience, telephoto, fast reaction, and behavior sequences.', terms: ['Wildlife videography', 'Telephoto compression'] },
  { title: 'Short-Form Reels', level: 'Intermediate', type: 'cinematography', category: 'Short Form', focus: 'Short-form reels need a hook, fast clarity, visual variety, rhythm, and a satisfying final beat.', terms: ['Reels', 'Editing rhythm'] },
  { title: 'YouTube Video Structure', level: 'Intermediate', type: 'cinematography', category: 'YouTube', focus: 'A useful YouTube structure includes hook, promise, sections, proof, examples, and a clean ending.', terms: ['A-roll', 'B-roll', 'Voiceover'] },
  { title: 'B-Roll Planning', level: 'Intermediate', type: 'cinematography', category: 'Planning', focus: 'B-roll planning lists the visual evidence needed to support narration or story beats.', terms: ['B-roll', 'Shot list'] },
  { title: 'Voiceover Planning', level: 'Intermediate', type: 'cinematography', category: 'Audio', focus: 'Voiceover planning decides what the audience needs to understand and which images can carry the emotion.', terms: ['Voiceover', 'A-roll'] },
  { title: 'Music Selection', level: 'Intermediate', type: 'cinematography', category: 'Audio', focus: 'Music shapes energy, mood, pacing, and viewer expectation.', terms: ['Sound design', 'Editing rhythm'] },
  { title: 'Sound Effects', level: 'Intermediate', type: 'cinematography', category: 'Audio', focus: 'Sound effects make cuts feel physical, detailed, and believable when used with restraint.', terms: ['Sound design', 'Room tone'] },
  { title: 'Basic Editing Rhythm', level: 'Intermediate', type: 'cinematography', category: 'Editing', focus: 'Editing rhythm is the pattern of shot duration, movement, sound, and emotional emphasis.', terms: ['Editing rhythm', 'Jump cut'] },
  { title: 'Color Correction for Video', level: 'Intermediate', type: 'cinematography', category: 'Color', focus: 'Video color correction balances exposure, white balance, contrast, and saturation before the grade.', terms: ['Color correction', 'White balance'] },
  { title: 'Color Grading for Video', level: 'Intermediate', type: 'cinematography', category: 'Color', focus: 'Video color grading creates mood and consistency across multiple shots after correction.', terms: ['Color grading', 'LUT'] },
  { title: 'Export Settings', level: 'Intermediate', type: 'cinematography', category: 'Export', focus: 'Export settings balance resolution, codec, bitrate, frame rate, aspect ratio, and platform needs.', terms: ['Codec', 'Bitrate', 'Resolution'] },

  { title: 'Visual Storytelling', level: 'Advanced', type: 'cinematography', category: 'Storytelling', focus: 'Visual storytelling communicates with image, action, sound, rhythm, and color before relying on words.', terms: ['Visual storytelling', 'Cinematic language'] },
  { title: 'Blocking', level: 'Advanced', type: 'cinematography', category: 'Directing', focus: 'Blocking is the planned movement of subjects and camera through space.', terms: ['Scene blocking', 'Camera movement'] },
  { title: 'Shot Sequencing', level: 'Advanced', type: 'cinematography', category: 'Coverage', focus: 'Shot sequencing orders wide, medium, close, detail, and transition shots to create flow.', terms: ['Shot list', 'Coverage'] },
  { title: 'Mood and Tone', level: 'Advanced', type: 'cinematography', category: 'Storytelling', focus: 'Mood and tone come from light, color, lens, movement, sound, performance, and edit rhythm.', terms: ['Mood', 'Tone', 'Color palette'] },
  { title: 'Cinematic Lighting', level: 'Advanced', type: 'cinematography', category: 'Lighting', focus: 'Cinematic lighting is motivated, shaped, controlled, and emotionally aligned with the scene.', terms: ['Cinematic lighting', 'Key light'] },
  { title: 'Contrast Ratios', level: 'Advanced', type: 'cinematography', category: 'Lighting', focus: 'Contrast ratio describes how bright key-side and shadow-side illumination are relative to each other.', terms: ['Contrast ratio', 'Key light'] },
  { title: 'Color Palettes', level: 'Advanced', type: 'cinematography', category: 'Color', focus: 'Color palettes control wardrobe, props, light, location, and grade so the film feels designed.', terms: ['Color palette', 'Color harmony'] },
  { title: 'Production Design for Small Shoots', level: 'Advanced', type: 'cinematography', category: 'Production Design', focus: 'Production design uses props, surfaces, colors, wardrobe, and location cleanup to make phone footage look intentional.', terms: ['Production design', 'Moodboard'] },
  { title: 'Advanced Phone Stabilization', level: 'Advanced', type: 'cinematography', category: 'Camera Handling', focus: 'Advanced stabilization combines body mechanics, planned movement, lens choice, software stabilization, and short takes.', terms: ['Stabilization', 'OIS', 'EIS'] },
  { title: 'Gimbal-Style Movement Without a Gimbal', level: 'Advanced', type: 'cinematography', category: 'Movement', focus: 'Gimbal-style movement without gear uses bent knees, two hands, body leading, slow turns, and hidden cuts.', terms: ['Tracking shot', 'Stabilization'] },
  { title: 'Smartphone Cinematic Mode and Pro Video Workflows', level: 'Advanced', type: 'cinematography', category: 'Phone Workflow', focus: 'Smartphone cinematic/pro workflows require locking settings, choosing frame rate, exposing for highlights, and testing stabilization.', terms: ['Pro video', 'Focus', 'Exposure'] },
  { title: 'Slow Motion Storytelling', level: 'Advanced', type: 'cinematography', category: 'Creative Video', focus: 'Slow motion works best when motion has shape, emotion, or texture.', terms: ['120fps slow motion', '60fps motion'] },
  { title: 'Time-Lapse Storytelling', level: 'Advanced', type: 'cinematography', category: 'Creative Video', focus: 'Time-lapse shows change over time: clouds, traffic, shadows, cooking, setup, or crowds.', terms: ['Time-lapse', 'Storytelling'] },
  { title: 'Hyperlapse', level: 'Advanced', type: 'cinematography', category: 'Creative Video', focus: 'Hyperlapse adds camera movement to time-lapse, requiring clear path, anchor point, and stabilization.', terms: ['Hyperlapse', 'Stabilization'] },
  { title: 'Documentary Scenes', level: 'Advanced', type: 'cinematography', category: 'Documentary', focus: 'Documentary scenes need context, action, observation, sound, interviews, and ethical sequencing.', terms: ['Documentary storytelling', 'Coverage'] },
  { title: 'Product Commercial Scenes', level: 'Advanced', type: 'cinematography', category: 'Product', focus: 'Product commercials combine problem, product beauty, use-case, benefit, and brand feeling.', terms: ['Product shot', 'Hero shot'] },
  { title: 'Lifestyle Brand Films', level: 'Advanced', type: 'cinematography', category: 'Lifestyle', focus: 'Lifestyle films sell identity and emotion by showing how the brand fits a desirable life.', terms: ['Lifestyle videography', 'Brand film'] },
  { title: 'Vlog Episode Structure', level: 'Advanced', type: 'cinematography', category: 'Vlogging', focus: 'A strong vlog episode has a clear hook, conflict/question, progress, payoff, and personal reflection.', terms: ['Vlogging', 'A-roll'] },
  { title: 'Nature Film Sequences', level: 'Advanced', type: 'cinematography', category: 'Nature', focus: 'Nature sequences use establishing habitat, behavior, detail, atmosphere, sound, and patience.', terms: ['Nature videography', 'B-roll'] },
  { title: 'Short Film Planning', level: 'Advanced', type: 'cinematography', category: 'Short Film', focus: 'Short film planning turns idea into script, locations, blocking, shot list, props, audio, schedule, and edit plan.', terms: ['Short film', 'Storyboard'] },
  { title: 'Script Breakdown', level: 'Advanced', type: 'cinematography', category: 'Pre-Production', focus: 'Script breakdown identifies characters, props, locations, wardrobe, action, sound, and shot needs.', terms: ['Script breakdown', 'Shot list'] },
  { title: 'Storyboards', level: 'Advanced', type: 'cinematography', category: 'Pre-Production', focus: 'Storyboards sketch framing, action, camera movement, and transitions before shooting.', terms: ['Storyboard', 'Shot list'] },
  { title: 'Shot Lists for Video', level: 'Advanced', type: 'cinematography', category: 'Pre-Production', focus: 'Video shot lists organize shot size, angle, movement, audio, story purpose, and priority.', terms: ['Shot list', 'Coverage'] },
  { title: 'Editing for Emotion', level: 'Advanced', type: 'cinematography', category: 'Editing', focus: 'Editing for emotion controls when the viewer receives information and how long they sit with a feeling.', terms: ['Editing rhythm', 'J-cut', 'L-cut'] },
  { title: 'Advanced Sound Design', level: 'Advanced', type: 'cinematography', category: 'Audio', focus: 'Advanced sound design layers room tone, impacts, textures, transitions, ambience, and silence.', terms: ['Sound design', 'Room tone'] },
  { title: 'Advanced Color Grade', level: 'Advanced', type: 'cinematography', category: 'Color', focus: 'Advanced grading matches shots and designs emotion through contrast, palette, saturation, curves, HSL, and LUT control.', terms: ['Color grading', 'LUT', 'Vectorscope'] },

  { title: 'Cinematic Language', level: 'Expert', type: 'cinematography', category: 'Cinematic Language', focus: 'Cinematic language is the vocabulary of shot size, angle, movement, lens, light, color, sound, edit, and performance.', terms: ['Cinematic language', 'Shot size'] },
  { title: 'Directing Camera for Emotion', level: 'Expert', type: 'cinematography', category: 'Directing', focus: 'Directing camera for emotion means every distance, angle, and movement supports what the viewer should feel.', terms: ['Directing', 'Emotion'] },
  { title: 'Visual Motifs', level: 'Expert', type: 'cinematography', category: 'Storytelling', focus: 'Visual motifs repeat shapes, colors, movements, props, or framing to build meaning over time.', terms: ['Visual motif', 'Color palette'] },
  { title: 'Professional Pre-Production', level: 'Expert', type: 'cinematography', category: 'Pre-Production', focus: 'Professional pre-production aligns story, logistics, crew, schedule, shot list, lookbook, audio, and deliverables.', terms: ['Pre-production', 'Lookbook'] },
  { title: 'Scene-by-Scene Coverage Plans', level: 'Expert', type: 'cinematography', category: 'Coverage', focus: 'Scene-by-scene coverage decides what must be seen, felt, heard, hidden, and repeated for editing flexibility.', terms: ['Coverage', 'Shot list'] },
  { title: 'Director’s Treatment', level: 'Expert', type: 'cinematography', category: 'Professional Workflow', focus: 'A director’s treatment explains concept, tone, visual style, references, structure, audience, and execution.', terms: ['Director treatment', 'Moodboard'] },
  { title: 'Cinematography Lookbook', level: 'Expert', type: 'cinematography', category: 'Style', focus: 'A lookbook defines light, color, framing, lens language, movement, texture, references, and rules for a project.', terms: ['Lookbook', 'Color palette'] },
  { title: 'Building a Reel', level: 'Expert', type: 'cinematography', category: 'Portfolio', focus: 'A reel is a concise proof of taste, craft, consistency, and range.', terms: ['Reel', 'Portfolio'] },
  { title: 'Creating Professional Mobile Films', level: 'Expert', type: 'cinematography', category: 'Mobile Filmmaking', focus: 'Professional mobile films succeed through planning, control, sound, light, edit, grade, and strong story, not expensive cameras.', terms: ['Mobile filmmaking', 'Workflow'] },
  { title: 'Creating Ad Films', level: 'Expert', type: 'cinematography', category: 'Commercial', focus: 'Ad films show problem, promise, product, proof, emotion, and brand memory in a compact sequence.', terms: ['Commercial video', 'Brief'] },
  { title: 'Creating Documentary Shorts', level: 'Expert', type: 'cinematography', category: 'Documentary', focus: 'Documentary shorts balance truth, structure, sound, interviews, observation, context, and ethical editing.', terms: ['Documentary storytelling', 'Interview'] },
  { title: 'Complete YouTube/Video Brand Style', level: 'Expert', type: 'cinematography', category: 'YouTube', focus: 'A video brand style defines format, pacing, color, thumbnails, graphics, recurring shots, sound, and audience promise.', terms: ['Brand style', 'YouTube'] },
  { title: 'Advanced Critique Framework for Video', level: 'Expert', type: 'cinematography', category: 'Critique', focus: 'Advanced video critique reviews story clarity, coverage, continuity, sound, light, movement, edit, color, and retention.', terms: ['Critique', 'Self-review'] },
  { title: 'Video Portfolio Building', level: 'Expert', type: 'cinematography', category: 'Portfolio', focus: 'Video portfolio building curates finished work, behind-the-scenes notes, roles, results, and project learnings.', terms: ['Portfolio', 'Reel'] },
  { title: 'Working From Client Briefs for Video', level: 'Expert', type: 'cinematography', category: 'Professional Workflow', focus: 'Client briefs for video require translating business goals into story, shot list, schedule, deliverables, and approval checkpoints.', terms: ['Brief', 'Deliverables'] },
  { title: 'Repeatable Production Workflows', level: 'Expert', type: 'cinematography', category: 'Workflow', focus: 'Repeatable workflows make consistent results possible under changing locations, time, light, and pressure.', terms: ['Workflow', 'Pre-production'] }
];

export const photographyLessons: Lesson[] = photoSeeds.map((seed, index) => makeLesson(seed, index, photoSeeds));
export const cinematographyLessons: Lesson[] = cinemaSeeds.map((seed, index) => makeLesson(seed, index, cinemaSeeds));
export const coreLessons: Lesson[] = [...photographyLessons, ...cinematographyLessons];
