import type { Meta, StoryObj } from '@storybook/react'
import { Card } from '../components/Card'
import { CardContent, Typography } from '@mui/material'

const meta = {
  title: 'Components/Card',
  component: Card,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['elevated', 'outlined', 'filled'],
    },
    padding: {
      control: { type: 'select' },
      options: ['none', 'small', 'medium', 'large'],
    },
  },
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

export const Elevated: Story = {
  args: {
    variant: 'elevated',
    padding: 'medium',
    children: (
      <CardContent>
        <Typography variant="h6" component="h2" gutterBottom>
          Elevated Card
        </Typography>
        <Typography variant="body2" color="text.secondary">
          This is an elevated card with shadow and no border.
        </Typography>
      </CardContent>
    ),
  },
}

export const Outlined: Story = {
  args: {
    variant: 'outlined',
    padding: 'medium',
    children: (
      <CardContent>
        <Typography variant="h6" component="h2" gutterBottom>
          Outlined Card
        </Typography>
        <Typography variant="body2" color="text.secondary">
          This is an outlined card with border and no shadow.
        </Typography>
      </CardContent>
    ),
  },
}

export const Filled: Story = {
  args: {
    variant: 'filled',
    padding: 'medium',
    children: (
      <CardContent>
        <Typography variant="h6" component="h2" gutterBottom>
          Filled Card
        </Typography>
        <Typography variant="body2" color="text.secondary">
          This is a filled card with background color.
        </Typography>
      </CardContent>
    ),
  },
}

export const SmallPadding: Story = {
  args: {
    variant: 'elevated',
    padding: 'small',
    children: (
      <CardContent>
        <Typography variant="h6" component="h2" gutterBottom>
          Small Padding
        </Typography>
        <Typography variant="body2" color="text.secondary">
          This card has small padding.
        </Typography>
      </CardContent>
    ),
  },
}

export const LargePadding: Story = {
  args: {
    variant: 'elevated',
    padding: 'large',
    children: (
      <CardContent>
        <Typography variant="h6" component="h2" gutterBottom>
          Large Padding
        </Typography>
        <Typography variant="body2" color="text.secondary">
          This card has large padding.
        </Typography>
      </CardContent>
    ),
  },
}

export const NoPadding: Story = {
  args: {
    variant: 'elevated',
    padding: 'none',
    children: (
      <CardContent>
        <Typography variant="h6" component="h2" gutterBottom>
          No Padding
        </Typography>
        <Typography variant="body2" color="text.secondary">
          This card has no padding.
        </Typography>
      </CardContent>
    ),
  },
}