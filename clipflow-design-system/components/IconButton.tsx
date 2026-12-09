import React from 'react'

export type IconButtonVariant = 'default' | 'ghost' | 'accent' | 'glass'
export type IconButtonSize = 'sm' | 'md' | 'lg'

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: IconButtonVariant
  size?: IconButtonSize
  active?: boolean
  badge?: number
  children: React.ReactNode
}

const sizeStyles: Record<IconButtonSize, React.CSSProperties> = {
  sm: { width: 'var(--cf-size-control-sm)', height: 'var(--cf-size-control-sm)' },
  md: { width: 'var(--cf-size-control-md)', height: 'var(--cf-size-control-md)' },
  lg: { width: 'var(--cf-size-control-lg)', height: 'var(--cf-size-control-lg)' },
}

const variantStyles: Record<IconButtonVariant, React.CSSProperties> = {
  default: {
    background: 'rgba(255,255,255,0.04)',
    color: 'var(--cf-text-secondary)',
  },
  ghost: {
    background: 'transparent',
    color: 'var(--cf-text-secondary)',
  },
  accent: {
    background: 'var(--cf-accent-primary-muted)',
    color: 'var(--cf-accent-primary)',
  },
  glass: {
    background: 'rgba(255, 255, 255, 0.06)',
    backdropFilter: 'blur(8px)',
    color: 'var(--cf-text-primary)',
  },
}

export const IconButton: React.FC<IconButtonProps> = ({
  variant = 'ghost',
  size = 'md',
  active = false,
  badge,
  children,
  style,
  ...props
}) => {
  const combinedStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 'var(--cf-radius-md)',
    border: 'none',
    cursor: 'pointer',
    transition: `all var(--cf-duration-normal) var(--cf-ease-default)`,
    position: 'relative',
    flexShrink: 0,
    ...variantStyles[variant],
    ...sizeStyles[size],
    ...(active ? {
      color: 'var(--cf-accent-primary)',
      background: 'var(--cf-accent-primary-muted)',
    } : {}),
    ...style,
  }

  const badgeStyle: React.CSSProperties = {
    position: 'absolute',
    top: -2,
    right: -2,
    minWidth: 16,
    height: 16,
    borderRadius: 'var(--cf-radius-full)',
    background: 'var(--cf-accent-primary)',
    color: 'var(--cf-text-on-accent)',
    fontSize: 'var(--cf-text-2xs)',
    fontWeight: 'var(--cf-weight-bold)' as any,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '0 4px',
  }

  return (
    <button style={combinedStyle} {...props}>
      {children}
      {badge !== undefined && badge > 0 && (
        <span style={badgeStyle}>{badge > 99 ? '99+' : badge}</span>
      )}
    </button>
  )
}
