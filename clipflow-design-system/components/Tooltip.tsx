import React, { useState, useRef } from 'react'

export interface TooltipProps {
  content: string
  position?: 'top' | 'bottom' | 'left' | 'right'
  children: React.ReactElement
}

export const Tooltip: React.FC<TooltipProps> = ({
  content,
  position = 'top',
  children,
}) => {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  const positionStyles: Record<string, React.CSSProperties> = {
    top:    { bottom: '100%', left: '50%', transform: 'translateX(-50%)', marginBottom: 6 },
    bottom: { top: '100%', left: '50%', transform: 'translateX(-50%)', marginTop: 6 },
    left:   { right: '100%', top: '50%', transform: 'translateY(-50%)', marginRight: 6 },
    right:  { left: '100%', top: '50%', transform: 'translateY(-50%)', marginLeft: 6 },
  }

  const tooltipStyle: React.CSSProperties = {
    position: 'absolute',
    ...positionStyles[position],
    padding: '4px 10px',
    borderRadius: 'var(--cf-radius-sm)',
    background: 'var(--cf-bg-elevated)',
    border: '1px solid var(--cf-border-default)',
    color: 'var(--cf-text-primary)',
    fontSize: 'var(--cf-text-xs)',
    whiteSpace: 'nowrap',
    zIndex: 'var(--cf-z-tooltip)' as any,
    pointerEvents: 'none',
    opacity: visible ? 1 : 0,
    transition: `opacity var(--cf-duration-fast) var(--cf-ease-default)`,
    boxShadow: 'var(--cf-shadow-md)',
  }

  return (
    <div
      ref={ref}
      style={{ position: 'relative', display: 'inline-flex' }}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      {children}
      <div style={tooltipStyle}>{content}</div>
    </div>
  )
}
