// Generated from icons/grok.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Grok({ size = 24, color = 'currentColor', strokeWidth = 2.6, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 21 21 3l-9 11M6 13A7 7 0 0 1 15 5M9 19a7 7 0 0 0 9-9" />
    </svg>
  )
}
