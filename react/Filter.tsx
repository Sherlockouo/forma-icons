// Generated from icons/filter.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Filter({ size = 24, color = 'currentColor', strokeWidth = 3.2, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M5 4h14q3 0 1 2.5l-5.5 6.6v5.4l-5 2.5v-7.9L4 6.5Q2 4 5 4Z" />
    </svg>
  )
}
