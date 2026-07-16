import type { CategoryStudy } from './schema';

const slot = (name: string, type: 'photography' | 'videography') => [
  { id: `${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-intro`, title: `${name} learning video`, searchPhrase: `${name} ${type === 'photography' ? 'phone photography' : 'mobile filmmaking'} tutorial`, notes: 'Manual YouTube ID can be attached here. Use official embeds only.' }
];

const photoLensHints: Record<string, string> = {
  Product: 'Telephoto or main lens. Telephoto reduces distortion; main lens helps in low light and close focus.',
  Wildlife: 'Telephoto whenever possible. Use main only for habitat/wide context and never disturb animals.',
  Nature: 'Main lens for quality, ultra-wide for scale, telephoto for details and compression.',
  Landscape: 'Ultra-wide for foreground scale, main for natural view, telephoto for compressed distant layers.',
  Lifestyle: 'Main lens for natural perspective; telephoto for flattering portraits and details.',
  Portrait: 'Telephoto for flattering compression; main for environmental portraits; avoid ultra-wide close to faces.',
  Street: 'Main for quick scenes, telephoto for discreet details, ultra-wide for layered spaces.',
  Food: 'Telephoto/main for less distortion; avoid ultra-wide close-ups unless intentionally playful.',
  Architecture: 'Ultra-wide for interiors and scale, main for controlled lines, telephoto for details.',
  Interior: 'Ultra-wide carefully for tight rooms; keep verticals straight. Main for vignettes and details.',
  Travel: 'All three lenses: ultra-wide for place, main for story, telephoto for details.',
  Event: 'Main for reliability, telephoto for moments, ultra-wide for crowd/venue context.',
  Documentary: 'Main for honest context, telephoto for details, ultra-wide for environment.',
  Macro: 'Main/telephoto close focus; avoid digital zoom unless necessary.',
  Night: 'Main lens first for best low-light quality; telephoto only with enough light.',
  'Black and White': 'Any lens; choose based on shape, light, contrast, and texture.',
  Abstract: 'Any lens. Ultra-wide for distortion, telephoto for compressed patterns.',
  Editorial: 'Main/telephoto with strong direction, styling, and color plan.',
  Commercial: 'Telephoto/main with controlled light and accurate color.',
  'Social Media': 'Lens depends on platform. Use vertical framing for reels/stories and thumbnails with clear subject.',
  'Mobile-Only': 'Use all phone lenses intentionally; avoid DSLR-first assumptions.'
};

const photoCategoryNames = [
  'Product', 'Wildlife', 'Nature', 'Landscape', 'Lifestyle', 'Portrait', 'Street', 'Food', 'Architecture', 'Interior', 'Travel', 'Event', 'Documentary', 'Macro', 'Night', 'Black and White', 'Abstract', 'Editorial', 'Commercial', 'Social Media', 'Mobile-Only'
];

function makePhotoCategory(name: string): CategoryStudy {
  const id = `photo-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
  return {
    id,
    name: `${name} Photography`,
    type: 'photography',
    whatItMeans: `${name} photography is the practice of using light, composition, timing, lens choice, and editing to make still images that communicate the subject clearly and intentionally.`,
    whenUsed: `Use it for practice projects, personal portfolio work, social posts, documentary notes, client-style briefs, or daily visual training when the subject is ${name.toLowerCase()} related.`,
    gearNeeded: ['OnePlus 15', 'Clean lens cloth', 'Window light or available light', 'White paper/foam board as bounce', 'Household props', 'Optional tripod or stable surface'],
    bestPhoneLensOrMode: photoLensHints[name] ?? 'Start with main lens for quality, then test ultra-wide and telephoto for perspective.',
    compositionRules: ['Choose one clear subject.', 'Clean frame edges.', 'Use foreground/midground/background when depth helps.', 'Check background distractions.', 'Use rule of thirds, symmetry, leading lines, or negative space intentionally.'],
    lightingRules: ['Look for direction of light before shooting.', 'Use soft window light for gentle scenes.', 'Use side/back light for shape and drama.', 'Avoid mixed color temperatures unless intentional.', 'Protect highlights on skin, sky, glass, and white objects.'],
    commonMistakes: ['Using digital zoom before trying the telephoto lens.', 'Ignoring background clutter.', 'Over-editing saturation and clarity.', 'Shooting only one angle.', 'Not writing what worked and what failed.'],
    beginnerPractice: `Shoot 10 ${name.toLowerCase()} photos using only the main lens. Keep the background clean and choose the best 3.`,
    intermediatePractice: `Shoot a 5-photo ${name.toLowerCase()} story: wide, medium, close, detail, and closing frame. Edit them with one consistent correction style.`,
    advancedPractice: `Create a client-style ${name.toLowerCase()} brief with mood, props, light direction, shot list, and final exports.`,
    expertChallenge: `Build a portfolio-ready ${name.toLowerCase()} series with consistent color, visual hierarchy, and written self-critique.`,
    editingWorkflow: ['Select strongest frames.', 'Crop and straighten.', 'Correct exposure and white balance.', 'Balance highlights and shadows.', 'Clean color and saturation.', 'Apply a subtle grade only after correction.', 'Export for platform and archive originals.'],
    exampleShotList: ['Wide context shot', 'Medium subject shot', 'Close-up/detail shot', 'Texture or environment shot', 'Creative angle', 'Final hero frame'],
    youtubeSlots: slot(name, 'photography'),
    selfAssessmentChecklist: ['Subject is clear.', 'Lens choice supports the subject.', 'Light direction is intentional.', 'Composition has no major distractions.', 'Edit looks corrected before stylized.', 'I can explain what to improve next.']
  };
}

const videoSettings: Record<string, { fps: string; res: string; audio: string; mode: string }> = {
  Vlogging: { fps: '30fps for natural talking; 24fps for cinematic vlog segments; 60fps for action inserts.', res: '4K if storage allows, 1080p for fast editing.', audio: 'Keep phone close or use a small external mic when available; record room tone.', mode: 'Front or rear camera depending on quality vs convenience; lock exposure on face.' },
  'Product Videography': { fps: '24fps for cinematic product ad; 60fps/120fps for movement or slow-motion details.', res: '4K for detail and reframing.', audio: 'Record clean foley: clicks, pours, fabric, package sounds.', mode: 'Main or telephoto; lock focus/exposure; use stable surface.' },
  'Nature Videography': { fps: '24/30fps for natural scenes, 60fps for wind/water/animals.', res: '4K for landscape detail when storage allows.', audio: 'Capture ambient sound without touching the phone.', mode: 'Main, ultra-wide for scale, telephoto for details.' },
  'Wildlife Videography': { fps: '60fps for unpredictable movement; 24/30fps for calm behavior.', res: '4K if zoom/crop is needed.', audio: 'Record ambient sound from a respectful distance.', mode: 'Telephoto, stable support, never disturb wildlife.' },
  'Reels/Shorts': { fps: '30fps for social clarity; 60fps for motion and speed ramps.', res: '1080x1920 or 4K vertical if available.', audio: 'Pick music before edit; add subtle sound effects.', mode: 'Vertical framing; keep subject centered enough for captions.' }
};

const videoCategoryNames = [
  'Vlogging', 'Product Videography', 'Nature Videography', 'Wildlife Videography', 'Lifestyle Videography', 'Travel Videography', 'Documentary Videography', 'Street Videography', 'Food Videography', 'Event Videography', 'YouTube Talking-Head Video', 'Reels/Shorts', 'Cinematic B-Roll', 'Commercial-Style Videos', 'Interview Videos', 'Tutorial Videos', 'Short Film Scenes', 'Mobile Filmmaking'
];

function makeVideoCategory(name: string): CategoryStudy {
  const id = `video-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
  const settings = videoSettings[name] ?? { fps: '24fps for cinematic mood, 30fps for clarity, 60fps for smooth movement or slow-down.', res: '4K for quality/reframing, 1080p for speed and storage.', audio: 'Get the phone close, reduce echo/wind, record room tone, and avoid handling noise.', mode: 'Use main lens for quality, ultra-wide for space, telephoto for details/compression.' };
  return {
    id,
    name,
    type: 'videography',
    whatItMeans: `${name} uses moving images, sound, shot design, sequence, movement, and editing rhythm to communicate a clear idea or feeling.`,
    whenUsed: `Use it for mobile films, social content, YouTube, documentation, brand stories, travel memories, portfolio projects, and practice assignments.`,
    bestPhoneSettings: ['Clean lens before recording', settings.mode, 'Lock focus/exposure when the phone hunts', 'Avoid digital zoom when quality matters', 'Use airplane mode for important takes'],
    recommendedFrameRate: settings.fps,
    recommendedResolution: settings.res,
    stabilizationTips: ['Use two hands and tuck elbows.', 'Plan a start and end frame.', 'Walk heel-to-toe or use slow bent-knee movement.', 'Use a wall/table/railing as support when possible.', 'Do shorter takes when handheld.'],
    audioTips: [settings.audio, 'Monitor noisy rooms, wind, fans, traffic, and hand rubs.', 'Capture 10 seconds of room tone or ambient sound.'],
    lightingRules: ['Expose for faces or important highlights.', 'Use window light or shade when harsh sun is distracting.', 'Avoid mixed color temperatures unless story needs it.', 'Place subject away from background for depth.'],
    shotTypesRequired: ['Establishing shot', 'Medium shot', 'Close-up', 'Detail/insert shot', 'Cutaway', 'Ending shot'],
    movementTypesRequired: ['Static shot', 'Slow push-in/pull-out', 'Pan/tilt when revealing information', 'Tracking/follow when movement is motivated'],
    commonMistakes: ['Recording without a shot list.', 'Moving the camera constantly.', 'Ignoring audio.', 'Using 60fps for everything without considering motion feel.', 'Applying heavy color filters before correction.'],
    beginnerPractice: `Shoot a 15-second ${name.toLowerCase()} sequence with 3 shots: wide, medium, close-up.`,
    intermediatePractice: `Shoot a 30-second ${name.toLowerCase()} sequence with A-roll or main action plus B-roll and natural sound.`,
    advancedPractice: `Create a 60-second ${name.toLowerCase()} piece with shot list, sound plan, color correction, and export notes.`,
    expertChallenge: `Create a polished ${name.toLowerCase()} portfolio project with a lookbook, storyboard, shot list, edited sequence, grade, sound design, and self-critique.`,
    editingWorkflow: ['Select best takes.', 'Build story order.', 'Trim for rhythm.', 'Add A-roll/B-roll/voiceover/music as needed.', 'Add J-cuts/L-cuts where useful.', 'Correct color before grading.', 'Export for platform.'],
    colorGradingWorkflow: ['Correct exposure and WB per shot.', 'Match clips.', 'Choose mood.', 'Use LUT only if useful and reduce intensity.', 'Protect skin/product/sky/greens.', 'Check final on phone screen.'],
    soundDesignWorkflow: ['Clean dialogue first.', 'Balance music under voice.', 'Add subtle foley or ambience.', 'Use room tone under cuts.', 'Avoid loud effects that distract.'],
    exampleShotList: ['Opening establishing shot', 'Main action or A-roll', 'Medium detail', 'Close-up insert', 'Reaction or result', 'Closing hero shot'],
    exampleStoryboard: ['Frame 1: Place/context', 'Frame 2: Subject enters or action begins', 'Frame 3: Detail supports the story', 'Frame 4: Movement/reveal', 'Frame 5: Result or emotional ending'],
    youtubeSlots: slot(name, 'videography'),
    selfAssessmentChecklist: ['Story is understandable without explanation.', 'Shot sizes vary.', 'Movement is motivated.', 'Audio is clean enough.', 'Color is corrected before style.', 'Export matches platform.']
  };
}

export const photographyCategories = photoCategoryNames.map(makePhotoCategory);
export const videographyCategories = videoCategoryNames.map(makeVideoCategory);
export const allCategories = [...photographyCategories, ...videographyCategories];
