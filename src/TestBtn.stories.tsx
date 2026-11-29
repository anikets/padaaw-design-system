import type { Meta, StoryObj } from '@storybook/react-vite';
import TestBtn from './TestBtn';

const meta = {
  component: TestBtn,
} satisfies Meta<typeof TestBtn>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};