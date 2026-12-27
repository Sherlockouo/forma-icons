// Generated from icons/help-circle.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function HelpCircle({ size = 24, color = 'currentColor', strokeWidth = 2.75, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0ZM9 9q.4-2.2 3-2.2 3 0 3 2.4c0 2.1-3 1.9-3 4.1M12 17.1h.01" />
    </svg>
  )
}
