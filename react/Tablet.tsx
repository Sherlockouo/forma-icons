// Generated from icons/tablet.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Tablet({ size = 24, color = 'currentColor', strokeWidth = 3, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M7 3h10q3 0 3 3v12q0 3 -3 3h-10q-3 0 -3 -3v-12q0 -3 3 -3ZM12 17h.01" />
    </svg>
  )
}
