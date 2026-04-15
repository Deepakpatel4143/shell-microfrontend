import React from 'react'
import { Card as MuiCard, CardProps as MuiCardProps, styled } from '@mui/material'

export interface CardProps extends MuiCardProps {
  variant?: 'elevated' | 'outlined' | 'filled'
  padding?: 'none' | 'small' | 'medium' | 'large'
}

const StyledCard = styled(MuiCard)<CardProps>(({ theme, variant, padding }) => ({
  borderRadius: 12,
  
  ...(variant === 'elevated' && {
    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
    border: 'none',
  }),
  
  ...(variant === 'outlined' && {
    boxShadow: 'none',
    border: `1px solid ${theme.palette.divider}`,
  }),
  
  ...(variant === 'filled' && {
    boxShadow: 'none',
    backgroundColor: theme.palette.background.default,
    border: 'none',
  }),
  
  '& .MuiCardContent-root': {
    ...(padding === 'none' && {
      padding: 0,
      '&:last-child': {
        paddingBottom: 0,
      },
    }),
    ...(padding === 'small' && {
      padding: theme.spacing(2),
      '&:last-child': {
        paddingBottom: theme.spacing(2),
      },
    }),
    ...(padding === 'medium' && {
      padding: theme.spacing(3),
      '&:last-child': {
        paddingBottom: theme.spacing(3),
      },
    }),
    ...(padding === 'large' && {
      padding: theme.spacing(4),
      '&:last-child': {
        paddingBottom: theme.spacing(4),
      },
    }),
  },
}))

export const Card: React.FC<CardProps> = ({ 
  variant = 'elevated',
  padding = 'medium',
  children,
  ...props 
}) => {
  return (
    <StyledCard variant={variant} padding={padding} {...props}>
      {children}
    </StyledCard>
  )
}