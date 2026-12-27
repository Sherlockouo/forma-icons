// Generated from icons/behance.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Behance({ size = 24, color = 'currentColor', strokeWidth = 2.3, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 6h5a3 3 0 0 1 0 6H3Zm0 6h5a3 3 0 0 1 0 6H3ZM15 6h5M14 14h7a3.5 4 0 1 0-1 3" />
    </svg>
  )
}
