// Generated from icons/bug.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Bug({ size = 24, color = 'currentColor', strokeWidth = 2.65, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M12 7h0q5 0 5 5v4q0 5 -5 5h-0q-5 0 -5 -5v-4q0 -5 5 -5ZM9 4l1 3m5-3-1 3M3 9l4 2m-4 3h4m-4 5 4-2M21 9l-4 2m4 3h-4m4 5-4-2M12 15v5" />
    </svg>
  )
}
