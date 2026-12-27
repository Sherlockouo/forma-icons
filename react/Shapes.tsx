// Generated from icons/shapes.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Shapes({ size = 24, color = 'currentColor', strokeWidth = 2.65, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M12 3l5 7H7ZM4.6 14h3.8q1.6 0 1.6 1.6v3.8q0 1.6 -1.6 1.6h-3.8q-1.6 0 -1.6 -1.6v-3.8q0 -1.6 1.6 -1.6ZM13.6 17.5a3.4 3.4 0 1 0 6.8 0a3.4 3.4 0 1 0 -6.8 0Z" />
    </svg>
  )
}
