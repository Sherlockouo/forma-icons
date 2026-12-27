// Generated from icons/heart-off.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function HeartOff({ size = 24, color = 'currentColor', strokeWidth = 2.9, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3.5 3.5l17 17M6 6Q1 8 4 13l8 8 4-4M10 5q1 .4 2 2 3-4 7-1 3 2 1 7" />
    </svg>
  )
}
