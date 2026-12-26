// Generated from icons/landscape.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Landscape({ size = 24, color = 'currentColor', strokeWidth = 3.2, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <rect x="2.8" y="3.5" width="18.4" height="17" rx="4.6" />
        <path d="m3.5 16.5 4.2-4q1.3-1.3 2.8 0l2.8 2.6 2-2q1.1-1 2.5.2l3 3" />
        <circle cx="15.6" cy="8.5" r="1.55" stroke="none" fill="currentColor" />
    </svg>
  )
}
