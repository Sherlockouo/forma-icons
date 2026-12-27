// Generated from icons/thermometer.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Thermometer({ size = 24, color = 'currentColor', strokeWidth = 2.85, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M9 12V6a3 3 0 1 1 6 0v6a5 5 0 1 1-6 0ZM12 16h.01" />
    </svg>
  )
}
