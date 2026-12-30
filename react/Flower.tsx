// Generated from icons/flower.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Flower({ size = 24, color = 'currentColor', strokeWidth = 2.55, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <circle cx="12" cy="12" r="2.6" />
        <path d="M9.6 9.8a2.8 2.8 0 1 1 4.8 0" />
        <path d="M14.2 9.6a2.8 2.8 0 1 1 0 4.8" />
        <path d="M14.4 14.2a2.8 2.8 0 1 1-4.8 0" />
        <path d="M9.8 14.4a2.8 2.8 0 1 1 0-4.8" />
    </svg>
  )
}
