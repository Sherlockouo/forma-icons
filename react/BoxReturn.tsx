// Generated from icons/box-return.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function BoxReturn({ size = 24, color = 'currentColor', strokeWidth = 2.95, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M4 11V5h16v14h-6M12 5v4M3 17h7m-4-3-3 3 3 3" />
    </svg>
  )
}
