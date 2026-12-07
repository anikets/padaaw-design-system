import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import Stat from './Stat';

const meta = {
  title: 'Components/Stat',
  component: Stat,
  args: { label: 'Altitude', value: 3810, unit: 'm', size: 'web' },
  argTypes: {
    size: { control: 'inline-radio', options: ['compact', 'web', 'video'] },
  },
} satisfies Meta<typeof Stat>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Web: Story = {};

export const Compact: Story = {
  args: { label: 'Distance', value: 20, unit: 'km', size: 'compact' },
};

export const Video: Story = {
  args: { size: 'video' },
  parameters: { layout: 'fullscreen' },
  render: (args) => (
    <div style={{ background: 'var(--brand-ink)', color: 'var(--overlay-ink)', padding: 'var(--space-8)' }}>
      <Stat {...args} />
    </div>
  ),
};

/** Numbers use Indian digit grouping: 1,23,456. */
export const IndianGrouping: Story = {
  args: { label: 'Steps', value: 123456, unit: undefined },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('1,23,456')).toBeVisible();
  },
};

export const TextValue: Story = {
  args: { label: 'Duration', value: '4', unit: 'days' },
};

export const Row: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--space-6)' }}>
      <Stat label="Days" value={4} size="compact" />
      <Stat label="Distance" value={20} unit="km" size="compact" />
      <Stat label="Max altitude" value={3810} unit="m" size="compact" />
    </div>
  ),
};
