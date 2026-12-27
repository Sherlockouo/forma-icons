// Generated from icons/more-vertical.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function MoreVertical({ size = 24, color = 'currentColor', strokeWidth = 4, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M12 4.5h.01M12 12h.01M12 19.5h.01" />
    </svg>
  )
}
