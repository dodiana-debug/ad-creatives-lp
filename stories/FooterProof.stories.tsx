import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import FooterProof from '@/components/FooterProof';

const meta: Meta<typeof FooterProof> = {
  title: 'NativeTravel/FooterProof',
  component: FooterProof,
  parameters: {
    layout: 'padded',
    backgrounds: { default: 'cream', values: [{ name: 'cream', value: '#F5F0E8' }] },
  },
};

export default meta;
type Story = StoryObj<typeof FooterProof>;

export const Default: Story = {};
