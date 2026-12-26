// Generated from icons/arrow-right.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function ArrowRight({ size = 24, color = 'currentColor', strokeWidth = 3.2, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3.5 12h16m-7-7 6.5 6a1.4 1.4 0 0 1 0 2l-6.5 6" />
    </svg>
  )
}
