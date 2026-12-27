// Generated from icons/shield-alert.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function ShieldAlert({ size = 24, color = 'currentColor', strokeWidth = 2.85, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M12 2.8 20 6v5q0 6.8-8 10.2Q4 17.8 4 11V6ZM12 8v4M12 16h.01" />
    </svg>
  )
}
