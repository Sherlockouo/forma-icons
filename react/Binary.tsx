// Generated from icons/binary.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Binary({ size = 24, color = 'currentColor', strokeWidth = 2.85, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M4 4h2v6m12 4h2v6M16 4h0q3 0 3 3v0q0 3 -3 3h-0q-3 0 -3 -3v-0q0 -3 3 -3ZM7 14h0q3 0 3 3v0q0 3 -3 3h-0q-3 0 -3 -3v-0q0 -3 3 -3Z" />
    </svg>
  )
}
