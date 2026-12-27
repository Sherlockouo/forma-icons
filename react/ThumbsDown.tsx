// Generated from icons/thumbs-down.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function ThumbsDown({ size = 24, color = 'currentColor', strokeWidth = 2.85, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M7 15l4 6q4 1 3-6h4q4 0 2.5-4L19 6q-.5-2-3-2H4v11ZM8 14V5" />
    </svg>
  )
}
