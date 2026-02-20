import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import HeroCTA from '@/components/HeroCTA';

const meta: Meta<typeof HeroCTA> = {
  title: 'NativeTravel/HeroCTA',
  component: HeroCTA,
  parameters: {
    layout: 'padded',
    backgrounds: { default: 'cream', values: [{ name: 'cream', value: '#F5F0E8' }] },
  },
  args: {
    onActivate: () => console.log('CTA clicked'),
  },
};

export default meta;
type Story = StoryObj<typeof HeroCTA>;

export const Default: Story = {};
