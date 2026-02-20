import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import BoardingPassComparison from '@/components/BoardingPassComparison';

const meta: Meta<typeof BoardingPassComparison> = {
  title: 'NativeTravel/BoardingPassComparison',
  component: BoardingPassComparison,
  parameters: {
    layout: 'padded',
    backgrounds: { default: 'cream', values: [{ name: 'cream', value: '#F5F0E8' }] },
  },
};

export default meta;
type Story = StoryObj<typeof BoardingPassComparison>;

export const Default: Story = {};
