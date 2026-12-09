import React from 'react'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'gradient'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  icon?: React.ReactNode
  iconRight?: React.ReactNode
  loading?: boolean
  fullWidth?: boolean
}

const styles: Record<string, React.CSSProperties> = {
  base: {
    fontFamily: 'var(--cf-font-sans)',
    fontWeight: 'var(--cf-weight-semibold)' as any,
    borderRadius: 'var(--cf-radius-full)',
    border: 'none',
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 'var(--cf-space-3)',
    transition: `all var(--cf-duration-normal) var(--cf-ease-default)`,
    whiteSpace: 'nowrap' as any,
    position: 'relative' as any,
    overflow: 'hidden' as any,
    letterSpacing: '0.01em',
  },
}

const variantStyles: Record<ButtonVariant, React.CSSProperties> = {
  primary: {
    background: 'var(--cf-gradient-primary)',
    color: 'var(--cf-text-on-accent)',
    boxShadow: 'var(--cf-shadow-glow-soft)',
  },
  secondary: {
    background: 'rgba(255,255,255,0.04)',
    color: 'var(--cf-text-primary)',
  },
  ghost: {
    background: 'transparent',
    color: 'var(--cf-text-secondary)',
  },
  danger: {
    background: 'var(--cf-status-error)',
    color: 'var(--cf-text-on-accent)',
  },
  gradient: {
    background: 'var(--cf-gradient-primary)',
    color: 'var(--cf-text-on-accent)',
    boxShadow: 'var(--cf-shadow-glow-soft)',
  },
}

const sizeStyles: Record<ButtonSize, React.CSSProperties> = {
  sm: { padding: '6px 16px', fontSize: 'var(--cf-text-xs)', height: 'var(--cf-size-control-sm)' },
  md: { padding: '10px 28px', fontSize: 'var(--cf-text-md)', height: 'var(--cf-size-control-md)' },
  lg: { padding: '12px 32px', fontSize: 'var(--cf-text-base)', height: 'var(--cf-size-control-lg)' },
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  icon,
  iconRight,
  loading = false,
  fullWidth = false,
  children,
  disabled,
  style,
  ...props
}) => {
  const combinedStyle: React.CSSProperties = {
    ...styles.base,
    ...variantStyles[variant],
    ...sizeStyles[size],
    ...(fullWidth ? { width: '100%' } : {}),
    ...(disabled ? { opacity: 0.5, cursor: 'not-allowed' } : {}),
    ...style,
  }

  return (
    <button style={combinedStyle} disabled={disabled || loading} {...props}>
      {loading && <span className="cf-spinner" />}
      {!loading && icon}
      {children}
      {iconRight}
    </button>
  )
}
