// Generated from icons/alert-triangle.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function AlertTriangle({ size = 24, color = 'currentColor', strokeWidth = 2.85, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M10 4.8q2-3.6 4 0l7 12.6q1.4 2.9-2 2.9H5q-3.4 0-2-2.9ZM12 9.5v3M12 16.5h.01" />
    </svg>
  )
}
