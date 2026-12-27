// Generated from icons/laptop.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Laptop({ size = 24, color = 'currentColor', strokeWidth = 2.95, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M5 16V7q0-3 3-3h8q3 0 3 3v9M3 17h18l-2 3H5Z" />
    </svg>
  )
}
