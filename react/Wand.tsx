// Generated from icons/wand.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Wand({ size = 24, color = 'currentColor', strokeWidth = 2.65, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 18 15 6l3 3L6 21ZM11 10l3 3M6 3v4M4 5h4m11 10v4m-2-2h4" />
    </svg>
  )
}
