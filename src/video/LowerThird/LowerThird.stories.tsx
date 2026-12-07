import type { Meta, StoryObj } from '@storybook/react-vite';
import LowerThird from './LowerThird';

/** A 1080 x 1350 frame with the story photo, scaled to fit the canvas. */
function Frame({ children, scale = 0.5 }: { children: React.ReactNode; scale?: number }) {
  return (
    <div style={{ width: 1080 * scale, height: 1350 * scale, overflow: 'hidden', position: 'relative' }}>
      <div
        style={{
          position: 'absolute',
          width: 1080,
          height: 1350,
          transform: `scale(${scale})`,
          transformOrigin: '0 0',
          backgroundImage: 'url(assets/trek-photo.svg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div style={{ position: 'absolute', left: 64, right: 64, bottom: 64 }}>{children}</div>
      </div>
    </div>
  );
}

const meta = {
  title: 'Video and social/LowerThird',
  component: LowerThird,
  args: {
    eyebrow: 'Day 3 · Campsite',
    place: 'Juda ka Talab',
    figures: ['2,750 m', '4 km from the start'],
    animate: true,
  },
  parameters: { layout: 'fullscreen' },
  decorators: [
    (Story) => (
      <Frame>
        <Story />
      </Frame>
    ),
  ],
} satisfies Meta<typeof LowerThird>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const PlaceOnly: Story = {
  args: { eyebrow: undefined, figures: [] },
};

/** For frame-by-frame renderers: no CSS animation, drive opacity and transform yourself. */
export const Static: Story = {
  args: { animate: false },
};
