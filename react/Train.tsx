// Generated from icons/train.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Train({ size = 24, color = 'currentColor', strokeWidth = 2.8, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M8 3h8q3 0 3 3v9q0 3 -3 3h-8q-3 0 -3 -3v-9q0 -3 3 -3ZM6 11h12M8 18l-3 3m11-3 3 3M9 14.5h.01M15 14.5h.01" />
    </svg>
  )
}
