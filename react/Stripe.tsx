// Generated from icons/stripe.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Stripe({ size = 24, color = 'currentColor', strokeWidth = 4, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M18 6Q17 4 12 4C3 4 4 10 10 12l4 1q6 2 1 6-5 2-9-1" />
    </svg>
  )
}
