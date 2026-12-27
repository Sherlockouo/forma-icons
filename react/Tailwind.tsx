// Generated from icons/tailwind.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Tailwind({ size = 24, color = 'currentColor', strokeWidth = 3, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 10Q7 4 12 8t9-1M3 17q4-6 9-2t9-1" />
    </svg>
  )
}
