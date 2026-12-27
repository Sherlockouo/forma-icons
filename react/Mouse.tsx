// Generated from icons/mouse.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Mouse({ size = 24, color = 'currentColor', strokeWidth = 3, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M12 3h0q6.5 0 6.5 6.5v5q0 6.5 -6.5 6.5h-0q-6.5 0 -6.5 -6.5v-5q0 -6.5 6.5 -6.5ZM12 7v3" />
    </svg>
  )
}
