import type { ContentType, GlossaryTerm } from './schema';

const slug = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

interface TermSeed {
  term: string;
  type: ContentType;
  simple?: string;
  technical?: string;
  why?: string;
  phone?: string;
  mistake?: string;
  practice?: string;
  related?: string[];
  video?: string;
}

const conceptDetails: Record<string, Partial<TermSeed>> = {
  ISO: {
    simple: 'ISO brightens the image by increasing sensor gain, but higher values usually add noise and reduce clean detail.',
    technical: 'ISO is amplification applied to the sensor signal. On phones, high ISO interacts with noise reduction and sharpening, sometimes creating smeared texture.',
    phone: 'In OnePlus Pro mode, keep ISO low when possible. Add light or stabilize before raising ISO for a night scene.',
    mistake: 'Raising ISO instead of moving to better light or stabilizing the phone.'
  },
  'Shutter speed': {
    simple: 'Shutter speed controls how long the camera records light and motion.',
    technical: 'Fast shutter freezes motion; slow shutter records movement as blur and needs steadier support.',
    phone: 'Use faster shutter for pets/people, slower shutter for light trails or smooth water with the phone braced.',
    mistake: 'Using slow shutter handheld for moving subjects and blaming the lens for blur.'
  },
  Aperture: {
    simple: 'Aperture is the lens opening, but most phone cameras have fixed apertures.',
    technical: 'Phone brightness and depth are mainly controlled by sensor size, lens choice, subject distance, computational portrait mode, ISO, and shutter speed.',
    phone: 'Use telephoto and distance for natural background compression; use portrait mode carefully for simulated blur.',
    mistake: 'Expecting DSLR-style aperture control from a phone.'
  },
  Exposure: {
    simple: 'Exposure is how bright or dark the image is.',
    technical: 'Exposure is governed by light, shutter time, aperture, ISO/gain, metering, and computational HDR choices.',
    phone: 'Tap and drag brightness/exposure or use Pro mode to protect sky, skin, or product highlights.',
    mistake: 'Letting windows or white objects blow out when the subject could be exposed more carefully.'
  },
  'White balance': {
    simple: 'White balance fixes or chooses the warmth/coolness and tint of color.',
    technical: 'It maps the scene illuminant so neutral objects appear neutral, usually through temperature and tint controls.',
    phone: 'Use a white wall, grey shirt, paper, or known neutral object as a reference while editing.',
    mistake: 'Making skin orange while trying to warm the whole image.'
  },
  'Depth of field': {
    simple: 'Depth of field is how much of the scene appears sharp from near to far.',
    technical: 'It depends on aperture, sensor size, focal length, focus distance, and output size; phones naturally have deep DOF unless using telephoto/close focus/software blur.',
    phone: 'Move close to a subject and keep background farther away for more separation; use telephoto for portraits.',
    mistake: 'Using portrait mode when edges/hair are too complex and the blur looks fake.'
  },
  HDR: {
    simple: 'HDR helps hold detail in very bright and very dark areas.',
    technical: 'High Dynamic Range processing captures or maps multiple tonal ranges into one image/video representation.',
    phone: 'Use HDR for skies, windows, and backlight, but watch for unnatural halos or flat faces.',
    mistake: 'Assuming HDR always looks natural.'
  },
  RAW: {
    simple: 'RAW keeps more editing data before the phone finalizes the look.',
    technical: 'RAW files preserve sensor data and metadata with less baked-in contrast, sharpening, and compression than JPEG/HEIF.',
    phone: 'Shoot RAW for difficult light, products, night, and portfolio images when you plan to edit carefully.',
    mistake: 'Shooting RAW but editing it like a finished JPEG without correction.'
  },
  'Digital zoom': {
    simple: 'Digital zoom crops and enlarges the image, usually reducing quality.',
    technical: 'It uses interpolation/cropping rather than a separate optical perspective, which can amplify noise and sharpening artifacts.',
    phone: 'Try the telephoto lens or move closer before pinching in.',
    mistake: 'Using 10x digital zoom for a portfolio image when a telephoto or closer position would be cleaner.'
  },
  'Telephoto compression': {
    simple: 'Telephoto compression makes distant background elements appear larger and closer behind the subject.',
    technical: 'Compression is a perspective effect caused by shooting from farther away with a longer focal length, not the lens alone.',
    phone: 'Use the OnePlus telephoto for portraits, mountains, street layers, and product details.',
    mistake: 'Standing too close with ultra-wide for portraits and distorting faces.'
  },
  'Frame rate': {
    simple: 'Frame rate is how many frames are recorded each second.',
    technical: 'FPS affects motion cadence, slow-motion options, shutter speed choice, storage, and light requirements.',
    phone: 'Use 24fps for cinematic motion, 30fps for general video, 60fps for smooth action or slow-down, 120fps for short slow motion.',
    mistake: 'Shooting everything at 60fps without thinking about final mood.'
  },
  Resolution: {
    simple: 'Resolution is the size of the video or image in pixels.',
    technical: 'Higher resolution can preserve detail and allow cropping but increases file size and processing needs.',
    phone: 'Use 4K when detail/reframing matters; 1080p when you need quick edits and smaller files.',
    mistake: 'Choosing 4K for every casual clip and running out of storage or edit speed.'
  },
  Bitrate: {
    simple: 'Bitrate is how much data is used per second of video.',
    technical: 'Higher bitrate can reduce compression artifacts but creates larger files.',
    phone: 'Use high-quality export for portfolio or YouTube; lower bitrate for quick drafts.',
    mistake: 'Exporting a heavily graded video at a low bitrate and seeing banding/blocking.'
  },
  Codec: {
    simple: 'A codec compresses and decompresses video.',
    technical: 'Common codecs balance quality, compatibility, file size, and editing performance.',
    phone: 'Choose platform-friendly exports when sharing; keep master files higher quality when possible.',
    mistake: 'Using a format the target platform or device struggles to play.'
  },
  '180-degree shutter rule': {
    simple: 'A guideline for natural motion blur: set shutter around double the frame rate.',
    technical: 'It approximates a 180-degree shutter angle, e.g., 1/48 for 24fps and 1/60 for 30fps.',
    phone: 'If Pro Video allows it, use the rule; in bright daylight without ND, faster shutter may be unavoidable.',
    mistake: 'Thinking the rule is mandatory even when the phone app does not offer manual shutter.'
  },
  Stabilization: {
    simple: 'Stabilization reduces unwanted shake.',
    technical: 'Phones can use optical stabilization, electronic stabilization, cropping, and gyro processing.',
    phone: 'Use two hands, tuck elbows, move slowly, and plan the end frame instead of relying only on software.',
    mistake: 'Walking fast and expecting stabilization to look like a gimbal.'
  },
  'Color correction': {
    simple: 'Color correction fixes technical problems so the image looks natural and balanced.',
    technical: 'It adjusts exposure, white balance, contrast, highlights, shadows, saturation, and sometimes shot matching.',
    phone: 'Correct OnePlus clips before applying LUTs, especially if auto HDR changed the look.',
    mistake: 'Applying a creative LUT to an uncorrected yellow or underexposed clip.'
  },
  'Color grading': {
    simple: 'Color grading creates mood and style after correction.',
    technical: 'It uses curves, wheels, HSL, LUTs, masks, contrast, saturation, and palette design to guide emotion and consistency.',
    phone: 'Use restraint because mobile files may already be sharpened and saturated.',
    mistake: 'Confusing stronger color with better color.'
  },
  LUT: {
    simple: 'A LUT is a color transformation that can convert footage or add a look.',
    technical: 'A lookup table maps input color values to output values. It can be technical or creative.',
    phone: 'Use LUTs after correction, lower intensity, and refine skin/product/greens manually.',
    mistake: 'Using a LUT as a magic filter at 100% every time.'
  },
  Histogram: {
    simple: 'A histogram shows how tones are distributed from dark to bright.',
    technical: 'It helps identify clipping, underexposure, high contrast, and tonal balance.',
    phone: 'Use it in editing apps to see whether sky or shadows are clipped.',
    mistake: 'Trying to make every histogram look identical instead of matching the scene.'
  },
  Waveform: {
    simple: 'A waveform shows brightness levels across the frame.',
    technical: 'It maps luminance by image position, useful for exposure and shot matching.',
    phone: 'Use waveform in video editors like DaVinci Resolve or mobile apps that show scopes.',
    mistake: 'Ignoring a clipped face or sky because the phone screen looked okay outdoors.'
  },
  Vectorscope: {
    simple: 'A vectorscope shows color hue and saturation.',
    technical: 'It helps check color balance, saturation limits, and skin tone direction.',
    phone: 'Use it when available to see whether skin is drifting green/magenta or too saturated.',
    mistake: 'Only judging color by a bright phone screen in changing room light.'
  },
  'RGB parade': {
    simple: 'RGB parade shows red, green, and blue channel levels separately.',
    technical: 'It helps diagnose color casts and channel clipping.',
    phone: 'Use it for matching clips with different auto white balance shifts.',
    mistake: 'Trying to correct a color cast with saturation instead of balancing channels.'
  }
};

const photoTerms = [
  'ISO', 'Shutter speed', 'Aperture', 'Exposure', 'Exposure compensation', 'White balance', 'Focus', 'Depth of field', 'Bokeh', 'Dynamic range', 'HDR', 'RAW', 'JPEG', 'HEIF', 'Focal length', 'Digital zoom', 'Optical zoom', 'Telephoto compression', 'Noise', 'Grain', 'Sharpness', 'Contrast', 'Saturation', 'Highlights', 'Shadows', 'Midtones', 'Histogram', 'Metering', 'Composition', 'Rule of thirds', 'Leading lines', 'Symmetry', 'Framing', 'Negative space', 'Foreground', 'Background', 'Golden hour', 'Blue hour', 'Backlight', 'Fill light', 'Key light', 'Rim light', 'Silhouette', 'Long exposure', 'Panning', 'Motion blur', 'Soft light', 'Hard light', 'Patterns', 'Cropping', 'Aspect ratio', 'Photo essay', 'Portfolio', 'Visual hierarchy', 'Gestalt principles', 'Layering', 'Juxtaposition', 'Moodboard', 'Lighting diagram'
];

const cinemaTerms = [
  'Frame rate', 'Resolution', 'Bitrate', 'Codec', 'Aspect ratio', '24fps look', '30fps video', '60fps motion', '120fps slow motion', '180-degree shutter rule', 'Stabilization', 'OIS', 'EIS', 'Rolling shutter', 'A-roll', 'B-roll', 'Establishing shot', 'Coverage', 'Continuity', '180-degree rule', '30-degree rule', 'Match cut', 'Jump cut', 'J-cut', 'L-cut', 'Shot reverse shot', 'Rack focus', 'Motivated movement', 'Scene blocking', 'Storyboard', 'Shot list', 'Color correction', 'Color grading', 'LUT', 'Sound design', 'Voiceover', 'Room tone', 'Eyeline match', 'Screen direction', 'Whip pan', 'Tracking shot', 'Handheld shot', 'Static shot', 'Time-lapse', 'Hyperlapse', 'Storyboard', 'Lookbook', 'Director treatment'
];

const colorTerms = [
  'Temperature', 'Tint', 'Vibrance', 'Flat footage', 'Log footage', 'Natural color profile', 'Color wheels', 'Lift', 'Gamma', 'Gain', 'Offset', 'Log wheels', 'Global color wheel', 'Curves', 'HSL', 'Skin tone line', 'Primary colors', 'Secondary colors', 'Complementary colors', 'Analogous colors', 'Triadic colors', 'Warm colors', 'Cool colors', 'Color contrast', 'Saturation contrast', 'Luminance contrast', 'Color harmony', 'Color palette', 'Technical LUT', 'Creative LUT', 'Camera conversion LUT', 'Style LUT', 'Preset', 'Bleach bypass', 'Vintage film look', 'Teal and orange', 'Shot matching', 'Visual style'
];

function makeTerm(seed: TermSeed): GlossaryTerm {
  const details = conceptDetails[seed.term] ?? {};
  const type = seed.type;
  const related = seed.related ?? details.related ?? (type === 'cinematography' ? ['Shot list', 'Continuity'] : type === 'color' ? ['Color correction', 'Color grading'] : ['Exposure', 'Composition']);
  return {
    id: `term-${slug(seed.term)}`,
    term: seed.term,
    type,
    simpleExplanation: seed.simple ?? details.simple ?? `${seed.term} is a core ${type === 'cinematography' ? 'cinematography' : type === 'color' ? 'color and visual style' : 'photography'} concept that helps you make intentional creative choices instead of guessing.`,
    technicalExplanation: seed.technical ?? details.technical ?? `Technically, ${seed.term.toLowerCase()} affects how light, color, motion, shape, sound, sequence, or perception is captured and interpreted by the camera, editor, and viewer.`,
    whyItMatters: seed.why ?? details.why ?? `It matters because it gives you a repeatable way to diagnose problems, make stronger images, and explain your choices during self-review.`,
    phoneSpecificExample: seed.phone ?? details.phone ?? `With your OnePlus 15, practice ${seed.term.toLowerCase()} using the main lens first, then compare ultra-wide and telephoto when perspective or movement matters.`,
    commonMistake: seed.mistake ?? details.mistake ?? `A common mistake is learning the definition but not testing it in a real phone shot with before/after comparison.`,
    practiceExercise: seed.practice ?? `Shoot or edit one simple scene twice: one version ignoring ${seed.term.toLowerCase()} and one version using it intentionally. Save notes on the difference.`,
    relatedConcepts: related,
    suggestedVideoTopic: seed.video ?? `${seed.term} explained for mobile photography and filmmaking`,
    miniQuiz: {
      id: `quiz-${slug(seed.term)}`,
      question: `Why should you learn ${seed.term.toLowerCase()} in a phone-first academy?`,
      choices: [
        'Because it replaces practice',
        'Because it helps you make intentional choices with the camera and edit tools you actually use',
        'Because it always requires DSLR gear',
        'Because it means every shot should look the same'
      ],
      answerIndex: 1,
      explanation: `${seed.term} becomes useful when you apply it to real OnePlus photos/videos and review the result.`
    }
  };
}

const unique = <T,>(items: T[]) => Array.from(new Set(items));

export const glossaryTerms: GlossaryTerm[] = [
  ...unique(photoTerms).map((term) => makeTerm({ term, type: 'photography' })),
  ...unique(cinemaTerms).filter((term) => !photoTerms.includes(term)).map((term) => makeTerm({ term, type: 'cinematography' })),
  ...unique(colorTerms).filter((term) => !photoTerms.includes(term) && !cinemaTerms.includes(term)).map((term) => makeTerm({ term, type: 'color' }))
].sort((a, b) => a.term.localeCompare(b.term));
