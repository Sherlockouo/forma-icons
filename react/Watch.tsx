// Generated from icons/watch.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Watch({ size = 24, color = 'currentColor', strokeWidth = 2.75, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M9 6h6q4 0 4 4v4q0 4 -4 4h-6q-4 0 -4 -4v-4q0 -4 4 -4ZM8 6l1-3h6l1 3M8 18l1 3h6l1-3M12 10v2l2 1" />
    </svg>
  )
}
