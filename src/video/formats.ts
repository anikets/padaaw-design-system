// Social and video canvases with their safe zones (house rules, docs/BRAND.md).
// Keep text and logos inside the safe zone: platforms cover the rest with
// captions, buttons and progress bars.

export type FormatId = 'reel' | 'feed-portrait' | 'square' | 'youtube' | 'og';

/** Insets from each edge, in px. */
export type SafeZone = { top: number; right: number; bottom: number; left: number };

export type Format = {
  id: FormatId;
  name: string;
  /** Where it is used. */
  usage: string;
  width: number;
  height: number;
  safeZone: SafeZone;
};

const all = (inset: number): SafeZone => ({ top: inset, right: inset, bottom: inset, left: inset });

export const formats: Record<FormatId, Format> = {
  reel: {
    id: 'reel',
    name: 'Reel / Short / Story',
    usage: 'Instagram Reels and Stories, YouTube Shorts. 9:16.',
    width: 1080,
    height: 1920,
    safeZone: { top: 220, right: 160, bottom: 420, left: 64 },
  },
  'feed-portrait': {
    id: 'feed-portrait',
    name: 'Feed portrait',
    usage: 'Instagram feed posts. 4:5.',
    width: 1080,
    height: 1350,
    safeZone: all(64),
  },
  square: {
    id: 'square',
    name: 'Square',
    usage: 'Feed posts and carousels. 1:1.',
    width: 1080,
    height: 1080,
    safeZone: all(64),
  },
  youtube: {
    id: 'youtube',
    name: 'YouTube',
    usage: 'YouTube videos and thumbnails. 16:9.',
    width: 1920,
    height: 1080,
    safeZone: all(96),
  },
  og: {
    id: 'og',
    name: 'Link preview (OG)',
    usage: 'Open Graph and link previews.',
    width: 1200,
    height: 630,
    safeZone: all(48),
  },
};

export const formatList: Format[] = Object.values(formats);

/** The safe area as a rectangle: where text and logos may go. */
export function safeArea(format: Format) {
  const { top, right, bottom, left } = format.safeZone;
  return { x: left, y: top, width: format.width - left - right, height: format.height - top - bottom };
}

/**
 * Type sizes in tokens.json are set for a 1080 px canvas. This is the factor
 * to apply on other canvases, based on the short side (the OG card is 630 high).
 */
export function typeScale(format: Format): number {
  return Math.min(format.width, format.height) / 1080;
}
