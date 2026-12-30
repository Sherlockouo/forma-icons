// Generated from icons/eye-check.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function EyeCheck({ size = 24, color = 'currentColor', strokeWidth = 2.65, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M2.5 10.5Q11.5 0 20.5 10.5q-1.8 2.8-4.2 4.6" />
        <path d="M2.5 10.5q3.5 4.8 8 6" />
        <circle cx="11.5" cy="10.5" r="2.2" />
        <path d="M14.5 18.8l2 2 4.5-4.8" />
    </svg>
  )
}
