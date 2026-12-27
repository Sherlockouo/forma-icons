// Generated from icons/grid-nine.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function GridNine({ size = 24, color = 'currentColor', strokeWidth = 4.1, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M5 5h.02M12 5h.02M19 5h.02M5 12h.02M12 12h.02M19 12h.02M5 19h.02M12 19h.02M19 19h.02" />
    </svg>
  )
}
