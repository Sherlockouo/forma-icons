// Generated from icons/sunset.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Sunset({ size = 24, color = 'currentColor', strokeWidth = 2.9, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 20h18" />
        <path d="M7 16a5 5 0 0 1 10 0" />
        <path d="M12 3v6m-2.5-2.5L12 9l2.5-2.5" />
        <path d="M3.5 10.5l1.5 1.5M20.5 10.5L19 12" />
    </svg>
  )
}
