// Generated from icons/pay-pal.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function PayPal({ size = 24, color = 'currentColor', strokeWidth = 2.55, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M5 19 8 3h6c8 0 5 10-1 10H7M10 21l2-13h4q7 0 3 6-2 3-8 3" />
    </svg>
  )
}
