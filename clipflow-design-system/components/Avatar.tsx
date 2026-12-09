import React from 'react'

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
export type AvatarVariant = 'image' | 'initials' | 'icon'

export interface AvatarProps {
  src?: string
  alt?: string
  initials?: string
  size?: AvatarSize
  variant?: AvatarVariant
  ring?: boolean
  ringColor?: 'accent' | 'gradient' | 'none'
  icon?: React.ReactNode
  status?: 'online' | 'offline' | 'busy' | 'away'
}

const sizeMap: Record<AvatarSize, string> = {
  xs: 'var(--cf-size-avatar-xs)',
  sm: 'var(--cf-size-avatar-sm)',
  md: 'var(--cf-size-avatar-md)',
  lg: 'var(--cf-size-avatar-lg)',
  xl: 'var(--cf-size-avatar-xl)',
}

const fontSizeMap: Record<AvatarSize, string> = {
  xs: 'var(--cf-text-2xs)',
  sm: 'var(--cf-text-xs)',
  md: 'var(--cf-text-sm)',
  lg: 'var(--cf-text-lg)',
  xl: 'var(--cf-text-2xl)',
}

const statusColorMap = {
  online: 'var(--cf-status-success)',
  offline: 'var(--cf-text-muted)',
  busy: 'var(--cf-status-error)',
  away: 'var(--cf-status-warning)',
}

export const Avatar: React.FC<AvatarProps> = ({
  src,
  alt = '',
  initials,
  size = 'md',
  variant = 'image',
  ring = false,
  ringColor = 'accent',
  icon,
  status,
}) => {
  const dim = sizeMap[size]

  const containerStyle: React.CSSProperties = {
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: dim,
    height: dim,
    borderRadius: 'var(--cf-radius-full)',
    overflow: 'hidden',
    flexShrink: 0,
    background: 'var(--cf-gradient-primary)',
    fontSize: fontSizeMap[size],
    fontWeight: 'var(--cf-weight-semibold)' as any,
    color: 'var(--cf-text-on-accent)',
    ...(ring && ringColor === 'accent' ? {
      boxShadow: '0 0 0 2px var(--cf-bg-primary), 0 0 0 4px var(--cf-accent-primary)',
    } : {}),
    ...(ring && ringColor === 'gradient' ? {
      boxShadow: '0 0 0 2px var(--cf-bg-primary), 0 0 0 4px var(--cf-mint-500)',
    } : {}),
  }

  const imgStyle: React.CSSProperties = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  }

  const statusDotStyle: React.CSSProperties = {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: '25%',
    height: '25%',
    minWidth: '8px',
    minHeight: '8px',
    borderRadius: 'var(--cf-radius-full)',
    background: status ? statusColorMap[status] : 'transparent',
    border: '2px solid var(--cf-bg-primary)',
  }

  return (
    <div style={{ position: 'relative', display: 'inline-flex' }}>
      <div style={containerStyle}>
        {variant === 'image' && src && <img src={src} alt={alt} style={imgStyle} />}
        {variant === 'initials' && <span>{initials}</span>}
        {variant === 'icon' && icon}
      </div>
      {status && <div style={statusDotStyle} />}
    </div>
  )
}
