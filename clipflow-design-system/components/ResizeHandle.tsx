import React, { useCallback, useRef } from 'react'

export type ResizeDirection = 'horizontal' | 'vertical'

export interface ResizeHandleProps {
  direction: ResizeDirection
  onResize?: (delta: number) => void
  onResizeStart?: () => void
  onResizeEnd?: () => void
  style?: React.CSSProperties
}

export const ResizeHandle: React.FC<ResizeHandleProps> = ({
  direction,
  onResize,
  onResizeStart,
  onResizeEnd,
  style,
}) => {
  const isHorizontal = direction === 'horizontal'
  const startPos = useRef(0)

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault()
    startPos.current = isHorizontal ? e.clientY : e.clientX
    onResizeStart?.()
    document.body.style.cursor = isHorizontal ? 'row-resize' : 'col-resize'
    document.body.style.userSelect = 'none'

    const onMove = (ev: MouseEvent) => {
      const current = isHorizontal ? ev.clientY : ev.clientX
      const delta = current - startPos.current
      startPos.current = current
      onResize?.(delta)
    }

    const onUp = () => {
      document.body.style.cursor = ''
      document.body.style.userSelect = ''
      onResizeEnd?.()
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseup', onUp)
    }

    document.addEventListener('mousemove', onMove)
    document.addEventListener('mouseup', onUp)
  }, [direction, onResize, onResizeStart, onResizeEnd])

  const containerStyle: React.CSSProperties = {
    ...(isHorizontal
      ? { height: 5, cursor: 'row-resize' }
      : { width: 5, cursor: 'col-resize' }
    ),
    position: 'relative',
    flexShrink: 0,
    zIndex: 5,
    ...style,
  }

  const gripStyle: React.CSSProperties = {
    position: 'absolute',
    left: '50%',
    top: '50%',
    transform: 'translate(-50%, -50%)',
    borderRadius: 2,
    background: 'rgba(255,255,255,0.06)',
    transition: 'background 0.15s ease',
    ...(isHorizontal
      ? { width: 32, height: 3 }
      : { width: 3, height: 32 }
    ),
  }

  return (
    <div
      style={containerStyle}
      onMouseDown={handleMouseDown}
      onMouseEnter={(e) => {
        const grip = e.currentTarget.firstElementChild as HTMLElement
        if (grip) { grip.style.background = 'var(--cf-accent-primary)'; grip.style.opacity = '0.6' }
      }}
      onMouseLeave={(e) => {
        const grip = e.currentTarget.firstElementChild as HTMLElement
        if (grip) { grip.style.background = 'rgba(255,255,255,0.06)'; grip.style.opacity = '1' }
      }}
    >
      <div style={gripStyle} />
    </div>
  )
}
