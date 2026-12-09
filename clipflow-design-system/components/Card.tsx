import React from 'react'

export type CardVariant = 'default' | 'elevated' | 'outlined' | 'gradient' | 'glass'

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant
  padding?: 'none' | 'sm' | 'md' | 'lg'
  interactive?: boolean
  glow?: boolean
}

const paddingMap = {
  none: '0',
  sm: 'var(--cf-space-6)',
  md: 'var(--cf-space-8)',
  lg: 'var(--cf-space-12)',
}

const variantStyles: Record<CardVariant, React.CSSProperties> = {
  default: {
    background: 'rgba(255,255,255,0.02)',
  },
  elevated: {
    background: 'var(--cf-bg-elevated)',
    boxShadow: 'var(--cf-shadow-md)',
  },
  outlined: {
    background: 'transparent',
    boxShadow: 'inset 0 0 0 1px var(--cf-border-default)',
  },
  gradient: {
    background: 'var(--cf-gradient-surface)',
  },
  glass: {
    background: 'rgba(23, 23, 29, 0.60)',
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
  },
}

export const Card: React.FC<CardProps> = ({
  variant = 'default',
  padding = 'md',
  interactive = false,
  glow = false,
  children,
  style,
  ...props
}) => {
  const combinedStyle: React.CSSProperties = {
    borderRadius: 'var(--cf-radius-lg)',
    padding: paddingMap[padding],
    transition: `all var(--cf-duration-normal) var(--cf-ease-default)`,
    ...variantStyles[variant],
    ...(interactive ? { cursor: 'pointer' } : {}),
    ...(glow ? { boxShadow: 'var(--cf-shadow-glow-soft)' } : {}),
    ...style,
  }

  return (
    <div style={combinedStyle} {...props}>
      {children}
    </div>
  )
}
