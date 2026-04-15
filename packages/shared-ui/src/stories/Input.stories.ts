import type { Meta, StoryObj } from '@storybook/react'
import { Input } from '../components/Input'
import { Search, Email } from '@mui/icons-material'

const meta = {
  title: 'Components/Input',
  component: Input,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['filled', 'outlined', 'standard'],
    },
    size: {
      control: { type: 'select' },
      options: ['small', 'medium'],
    },
    disabled: {
      control: { type: 'boolean' },
    },
    error: {
      control: { type: 'boolean' },
    },
    required: {
      control: { type: 'boolean' },
    },
    fullWidth: {
      control: { type: 'boolean' },
    },
    showPasswordToggle: {
      control: { type: 'boolean' },
    },
  },
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    label: 'Default Input',
    placeholder: 'Enter text...',
  },
}

export const Filled: Story = {
  args: {
    variant: 'filled',
    label: 'Filled Input',
    placeholder: 'Enter text...',
  },
}

export const Standard: Story = {
  args: {
    variant: 'standard',
    label: 'Standard Input',
    placeholder: 'Enter text...',
  },
}

export const WithLeftIcon: Story = {
  args: {
    label: 'Search',
    placeholder: 'Search...',
    leftIcon: <Search />,
  },
}

export const WithRightIcon: Story = {
  args: {
    label: 'Email',
    placeholder: 'Enter email...',
    type: 'email',
    rightIcon: <Email />,
  },
}

export const Password: Story = {
  args: {
    label: 'Password',
    type: 'password',
    showPasswordToggle: true,
    placeholder: 'Enter password...',
  },
}

export const Required: Story = {
  args: {
    label: 'Required Field',
    required: true,
    placeholder: 'This field is required...',
  },
}

export const Error: Story = {
  args: {
    label: 'Error Input',
    error: true,
    helperText: 'This field has an error',
    placeholder: 'Enter text...',
  },
}

export const Disabled: Story = {
  args: {
    label: 'Disabled Input',
    disabled: true,
    value: 'Disabled value',
  },
}

export const FullWidth: Story = {
  args: {
    label: 'Full Width Input',
    fullWidth: true,
    placeholder: 'This input takes full width...',
  },
  parameters: {
    layout: 'padded',
  },
}

export const Multiline: Story = {
  args: {
    label: 'Multiline Input',
    multiline: true,
    rows: 4,
    placeholder: 'Enter multiple lines of text...',
  },
}