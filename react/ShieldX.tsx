// Generated from icons/shield-x.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function ShieldX({ size = 24, color = 'currentColor', strokeWidth = 2.8, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M12 2.8L20 6v5q0 6.8-8 10.2Q4 17.8 4 11V6Z" />
        <path d="M9.5 9.5l5 5M14.5 9.5l-5 5" />
    </svg>
  )
}
