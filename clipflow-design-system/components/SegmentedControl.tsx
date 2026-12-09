import React, { useState } from 'react'

export interface SegmentedControlProps {
  options: { value: string; label: string; icon?: React.ReactNode }[]
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
  size?: 'sm' | 'md'
  fullWidth?: boolean
}

export const SegmentedControl: React.FC<SegmentedControlProps> = ({
  options,
  value: controlledValue,
  defaultValue,
  onChange,
  size = 'md',
  fullWidth = false,
}) => {
  const [internalValue, setInternalValue] = useState(defaultValue || options[0]?.value)
  const value = controlledValue !== undefined ? controlledValue : internalValue

  const handleSelect = (v: string) => {
    setInternalValue(v)
    onChange?.(v)
  }

  const containerStyle: React.CSSProperties = {
    display: 'inline-flex',
    background: 'rgba(255,255,255,0.03)',
    borderRadius: 'var(--cf-radius-full)',
    padding: 2,
    gap: 1,
    ...(fullWidth ? { width: '100%' } : {}),
  }

  const isSmall = size === 'sm'

  return (
    <div style={containerStyle}>
      {options.map((opt) => {
        const isActive = value === opt.value
        const btnStyle: React.CSSProperties = {
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 'var(--cf-space-2)',
          padding: isSmall ? '4px 12px' : '4px 14px',
          fontSize: isSmall ? 'var(--cf-text-xs)' : 'var(--cf-text-sm)',
          fontWeight: 'var(--cf-weight-medium)' as any,
          borderRadius: 'var(--cf-radius-full)',
          border: 'none',
          cursor: 'pointer',
          transition: `all var(--cf-duration-normal) var(--cf-ease-default)`,
          background: isActive ? 'var(--cf-accent-primary)' : 'transparent',
          color: isActive ? 'var(--cf-text-on-accent)' : 'var(--cf-text-muted)',
          ...(isActive ? { boxShadow: 'var(--cf-shadow-glow-soft)' } : {}),
          flex: fullWidth ? 1 : undefined,
        }
        return (
          <button key={opt.value} style={btnStyle} onClick={() => handleSelect(opt.value)}>
            {opt.icon}
            {opt.label}
          </button>
        )
      })}
    </div>
  )
}
