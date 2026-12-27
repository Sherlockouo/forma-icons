// Generated from icons/highlighter.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Highlighter({ size = 24, color = 'currentColor', strokeWidth = 2.85, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 21h7M6 15 16 4l5 5-11 10Zm3-3 4 4M6 16l-2 3" />
    </svg>
  )
}
