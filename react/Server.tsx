// Generated from icons/server.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Server({ size = 24, color = 'currentColor', strokeWidth = 2.75, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M6 3h12q3 0 3 3v1q0 3 -3 3h-12q-3 0 -3 -3v-1q0 -3 3 -3ZM6 14h12q3 0 3 3v1q0 3 -3 3h-12q-3 0 -3 -3v-1q0 -3 3 -3ZM8 6.5h.01M8 17.5h.01" />
    </svg>
  )
}
