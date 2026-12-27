// Generated from icons/copy-check.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function CopyCheck({ size = 24, color = 'currentColor', strokeWidth = 2.6, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M10 7h8q3 0 3 3v8q0 3 -3 3h-8q-3 0 -3 -3v-8q0 -3 3 -3ZM3 16V6q0-3 3-3h10M11 14l2 2 4-4" />
    </svg>
  )
}
