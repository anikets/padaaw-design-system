import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fireEvent, fn } from 'storybook/test';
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
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: 'Make my trek film' });
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

/** Keyboard: Tab reaches the button, Enter and Space both press it. */
export const Keyboard: Story = {
  args: { variant: 'primary' },
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole('button');
    await userEvent.tab();
    await expect(button).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard(' ');
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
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
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: 'See the route' })).toHaveAttribute('href', '#');
  },
};

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole('button');
    await expect(button).toBeDisabled();
    // userEvent refuses to click a disabled element, so fire the event directly
    await fireEvent.click(button);
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

export const DisabledLink: Story = {
  args: {
    text: 'See the route',
    href: '#',
    variant: 'secondary',
    disabled: true,
  },
  play: async ({ args, canvas, userEvent }) => {
    const link = canvas.getByRole('link', { name: 'See the route' });
    await expect(link).toHaveAttribute('aria-disabled', 'true');
    await expect(link).not.toHaveAttribute('href');
    await userEvent.click(link);
    await expect(args.onClick).not.toHaveBeenCalled();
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
