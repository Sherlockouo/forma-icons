// Generated from icons/headphones.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Headphones({ size = 24, color = 'currentColor', strokeWidth = 3, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3.5 16v-5a8.5 8.5 0 0 1 17 0v5M5.5 12h1q2 0 2 2v4q0 2 -2 2h-1q-2 0 -2 -2v-4q0 -2 2 -2ZM17.5 12h1q2 0 2 2v4q0 2 -2 2h-1q-2 0 -2 -2v-4q0 -2 2 -2Z" />
    </svg>
  )
}
