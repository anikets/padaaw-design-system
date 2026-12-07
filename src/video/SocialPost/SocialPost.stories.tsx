import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, waitFor } from 'storybook/test';
import SocialPost from './SocialPost';

/** A neutral stand-in for a co-brand partner's logo. */
const partnerLogo = (
  <svg viewBox="0 0 240 72" height="100%" role="img" aria-label="Partner">
    <rect x="2" y="2" width="236" height="68" fill="none" stroke="currentColor" strokeWidth="4" />
    <text x="120" y="46" textAnchor="middle" fill="currentColor" fontFamily="sans-serif" fontSize="28" fontWeight="700">
      PARTNER
    </text>
  </svg>
);

const meta = {
  title: 'Video and social/SocialPost',
  component: SocialPost,
  args: {
    format: 'reel',
    imageSrc: 'assets/trek-photo.svg',
    eyebrow: 'Day 4 · Summit',
    title: 'Kedarkantha',
    subtitle: '4 days. 20 km. One summit.',
    stats: [
      { label: 'Days', value: 4 },
      { label: 'Distance', value: 20, unit: 'km' },
      { label: 'Summit', value: 3810, unit: 'm' },
    ],
    scale: 0.35,
    showSafeZone: false,
  },
  argTypes: {
    format: { control: 'inline-radio', options: ['reel', 'feed-portrait', 'square', 'youtube', 'og'] },
    scale: { control: { type: 'range', min: 0.1, max: 1, step: 0.05 } },
    partnerLogo: { control: false },
  },
  parameters: { layout: 'centered' },
} satisfies Meta<typeof SocialPost>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The one-word title is wider than the 9:16 panel at 180 px, so it shrinks to fit. */
export const Reel: Story = {
  play: async ({ canvas }) => {
    const title = canvas.getByRole('heading', { name: 'Kedarkantha' });
    await document.fonts.ready;
    await waitFor(() => expect(title.scrollWidth).toBeLessThanOrEqual(title.clientWidth));
  },
};

export const FeedPortrait: Story = {
  args: { format: 'feed-portrait', scale: 0.45 },
};

export const Square: Story = {
  args: { format: 'square', scale: 0.5 },
};

export const YouTube: Story = {
  args: { format: 'youtube', scale: 0.35 },
};

export const LinkPreview: Story = {
  args: { format: 'og', scale: 0.6, eyebrow: undefined, stats: [] },
};

/** The dashed line is the safe zone; the shaded area may be covered by the platform. */
export const SafeZone: Story = {
  args: { showSafeZone: true },
};

export const CoBranded: Story = {
  args: { format: 'square', scale: 0.5, partnerLogo },
};
