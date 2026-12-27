// Generated from icons/trash.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Trash({ size = 24, color = 'currentColor', strokeWidth = 2.9, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 6h18M9 6V3h6v3M5 7l.8 11q.2 3 3.2 3h6q3 0 3.2-3L19 7M12 11v5" />
    </svg>
  )
}
