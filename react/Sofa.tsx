// Generated from icons/sofa.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Sofa({ size = 24, color = 'currentColor', strokeWidth = 2.75, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M5.5 10V7.5Q5.5 5 8 5h8q2.5 0 2.5 2.5V10" />
        <path d="M3 12.5a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v4q0 2-2 2H5q-2 0-2-2Z" />
        <path d="M6 18.5v2M18 18.5v2" />
    </svg>
  )
}
