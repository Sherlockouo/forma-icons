// Generated from icons/building.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Building({ size = 24, color = 'currentColor', strokeWidth = 2.85, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M7.5 3h9q2.5 0 2.5 2.5v13q0 2.5 -2.5 2.5h-9q-2.5 0 -2.5 -2.5v-13q0 -2.5 2.5 -2.5ZM12 21v-4M9.5 8h.01M14.5 8h.01M9.5 12.5h.01M14.5 12.5h.01" />
    </svg>
  )
}
