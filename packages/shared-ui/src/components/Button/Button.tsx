import React from 'react'
import { Button as MuiButton, ButtonProps as MuiButtonProps, styled } from '@mui/material'
import { LoadingButton } from '@mui/lab'

export interface ButtonProps extends Omit<MuiButtonProps, 'variant'> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'text'
  loading?: boolean
  loadingText?: string
  fullWidth?: boolean
}

const StyledButton = styled(MuiButton)<ButtonProps>(({ theme, variant }) => ({
  borderRadius: 8,
  textTransform: 'none',
  fontWeight: 500,
  padding: '8px 16px',
  minHeight: 40,
  
  ...(variant === 'primary' && {
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.primary.contrastText,
    '&:hover': {
      backgroundColor: theme.palette.primary.dark,
    },
  }),
  
  ...(variant === 'secondary' && {
    backgroundColor: theme.palette.secondary.main,
    color: theme.palette.secondary.contrastText,
    '&:hover': {
      backgroundColor: theme.palette.secondary.dark,
    },
  }),
  
  ...(variant === 'outline' && {
    backgroundColor: 'transparent',
    color: theme.palette.primary.main,
    border: `1px solid ${theme.palette.primary.main}`,
    '&:hover': {
      backgroundColor: theme.palette.primary.main,
      color: theme.palette.primary.contrastText,
    },
  }),
  
  ...(variant === 'ghost' && {
    backgroundColor: 'transparent',
    color: theme.palette.text.primary,
    '&:hover': {
      backgroundColor: theme.palette.action.hover,
    },
  }),
  
  ...(variant === 'text' && {
    backgroundColor: 'transparent',
    color: theme.palette.primary.main,
    '&:hover': {
      backgroundColor: theme.palette.action.hover,
    },
  }),
}))

export const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary',
  loading = false,
  loadingText,
  children,
  disabled,
  ...props 
}) => {
  if (loading) {
    return (
      <LoadingButton
        loading={loading}
        loadingIndicator={loadingText || 'Loading...'}
        disabled={disabled || loading}
        {...props}
      >
        {children}
      </LoadingButton>
    )
  }

  const muiVariant = variant === 'primary' || variant === 'secondary' 
    ? 'contained' 
    : variant === 'outline' 
    ? 'outlined' 
    : 'text'

  return (
    <StyledButton
      variant={muiVariant}
      disabled={disabled}
      {...props}
    >
      {children}
    </StyledButton>
  )
}