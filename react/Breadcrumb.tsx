// Generated from icons/breadcrumb.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Breadcrumb({ size = 24, color = 'currentColor', strokeWidth = 2.8, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 6h6l5 6-5 6H3l4-6Zm13 0 5 6-5 6" />
    </svg>
  )
}
