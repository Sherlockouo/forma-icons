// Generated from icons/mastodon.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Mastodon({ size = 24, color = 'currentColor', strokeWidth = 2.35, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M15 20Q4 23 4 14V8q0-5 8-5t8 5v4q0 5-11 4m0-4V9a1.5 1.5 0 0 1 3 0v3m0-3a1.5 1.5 0 0 1 3 0v3" />
    </svg>
  )
}
