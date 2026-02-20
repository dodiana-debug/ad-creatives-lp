import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import TravelConcierge from '@/components/TravelConcierge';

const meta: Meta<typeof TravelConcierge> = {
  title: 'NativeTravel/TravelConcierge',
  component: TravelConcierge,
  parameters: {
    layout: 'padded',
    backgrounds: { default: 'cream', values: [{ name: 'cream', value: '#F5F0E8' }] },
  },
};

export default meta;
type Story = StoryObj<typeof TravelConcierge>;

export const RouteStep: Story = {};
