// Generated from icons/refresh.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Refresh({ size = 24, color = 'currentColor', strokeWidth = 3.2, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M20.5 4v5.5H15M20 9a8.5 8.5 0 0 0-15-2M3.5 20v-5.5H9M4 15a8.5 8.5 0 0 0 15 2" />
    </svg>
  )
}
