import React from 'react'
import { 
  TextField, 
  TextFieldProps, 
  InputAdornment, 
  IconButton,
  styled 
} from '@mui/material'
import { Visibility, VisibilityOff } from '@mui/icons-material'

export interface InputProps extends Omit<TextFieldProps, 'variant'> {
  variant?: 'filled' | 'outlined' | 'standard'
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  showPasswordToggle?: boolean
}

const StyledTextField = styled(TextField)<InputProps>(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: 8,
    '& fieldset': {
      borderColor: theme.palette.divider,
    },
    '&:hover fieldset': {
      borderColor: theme.palette.primary.main,
    },
    '&.Mui-focused fieldset': {
      borderColor: theme.palette.primary.main,
      borderWidth: 2,
    },
  },
  '& .MuiFilledInput-root': {
    borderRadius: 8,
    backgroundColor: theme.palette.background.default,
    '&:hover': {
      backgroundColor: theme.palette.action.hover,
    },
    '&.Mui-focused': {
      backgroundColor: theme.palette.background.default,
    },
  },
}))

export const Input: React.FC<InputProps> = ({ 
  variant = 'outlined',
  leftIcon,
  rightIcon,
  showPasswordToggle = false,
  type: initialType = 'text',
  ...props 
}) => {
  const [showPassword, setShowPassword] = React.useState(false)
  const [type, setType] = React.useState(initialType)

  React.useEffect(() => {
    if (showPasswordToggle) {
      setType(showPassword ? 'text' : 'password')
    }
  }, [showPassword, showPasswordToggle])

  const handleTogglePassword = () => {
    setShowPassword(!showPassword)
  }

  const startAdornment = leftIcon ? (
    <InputAdornment position="start">
      {leftIcon}
    </InputAdornment>
  ) : undefined

  const endAdornment = (rightIcon || showPasswordToggle) ? (
    <InputAdornment position="end">
      {showPasswordToggle && (
        <IconButton
          aria-label="toggle password visibility"
          onClick={handleTogglePassword}
          edge="end"
          size="small"
        >
          {showPassword ? <VisibilityOff /> : <Visibility />}
        </IconButton>
      )}
      {rightIcon}
    </InputAdornment>
  ) : undefined

  return (
    <StyledTextField
      variant={variant}
      type={type}
      InputProps={{
        startAdornment,
        endAdornment,
        ...props.InputProps,
      }}
      {...props}
    />
  )
}