// Generated from icons/snapchat.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Snapchat({ size = 24, color = 'currentColor', strokeWidth = 2.45, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M6 10q-1-7 6-7t6 7l3-1-3 4 3 4-5 1-4 3-4-3-5-1 3-4-3-4Z" />
    </svg>
  )
}
