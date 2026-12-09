import React from 'react'

export type ChipVariant = 'default' | 'accent' | 'gradient' | 'outline'

export interface ChipProps {
  variant?: ChipVariant
  selected?: boolean
  removable?: boolean
  onRemove?: () => void
  onClick?: () => void
  icon?: React.ReactNode
  children: React.ReactNode
}

const variantStyles: Record<ChipVariant, React.CSSProperties> = {
  default: {
    background: 'rgba(255,255,255,0.04)',
    color: 'var(--cf-text-secondary)',
  },
  accent: {
    background: 'var(--cf-accent-primary-muted)',
    color: 'var(--cf-accent-primary)',
  },
  gradient: {
    background: 'var(--cf-gradient-primary)',
    color: 'var(--cf-text-on-accent)',
  },
  outline: {
    background: 'transparent',
    color: 'var(--cf-text-secondary)',
    boxShadow: 'inset 0 0 0 1px var(--cf-border-default)',
  },
}

export const Chip: React.FC<ChipProps> = ({
  variant = 'default',
  selected = false,
  removable = false,
  onRemove,
  onClick,
  icon,
  children,
}) => {
  const style: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 'var(--cf-space-2)',
    padding: '5px 12px',
    borderRadius: 'var(--cf-radius-full)',
    fontSize: 'var(--cf-text-sm)',
    fontWeight: 'var(--cf-weight-medium)' as any,
    cursor: onClick ? 'pointer' : 'default',
    transition: `all var(--cf-duration-normal) var(--cf-ease-default)`,
    whiteSpace: 'nowrap' as any,
    border: 'none',
    ...variantStyles[variant],
    ...(selected ? {
      background: 'var(--cf-accent-primary)',
      color: 'var(--cf-text-on-accent)',
      boxShadow: 'var(--cf-shadow-glow-soft)',
    } : {}),
  }

  const closeStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 14,
    height: 14,
    borderRadius: 'var(--cf-radius-full)',
    background: 'rgba(255,255,255,0.2)',
    fontSize: 10,
    cursor: 'pointer',
    border: 'none',
    color: 'currentColor',
    padding: 0,
    marginLeft: 2,
  }

  return (
    <span style={style} onClick={onClick}>
      {icon}
      {children}
      {removable && (
        <button style={closeStyle} onClick={(e) => { e.stopPropagation(); onRemove?.() }}>
          &times;
        </button>
      )}
    </span>
  )
}
