// Generated from icons/mic-off.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function MicOff({ size = 24, color = 'currentColor', strokeWidth = 2.75, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3.5 3.5l17 17M5 11q1 9 11 6m-4 1v3M9 9v2q0 3 3 3M10 4q5-3 5 3v2m4 2v1" />
    </svg>
  )
}
