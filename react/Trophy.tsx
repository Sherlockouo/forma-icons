// Generated from icons/trophy.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Trophy({ size = 24, color = 'currentColor', strokeWidth = 2.8, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M7 4h10v6q0 5-5 5t-5-5ZM7 6H3q0 6 5 6m9-6h4q0 6-5 6M12 15v5m-4 1h8" />
    </svg>
  )
}
