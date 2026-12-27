// Generated from icons/spotify.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Spotify({ size = 24, color = 'currentColor', strokeWidth = 2.25, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0ZM6.5 9q5-2 11 1M7.5 12.5q4-1.5 9 1M9 16q3-1 6 .5" />
    </svg>
  )
}
