// Generated from icons/log-out.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function LogOut({ size = 24, color = 'currentColor', strokeWidth = 3.2, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M11 3.5H7q-4 0-4 4v9q0 4 4 4h4M10 12h11l-4.5-4.5M21 12l-4.5 4.5" />
    </svg>
  )
}
