// Generated from icons/list-restart.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function ListRestart({ size = 24, color = 'currentColor', strokeWidth = 2.75, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 5h18M3 12h6M3 19h5m5-6v3h3m-3-1a4 4 0 1 1 1 5" />
    </svg>
  )
}
