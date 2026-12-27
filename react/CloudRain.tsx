// Generated from icons/cloud-rain.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function CloudRain({ size = 24, color = 'currentColor', strokeWidth = 2.8, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M6 16a4.2 4.2 0 0 1 .2-8.2A6.5 6.5 0 0 1 18.8 10a3.8 3.8 0 0 1-1 6M10 15l-2 6m7-6-2 6" />
    </svg>
  )
}
