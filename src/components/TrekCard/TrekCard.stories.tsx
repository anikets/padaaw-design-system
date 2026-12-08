import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import TrekCard from './TrekCard';

const meta = {
  title: 'Components/TrekCard',
  component: TrekCard,
  args: {
    title: 'Kedarkantha',
    region: 'Uttarakhand, Garhwal',
    difficulty: 'easy-moderate',
    imageSrc: 'assets/trek-photo.svg',
    imageAlt: '',
    stats: [
      { label: 'Days', value: 6 },
      { label: 'Distance', value: 20, unit: 'km' },
      { label: 'Max altitude', value: 3810, unit: 'm' },
    ],
  },
  argTypes: {
    difficulty: {
      control: 'inline-radio',
      options: ['easy', 'easy-moderate', 'moderate', 'moderate-difficult', 'difficult'],
    },
    headingLevel: { control: 'inline-radio', options: [2, 3, 4] },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 360 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof TrekCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** The whole card is one link; the accessible name is the title. */
export const AsLink: Story = {
  args: { href: '#kedarkantha' },
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link', { name: 'Kedarkantha' });
    await expect(link).toHaveAttribute('href', '#kedarkantha');
    await expect(canvas.getByRole('heading', { level: 3, name: 'Kedarkantha' })).toBeVisible();
    await expect(canvas.getByText('Easy-moderate')).toBeVisible();
  },
};

export const Difficult: Story = {
  args: {
    title: 'Rupin Pass',
    region: 'Himachal Pradesh, Kinnaur',
    difficulty: 'difficult',
    stats: [
      { label: 'Days', value: 8 },
      { label: 'Distance', value: 52, unit: 'km' },
      { label: 'Max altitude', value: 4650, unit: 'm' },
    ],
  },
};

export const NoPhoto: Story = {
  args: { imageSrc: undefined },
};
