"use client";
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import NativeTravelPage from '@/app/native-travel/page';

const meta: Meta<typeof NativeTravelPage> = {
  title: 'NativeTravel/FullPage',
  component: NativeTravelPage,
  parameters: {
    layout: 'fullscreen',
    backgrounds: { default: 'cream', values: [{ name: 'cream', value: '#F5F0E8' }] },
  },
};

export default meta;
type Story = StoryObj<typeof NativeTravelPage>;

export const Default: Story = {};
