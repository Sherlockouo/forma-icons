// Generated from icons/shield-check.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function ShieldCheck({ size = 24, color = 'currentColor', strokeWidth = 2.9, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M12 2.8 20 6v5q0 6.8-8 10.2Q4 17.8 4 11V6ZM8 12l2.8 2.8L16.4 9" />
    </svg>
  )
}
