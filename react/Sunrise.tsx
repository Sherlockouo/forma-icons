// Generated from icons/sunrise.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Sunrise({ size = 24, color = 'currentColor', strokeWidth = 3, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 20h18M7 16a5 5 0 0 1 10 0M12 3v3M3 8l2 2M21 8l-2 2" />
    </svg>
  )
}
