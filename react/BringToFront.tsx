// Generated from icons/bring-to-front.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function BringToFront({ size = 24, color = 'currentColor', strokeWidth = 2.85, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M5 3h8q2 0 2 2v8q0 2 -2 2h-8q-2 0 -2 -2v-8q0 -2 2 -2ZM19 9q2 0 2 2v8q0 2-2 2h-8q-2 0-2-2" />
    </svg>
  )
}
