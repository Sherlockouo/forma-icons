// Generated from icons/file.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function File({ size = 24, color = 'currentColor', strokeWidth = 2.95, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M8 3h5l6 6v9q0 3-3 3H8q-3 0-3-3V6q0-3 3-3ZM13 3v6h6" />
    </svg>
  )
}
