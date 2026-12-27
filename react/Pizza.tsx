// Generated from icons/pizza.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Pizza({ size = 24, color = 'currentColor', strokeWidth = 2.75, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 6q9-6 18 0l-9 15ZM5 10q7-5 14 0M12 12h.01" />
    </svg>
  )
}
