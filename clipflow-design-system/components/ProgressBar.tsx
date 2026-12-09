import React from 'react'

export type ProgressVariant = 'default' | 'gradient' | 'success' | 'accent'

export interface ProgressBarProps {
  value: number
  max?: number
  variant?: ProgressVariant
  size?: 'sm' | 'md' | 'lg'
  label?: string
  showValue?: boolean
  animated?: boolean
}

const heightMap = { sm: 4, md: 6, lg: 8 }

const fillColorMap: Record<ProgressVariant, string> = {
  default: 'var(--cf-accent-primary)',
  gradient: 'var(--cf-gradient-primary)',
  success: 'var(--cf-status-success)',
  accent: 'var(--cf-accent-primary)',
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  max = 100,
  variant = 'default',
  size = 'md',
  label,
  showValue = false,
  animated = true,
}) => {
  const pct = Math.min(100, Math.max(0, (value / max) * 100))

  const containerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--cf-space-2)',
    width: '100%',
  }

  const headerStyle: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  }

  const labelStyle: React.CSSProperties = {
    fontSize: 'var(--cf-text-sm)',
    color: 'var(--cf-text-secondary)',
  }

  const valueStyle: React.CSSProperties = {
    fontSize: 'var(--cf-text-sm)',
    color: 'var(--cf-text-primary)',
    fontVariantNumeric: 'tabular-nums',
  }

  const trackStyle: React.CSSProperties = {
    width: '100%',
    height: heightMap[size],
    borderRadius: 3,
    background: 'rgba(255,255,255,0.04)',
    overflow: 'hidden',
  }

  const fillStyle: React.CSSProperties = {
    height: '100%',
    width: `${pct}%`,
    borderRadius: 3,
    background: variant === 'gradient' ? undefined : fillColorMap[variant],
    backgroundImage: variant === 'gradient' ? 'var(--cf-gradient-primary)' : undefined,
    transition: animated ? `width var(--cf-duration-slow) var(--cf-ease-out)` : 'none',
  }

  return (
    <div style={containerStyle}>
      {(label || showValue) && (
        <div style={headerStyle}>
          {label && <span style={labelStyle}>{label}</span>}
          {showValue && <span style={valueStyle}>{Math.round(pct)}%</span>}
        </div>
      )}
      <div style={trackStyle}>
        <div style={fillStyle} />
      </div>
    </div>
  )
}
