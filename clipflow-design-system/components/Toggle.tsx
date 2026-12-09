import React, { useState } from 'react'

export type ToggleSize = 'sm' | 'md'

export interface ToggleProps {
  checked?: boolean
  defaultChecked?: boolean
  onChange?: (checked: boolean) => void
  size?: ToggleSize
  disabled?: boolean
  label?: string
}

const sizeConfig = {
  sm: { track: { w: 28, h: 16 }, thumb: 12, offset: 2 },
  md: { track: { w: 34, h: 18 }, thumb: 14, offset: 2 },
}

export const Toggle: React.FC<ToggleProps> = ({
  checked: controlledChecked,
  defaultChecked = false,
  onChange,
  size = 'md',
  disabled = false,
  label,
}) => {
  const [internalChecked, setInternalChecked] = useState(defaultChecked)
  const isChecked = controlledChecked !== undefined ? controlledChecked : internalChecked
  const cfg = sizeConfig[size]

  const handleClick = () => {
    if (disabled) return
    const next = !isChecked
    setInternalChecked(next)
    onChange?.(next)
  }

  const trackStyle: React.CSSProperties = {
    width: cfg.track.w,
    height: cfg.track.h,
    borderRadius: cfg.track.h / 2,
    background: isChecked ? 'var(--cf-accent-primary)' : 'rgba(255,255,255,0.08)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    position: 'relative',
    transition: `all 0.25s cubic-bezier(0.34,1.56,0.64,1)`,
    flexShrink: 0,
    opacity: disabled ? 0.4 : 1,
    ...(isChecked ? { boxShadow: 'var(--cf-shadow-glow-soft)' } : {}),
  }

  const thumbStyle: React.CSSProperties = {
    width: cfg.thumb,
    height: cfg.thumb,
    borderRadius: '50%',
    background: '#FFFFFF',
    position: 'absolute',
    top: cfg.offset,
    left: isChecked ? cfg.track.w - cfg.thumb - cfg.offset : cfg.offset,
    transition: `left 0.25s cubic-bezier(0.34,1.56,0.64,1)`,
    boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
  }

  const containerStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: 'var(--cf-space-4)',
  }

  const labelStyle: React.CSSProperties = {
    fontSize: 'var(--cf-text-sm)',
    color: 'var(--cf-text-secondary)',
    cursor: disabled ? 'not-allowed' : 'pointer',
  }

  return (
    <div style={containerStyle} onClick={handleClick}>
      <div style={trackStyle}>
        <div style={thumbStyle} />
      </div>
      {label && <span style={labelStyle}>{label}</span>}
    </div>
  )
}
