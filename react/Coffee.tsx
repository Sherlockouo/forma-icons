// Generated from icons/coffee.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Coffee({ size = 24, color = 'currentColor', strokeWidth = 2.8, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 9h13v6q0 6-6 6H9q-6 0-6-6ZM16 10h2a3 3 0 0 1 0 6h-2M7 3v2m5-2v2" />
    </svg>
  )
}
