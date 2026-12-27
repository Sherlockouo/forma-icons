// Generated from icons/pin.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Pin({ size = 24, color = 'currentColor', strokeWidth = 2.85, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M13 3l8 8M14 5l-5 4-4 1 9 9 1-4 4-5M9 15l-6 6" />
    </svg>
  )
}
