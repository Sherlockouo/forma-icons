// Generated from icons/quote.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Quote({ size = 24, color = 'currentColor', strokeWidth = 3, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 6h7v7H3ZM10 13q0 5-5 6M14 6h7v7h-7Zm7 7q0 5-5 6" />
    </svg>
  )
}
