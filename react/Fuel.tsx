// Generated from icons/fuel.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Fuel({ size = 24, color = 'currentColor', strokeWidth = 2.65, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M4 20V6.5Q4 4 6.5 4h5.5q2.5 0 2.5 2.5V20" />
        <path d="M2.8 20h13" />
        <path d="M7 8h4.5v3.5H7Z" />
        <path d="M14.5 11h1.8q1.7 0 1.7 1.7V16a1.5 1.5 0 0 0 3 0v-6l-2-2.5" />
    </svg>
  )
}
