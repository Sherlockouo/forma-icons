// Generated from icons/arrow-left.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function ArrowLeft({ size = 24, color = 'currentColor', strokeWidth = 3.2, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M20.5 12h-16m7-7L5 11a1.4 1.4 0 0 0 0 2l6.5 6" />
    </svg>
  )
}
