// Generated from icons/arrow-left-right.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function ArrowLeftRight({ size = 24, color = 'currentColor', strokeWidth = 3, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 12h18M8 7l-5 5 5 5M16 7l5 5-5 5" />
    </svg>
  )
}
