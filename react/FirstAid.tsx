// Generated from icons/first-aid.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function FirstAid({ size = 24, color = 'currentColor', strokeWidth = 2.8, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M7 6h10q4 0 4 4v7q0 4 -4 4h-10q-4 0 -4 -4v-7q0 -4 4 -4ZM9 6V3h6v3M9 13.5h6m-3-3v6" />
    </svg>
  )
}
