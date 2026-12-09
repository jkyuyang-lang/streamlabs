import React from 'react'

export type InputVariant = 'default' | 'filled' | 'ghost'
export type InputSize = 'sm' | 'md' | 'lg'

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  variant?: InputVariant
  inputSize?: InputSize
  label?: string
  hint?: string
  error?: string
  icon?: React.ReactNode
  iconRight?: React.ReactNode
}

const sizeStyles: Record<InputSize, React.CSSProperties> = {
  sm: { height: 'var(--cf-size-control-sm)', fontSize: 'var(--cf-text-sm)', padding: '0 var(--cf-space-5)' },
  md: { height: 'var(--cf-size-control-md)', fontSize: 'var(--cf-text-md)', padding: '0 var(--cf-space-8)' },
  lg: { height: 'var(--cf-size-control-lg)', fontSize: 'var(--cf-text-base)', padding: '0 var(--cf-space-8)' },
}

export const Input: React.FC<InputProps> = ({
  variant = 'default',
  inputSize = 'md',
  label,
  hint,
  error,
  icon,
  iconRight,
  style,
  ...props
}) => {
  const wrapperStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--cf-space-3)',
  }

  const labelStyle: React.CSSProperties = {
    fontSize: 'var(--cf-text-2xs)',
    color: 'var(--cf-text-muted)',
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    fontWeight: 'var(--cf-weight-medium)' as any,
  }

  const inputContainerStyle: React.CSSProperties = {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  }

  const inputStyle: React.CSSProperties = {
    width: '100%',
    fontFamily: 'var(--cf-font-sans)',
    color: 'var(--cf-text-primary)',
    background: variant === 'ghost' ? 'transparent' : 'rgba(255,255,255,0.03)',
    border: `1px solid ${error ? 'var(--cf-status-error)' : 'rgba(255,255,255,0.04)'}`,
    borderRadius: 'var(--cf-radius-sm)',
    outline: 'none',
    transition: `all var(--cf-duration-normal) var(--cf-ease-default)`,
    ...sizeStyles[inputSize],
    ...(icon ? { paddingLeft: 'var(--cf-space-16)' } : {}),
    ...(iconRight ? { paddingRight: 'var(--cf-space-16)' } : {}),
    ...style,
  }

  const hintStyle: React.CSSProperties = {
    fontSize: 'var(--cf-text-xs)',
    color: error ? 'var(--cf-status-error)' : 'var(--cf-text-muted)',
  }

  const iconStyle: React.CSSProperties = {
    position: 'absolute',
    left: 'var(--cf-space-5)',
    color: 'var(--cf-text-muted)',
    display: 'flex',
    pointerEvents: 'none',
  }

  const iconRightStyle: React.CSSProperties = {
    position: 'absolute',
    right: 'var(--cf-space-5)',
    color: 'var(--cf-text-muted)',
    display: 'flex',
  }

  return (
    <div style={wrapperStyle}>
      {label && <label style={labelStyle}>{label}</label>}
      <div style={inputContainerStyle}>
        {icon && <span style={iconStyle}>{icon}</span>}
        <input style={inputStyle} {...props} />
        {iconRight && <span style={iconRightStyle}>{iconRight}</span>}
      </div>
      {(hint || error) && <span style={hintStyle}>{error || hint}</span>}
    </div>
  )
}
