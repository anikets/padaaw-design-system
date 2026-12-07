import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import Logo from './Logo';

const meta = {
  title: 'Brand/Logo',
  component: Logo,
  args: { variant: 'mark', tone: 'ink', accent: true, size: 96, title: 'Padaaw' },
  argTypes: {
    variant: { control: 'inline-radio', options: ['mark', 'lockup', 'app-icon'] },
    tone: { control: 'inline-radio', options: ['ink', 'inverse', 'overlay', 'brand'] },
    size: { control: { type: 'range', min: 12, max: 240, step: 4 } },
  },
} satisfies Meta<typeof Logo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Mark: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('img', { name: 'Padaaw' })).toBeVisible();
  },
};

export const Lockup: Story = {
  args: { variant: 'lockup', size: 64 },
};

export const AppIcon: Story = {
  args: { variant: 'app-icon', size: 128 },
};

const panel = (background: string) => ({ background, padding: 'var(--space-5)', display: 'flex' });

export const Tones: Story = {
  args: { variant: 'lockup', size: 48 },
  render: (args) => (
    <div style={{ display: 'grid', gap: 'var(--space-3)' }}>
      <div style={panel('var(--bg)')}>
        <Logo {...args} tone="ink" />
      </div>
      <div style={panel('var(--ink)')}>
        <Logo {...args} tone="inverse" />
      </div>
      <div style={panel('linear-gradient(160deg, var(--glacier), var(--brand-ink))')}>
        <Logo {...args} tone="overlay" />
      </div>
      <div style={panel('var(--summit)')}>
        <Logo {...args} tone="brand" accent={false} />
      </div>
    </div>
  ),
};

/** Below 24 px the mark and app icon switch to the simplified favicon drawing. */
export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', alignItems: 'end', gap: 'var(--space-4)' }}>
      {[16, 20, 24, 32, 48, 96].map((size) => (
        <Logo key={size} {...args} size={size} />
      ))}
      {[16, 32, 64].map((size) => (
        <Logo key={`icon-${size}`} {...args} variant="app-icon" size={size} />
      ))}
    </div>
  ),
};

/** Decorative: hidden from screen readers because a visible name sits next to it. */
export const Decorative: Story = {
  args: { size: 32, title: '' },
  play: async ({ canvasElement, canvas }) => {
    await expect(canvas.queryByRole('img')).toBeNull();
    await expect(canvasElement.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  },
  render: (args) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
      <Logo {...args} />
      <span className="pd-text-h3">Padaaw</span>
    </div>
  ),
};
