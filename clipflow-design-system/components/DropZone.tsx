import React from 'react'

export interface DropZoneProps {
  visible: boolean
  style?: React.CSSProperties
}

export const DropZone: React.FC<DropZoneProps> = ({
  visible,
  style,
}) => {
  const containerStyle: React.CSSProperties = {
    position: 'fixed',
    border: '2px dashed var(--cf-accent-primary)',
    borderRadius: 'var(--cf-radius-md)',
    pointerEvents: 'none',
    zIndex: 100,
    opacity: visible ? 1 : 0,
    transition: 'opacity 0.15s ease',
    background: 'var(--cf-accent-primary-muted)',
    ...style,
  }

  return <div style={containerStyle} />
}
