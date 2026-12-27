// Generated from icons/api.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Api({ size = 24, color = 'currentColor', strokeWidth = 2.4, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 17V9a2.5 2.5 0 0 1 5 0v8M3 13h5m4 4V7h2a3 3 0 0 1 0 6h-2M21 7v10" />
    </svg>
  )
}
