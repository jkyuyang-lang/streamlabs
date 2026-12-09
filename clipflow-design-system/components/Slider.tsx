import React, { useState } from 'react'

export interface SliderProps {
  min?: number
  max?: number
  value?: number
  defaultValue?: number
  onChange?: (value: number) => void
  label?: string
  showValue?: boolean
  formatValue?: (value: number) => string
  disabled?: boolean
}

export const Slider: React.FC<SliderProps> = ({
  min = 0,
  max = 100,
  value: controlledValue,
  defaultValue = 50,
  onChange,
  label,
  showValue = true,
  formatValue = (v) => `${v}%`,
  disabled = false,
}) => {
  const [internalValue, setInternalValue] = useState(defaultValue)
  const value = controlledValue !== undefined ? controlledValue : internalValue
  const pct = ((value - min) / (max - min)) * 100

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = Number(e.target.value)
    setInternalValue(v)
    onChange?.(v)
  }

  const containerStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: 'var(--cf-space-6)',
    opacity: disabled ? 0.5 : 1,
  }

  const labelStyle: React.CSSProperties = {
    fontSize: 'var(--cf-text-xs)',
    color: 'var(--cf-text-muted)',
    minWidth: 50,
  }

  const valueStyle: React.CSSProperties = {
    fontSize: 'var(--cf-text-xs)',
    color: 'var(--cf-text-secondary)',
    minWidth: 32,
    textAlign: 'right',
    fontVariantNumeric: 'tabular-nums',
  }

  const trackStyle: React.CSSProperties = {
    flex: 1,
    position: 'relative',
    height: 3,
    borderRadius: 2,
    background: 'rgba(255,255,255,0.08)',
    cursor: disabled ? 'not-allowed' : 'pointer',
  }

  const fillStyle: React.CSSProperties = {
    position: 'absolute',
    top: 0,
    left: 0,
    height: '100%',
    width: `${pct}%`,
    borderRadius: 2,
    background: 'var(--cf-accent-primary)',
    pointerEvents: 'none',
  }

  const inputStyle: React.CSSProperties = {
    position: 'absolute',
    top: -6,
    left: 0,
    width: '100%',
    height: 16,
    appearance: 'none',
    WebkitAppearance: 'none',
    background: 'transparent',
    cursor: disabled ? 'not-allowed' : 'pointer',
    margin: 0,
  }

  return (
    <div style={containerStyle}>
      {label && <span style={labelStyle}>{label}</span>}
      <div style={trackStyle}>
        <div style={fillStyle} />
        <input
          type="range"
          min={min}
          max={max}
          value={value}
          onChange={handleChange}
          disabled={disabled}
          style={inputStyle}
        />
      </div>
      {showValue && <span style={valueStyle}>{formatValue(value)}</span>}
    </div>
  )
}
