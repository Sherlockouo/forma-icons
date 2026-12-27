// Generated from icons/git.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Git({ size = 24, color = 'currentColor', strokeWidth = 2.6, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 12l9-9 9 9-9 9ZM8 7l8 7m-4-3v5M12 11h.02M12 16h.02M16 14h.02" />
    </svg>
  )
}
