// Generated from icons/calculator.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Calculator({ size = 24, color = 'currentColor', strokeWidth = 2.85, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M8 3h8q3 0 3 3v12q0 3 -3 3h-8q-3 0 -3 -3v-12q0 -3 3 -3ZM9 8h6M9.5 13h.01M14.5 13h.01M9.5 17h.01M14.5 17h.01" />
    </svg>
  )
}
