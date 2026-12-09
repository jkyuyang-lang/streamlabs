import React from 'react'

export type BadgeVariant = 'default' | 'accent' | 'success' | 'warning' | 'error' | 'info' | 'gradient'
export type BadgeSize = 'sm' | 'md'

export interface BadgeProps {
  variant?: BadgeVariant
  size?: BadgeSize
  dot?: boolean
  children?: React.ReactNode
}

const variantStyles: Record<BadgeVariant, React.CSSProperties> = {
  default: {
    background: 'rgba(255,255,255,0.04)',
    color: 'var(--cf-text-secondary)',
  },
  accent: {
    background: 'var(--cf-accent-primary-muted)',
    color: 'var(--cf-accent-primary)',
  },
  success: {
    background: 'var(--cf-status-success-muted)',
    color: 'var(--cf-status-success)',
  },
  warning: {
    background: 'var(--cf-status-warning-muted)',
    color: 'var(--cf-status-warning)',
  },
  error: {
    background: 'var(--cf-status-error-muted)',
    color: 'var(--cf-status-error)',
  },
  info: {
    background: 'var(--cf-status-info-muted)',
    color: 'var(--cf-status-info)',
  },
  gradient: {
    background: 'var(--cf-gradient-primary)',
    color: 'var(--cf-text-on-accent)',
  },
}

const sizeStyles: Record<BadgeSize, React.CSSProperties> = {
  sm: { padding: '2px 8px', fontSize: 'var(--cf-text-2xs)' },
  md: { padding: '3px 10px', fontSize: 'var(--cf-text-xs)' },
}

export const Badge: React.FC<BadgeProps> = ({
  variant = 'default',
  size = 'sm',
  dot = false,
  children,
}) => {
  const style: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 'var(--cf-space-2)',
    borderRadius: 'var(--cf-radius-full)',
    fontWeight: 'var(--cf-weight-semibold)' as any,
    letterSpacing: 'var(--cf-tracking-wide)',
    lineHeight: 1,
    whiteSpace: 'nowrap' as any,
    ...variantStyles[variant],
    ...sizeStyles[size],
  }

  const dotStyle: React.CSSProperties = {
    width: 6,
    height: 6,
    borderRadius: 'var(--cf-radius-full)',
    background: 'currentColor',
    flexShrink: 0,
  }

  return (
    <span style={style}>
      {dot && <span style={dotStyle} />}
      {children}
    </span>
  )
}
