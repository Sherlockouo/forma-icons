// Generated from icons/parking.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Parking({ size = 24, color = 'currentColor', strokeWidth = 2.9, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="3.5" />
        <path d="M9.5 16.5v-9h3.5a2.6 2.6 0 0 1 0 5.2H9.5" />
    </svg>
  )
}
