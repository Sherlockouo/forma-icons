// Generated from icons/history.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function History({ size = 24, color = 'currentColor', strokeWidth = 2.85, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 4v5h5M3.5 9A9 9 0 1 1 4 16M12 8v4l3 2" />
    </svg>
  )
}
