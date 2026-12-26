// Generated from icons/download.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Download({ size = 24, color = 'currentColor', strokeWidth = 3.2, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M12 3v11M7 10l4 4q1 1 2 0l4-4M3 16v1q0 4 4 4h10q4 0 4-4v-1" />
    </svg>
  )
}
