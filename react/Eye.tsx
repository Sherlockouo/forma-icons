// Generated from icons/eye.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Eye({ size = 24, color = 'currentColor', strokeWidth = 2.85, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M2.5 12Q12-3 21.5 12q-9.5 15-19 0ZM9.5 12a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0Z" />
    </svg>
  )
}
