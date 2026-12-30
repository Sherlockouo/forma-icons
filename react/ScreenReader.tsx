// Generated from icons/screen-reader.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function ScreenReader({ size = 24, color = 'currentColor', strokeWidth = 2.65, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <rect x="3" y="5" width="12.5" height="10.5" rx="2.5" />
        <path d="M6.5 19h5.5M9.2 15.5V19" />
        <path d="M18.2 8.5q1.8 2 0 4" />
        <path d="M20.5 6.5q2.5 4 0 8" />
    </svg>
  )
}
