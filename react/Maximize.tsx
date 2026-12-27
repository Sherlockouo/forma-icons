// Generated from icons/maximize.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Maximize({ size = 24, color = 'currentColor', strokeWidth = 3.2, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M13 11l7-7m-6 0h6v6M11 13l-7 7m6 0H4v-6" />
    </svg>
  )
}
