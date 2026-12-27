// Generated from icons/wrench.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Wrench({ size = 24, color = 'currentColor', strokeWidth = 2.85, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M13 4q-4 1-3 6l-6 6a3 3 0 0 0 4 4l6-6q7 1 7-6l-4 2-3-3 2-4Z" />
    </svg>
  )
}
