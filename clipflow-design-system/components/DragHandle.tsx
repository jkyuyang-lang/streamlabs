import React from 'react'

export interface DragHandleProps {
  onDragStart?: (e: React.MouseEvent) => void
  direction?: 'horizontal' | 'vertical'
  style?: React.CSSProperties
}

export const DragHandle: React.FC<DragHandleProps> = ({
  onDragStart,
  direction = 'horizontal',
  style,
}) => {
  const isHorizontal = direction === 'horizontal'

  const containerStyle: React.CSSProperties = {
    ...(isHorizontal
      ? { height: 24, width: '100%' }
      : { width: 24, height: '100%' }
    ),
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'grab',
    flexShrink: 0,
    ...style,
  }

  const dotsContainerStyle: React.CSSProperties = {
    display: 'flex',
    gap: 3,
    flexDirection: isHorizontal ? 'row' : 'column',
  }

  const dotStyle: React.CSSProperties = {
    width: 3,
    height: 3,
    borderRadius: '50%',
    background: 'rgba(255,255,255,0.15)',
  }

  return (
    <div
      style={containerStyle}
      onMouseDown={(e) => {
        e.currentTarget.style.cursor = 'grabbing'
        onDragStart?.(e)
      }}
      onMouseUp={(e) => {
        e.currentTarget.style.cursor = 'grab'
      }}
    >
      <div style={dotsContainerStyle}>
        <span style={dotStyle} />
        <span style={dotStyle} />
        <span style={dotStyle} />
      </div>
    </div>
  )
}
