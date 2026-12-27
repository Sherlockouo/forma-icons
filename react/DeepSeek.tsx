// Generated from icons/deep-seek.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function DeepSeek({ size = 24, color = 'currentColor', strokeWidth = 2.2, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M2.5 11c3-5 6-3 9 0l3 3q3-1 2-5L14 6q4-1 5 2l3-2-2 6Q18 22 8 18q-4-2-5.5-7ZM9 12q4 4 7 3M6.5 11.5h.02" />
    </svg>
  )
}
