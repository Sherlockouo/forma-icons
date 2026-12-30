// Generated from icons/stethoscope.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Stethoscope({ size = 24, color = 'currentColor', strokeWidth = 2.75, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M5 3.5v5.5a4.5 4.5 0 0 0 9 0V3.5" />
        <path d="M4 3.5h2M13 3.5h2" />
        <path d="M9.5 13.5V16a4.5 4.5 0 0 0 9 0v-2.5" />
        <circle cx="18.5" cy="11.5" r="2.2" />
    </svg>
  )
}
