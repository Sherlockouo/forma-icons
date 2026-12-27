// Generated from icons/framer.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Framer({ size = 24, color = 'currentColor', strokeWidth = 2.5, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M6 3h12v6H6l12 6h-6v6l-6-6V9h12Z" />
    </svg>
  )
}
