// Generated from icons/carousel.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Carousel({ size = 24, color = 'currentColor', strokeWidth = 2.7, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M10 4h4q3 0 3 3v10q0 3 -3 3h-4q-3 0 -3 -3v-10q0 -3 3 -3ZM3 7v10m18-10v10" />
    </svg>
  )
}
