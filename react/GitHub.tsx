// Generated from icons/git-hub.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function GitHub({ size = 24, color = 'currentColor', strokeWidth = 2.55, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M9 21v-3c-4 1-5-1-6-3m12 6v-3q0-1.5-1-2c6-.8 8-5 5-10l-.1-3.3-4 1.6a12 12 0 0 0-6 0L5 2.7 5 6c-3 5-1 9.2 5 10q-1 .7-1 2" />
    </svg>
  )
}
