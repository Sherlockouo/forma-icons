// Generated from icons/headset.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Headset({ size = 24, color = 'currentColor', strokeWidth = 2.75, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3.5 12V11a8.5 8.5 0 0 1 17 0v5q0 5-6 5H12M5 11h1q2 0 2 2v2q0 2 -2 2h-1q-2 0 -2 -2v-2q0 -2 2 -2ZM18 11h1q2 0 2 2v2q0 2 -2 2h-1q-2 0 -2 -2v-2q0 -2 2 -2Z" />
    </svg>
  )
}
