import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import Button from './Button';

const meta = {
  title: 'Components/Button',
  component: Button,
  args: {
    text: 'Make my trek film',
    onClick: fn(),
  },
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: ['primary', 'secondary', 'summit', 'ghost'],
    },
    size: {
      control: 'inline-radio',
      options: ['s', 'm', 'l'],
    },
    icon: { control: false },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: { variant: 'primary' },
};

export const Secondary: Story = {
  args: { variant: 'secondary' },
};

export const Summit: Story = {
  args: { variant: 'summit' },
};

export const Ghost: Story = {
  args: { variant: 'ghost' },
};

export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
      <Button {...args} size="s" text="Small" />
      <Button {...args} size="m" text="Medium" />
      <Button {...args} size="l" text="Large" />
    </div>
  ),
};

export const AsLink: Story = {
  args: {
    text: 'See the route',
    href: '#',
    variant: 'secondary',
  },
};

export const Disabled: Story = {
  args: { disabled: true },
};

export const DisabledLink: Story = {
  args: {
    text: 'See the route',
    href: '#',
    variant: 'secondary',
    disabled: true,
  },
};

export const WithIcon: Story = {
  args: {
    variant: 'summit',
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
        <path d="M1 14 L6 5 L9 9 L11 3 L15 14 Z" />
      </svg>
    ),
  },
};
