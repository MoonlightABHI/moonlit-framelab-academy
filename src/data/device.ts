import type { DeviceProfile } from './schema';

export const deviceProfile: DeviceProfile = {
  phone: 'OnePlus 15',
  rearCameras: ['Main camera', 'Ultra-wide camera', 'Telephoto camera'],
  workflows: [
    'Phone-first photography and mobile videography workflows',
    'Main lens for highest quality and natural perspective',
    'Ultra-wide for architecture, interiors, landscapes, dramatic foregrounds, and tight spaces',
    'Telephoto for portraits, product details, compression, cleaner backgrounds, and discreet street details',
    'Manual/Pro mode when you need exposure, shutter, ISO, focus, or white balance control',
    'Local-first learning: progress, notes, portfolio projects, and manual YouTube IDs stay in the browser'
  ],
  defaultVideoGuidance: [
    'Use 4K when detail and reframing matter; use 1080p when storage, speed, or social turnaround matter.',
    'Use 24fps for cinematic motion, 30fps for general video and vlogs, 60fps for smooth movement or slow-down, and 120fps for short slow-motion moments.',
    'For natural motion blur, start near double the frame rate: 1/48 for 24fps, 1/60 for 30fps, 1/120 for 60fps, and 1/240 for 120fps when Pro Video controls allow it.',
    'Lock focus and exposure whenever the phone keeps hunting or brightening the frame unexpectedly.',
    'Keep lenses clean; mobile footage is easily harmed by fingerprints, digital zoom, mixed light, and over-sharpening.'
  ]
};

export const coreReminder = 'A good grade starts with a clean image. A LUT can help, but the artist controls the look.';
