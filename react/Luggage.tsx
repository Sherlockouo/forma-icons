// Generated from icons/luggage.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Luggage({ size = 24, color = 'currentColor', strokeWidth = 2.85, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M8 7h8q3 0 3 3v6q0 3 -3 3h-8q-3 0 -3 -3v-6q0 -3 3 -3ZM9 7V3h6v4M8 19v2m8-2v2M12 11v4" />
    </svg>
  )
}
