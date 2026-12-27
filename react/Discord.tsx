// Generated from icons/discord.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Discord({ size = 24, color = 'currentColor', strokeWidth = 2.4, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M9 5 5 6q-3 6-2 11l4 2 2-2m6-12 4 1q3 6 2 11l-4 2-2-2M6 8q6-2 12 0M7 16q5 2 10 0M9 12.2h.02M15 12.2h.02" />
    </svg>
  )
}
