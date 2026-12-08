import type { Meta, StoryObj } from '@storybook/react-vite';
import Tag from './Tag';

const meta = {
  title: 'Components/Tag',
  component: Tag,
  args: { text: 'Day 2', tone: 'neutral' },
  argTypes: {
    tone: { control: 'inline-radio', options: ['neutral', 'summit', 'success', 'danger', 'overlay'] },
    icon: { control: false },
  },
} satisfies Meta<typeof Tag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Neutral: Story = {};

export const Summit: Story = {
  args: { text: 'Summit day', tone: 'summit' },
};

export const Success: Story = {
  args: { text: 'Easy', tone: 'success' },
};

export const Danger: Story = {
  args: { text: 'Difficult', tone: 'danger' },
};

export const Overlay: Story = {
  args: { text: '3,810 m', tone: 'overlay' },
  render: (args) => (
    <div style={{ background: 'linear-gradient(160deg, var(--glacier), var(--summit))', padding: 'var(--space-6)' }}>
      <Tag {...args} />
    </div>
  ),
};

export const AllTones: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
      <Tag text="Day 2" tone="neutral" />
      <Tag text="Summit day" tone="summit" />
      <Tag text="Easy" tone="success" />
      <Tag text="Difficult" tone="danger" />
    </div>
  ),
};
