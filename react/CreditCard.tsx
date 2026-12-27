// Generated from icons/credit-card.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function CreditCard({ size = 24, color = 'currentColor', strokeWidth = 3, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M5.9 4.5h12.2q3.4 0 3.4 3.4v8.2q0 3.4 -3.4 3.4h-12.2q-3.4 0 -3.4 -3.4v-8.2q0 -3.4 3.4 -3.4ZM3 10h18M7 15h3" />
    </svg>
  )
}
