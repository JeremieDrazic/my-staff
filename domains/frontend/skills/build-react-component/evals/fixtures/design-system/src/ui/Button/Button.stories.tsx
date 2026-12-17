import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from './Button'

const meta = { component: Button, args: { children: 'Save' } } satisfies Meta<typeof Button>
export default meta
type Story = StoryObj<typeof meta>

export const Solid: Story = {}
export const Ghost: Story = { args: { variant: 'ghost' } }
export const Danger: Story = { args: { tone: 'danger' } }
export const Disabled: Story = { args: { disabled: true } }
export const LongLabel: Story = { args: { children: 'Save and publish to every channel' } }
