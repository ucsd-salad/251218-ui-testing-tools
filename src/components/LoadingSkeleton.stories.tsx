import type { Meta, StoryObj } from '@storybook/react-vite'
import { LoadingSkeleton } from './LoadingSkeleton'

const meta: Meta<typeof LoadingSkeleton> = {
  title: 'Components/LoadingSkeleton',
  component: LoadingSkeleton,
  parameters: {
    layout: 'fullscreen',
  },
}

export default meta
type Story = StoryObj<typeof LoadingSkeleton>

export const Default: Story = {}
