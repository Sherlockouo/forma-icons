// Generated from icons/piggy-bank.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function PiggyBank({ size = 24, color = 'currentColor', strokeWidth = 2.5, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M19 10.5c0-3-2.8-5.2-6.8-5.2-3.3 0-6.2 1.8-6.7 5.2H4q-1 0-1 1v1q0 1 1 1h1.5c.5 1.9 1.6 3.2 3.2 4V20h2.5v-1.5h3V20h2.5v-2.2c1.5-.9 2.3-2.4 2.3-4.3h1q1 0 1-1v-1q0-1-1-1Z" />
        <path d="M15.2 5.3L17 3.5" />
        <path d="M9.8 8.8h3.4" />
        <circle cx="7.8" cy="11.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}
