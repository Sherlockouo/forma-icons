// Generated from icons/android.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Android({ size = 24, color = 'currentColor', strokeWidth = 2.8, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 17a9 9 0 0 1 18 0ZM5 5l2 4m12-4-2 4M8.5 13h.02M15.5 13h.02" />
    </svg>
  )
}
