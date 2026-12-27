// Generated from icons/cloud-off.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function CloudOff({ size = 24, color = 'currentColor', strokeWidth = 2.9, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3.5 3.5l17 17M7 10a4.5 4.5 0 0 0 0 9h10M10 5q7-3 9 6 3 1 2 5" />
    </svg>
  )
}
