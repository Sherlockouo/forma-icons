// Generated from icons/music.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Music({ size = 24, color = 'currentColor', strokeWidth = 3, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 17.5a3 3 0 1 0 6 0a3 3 0 1 0 -6 0ZM14 15.5a3 3 0 1 0 6 0a3 3 0 1 0 -6 0ZM9 17V6l11-3v12" />
    </svg>
  )
}
