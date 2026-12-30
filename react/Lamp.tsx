// Generated from icons/lamp.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Lamp({ size = 24, color = 'currentColor', strokeWidth = 2.85, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M7.5 4h9l3 8.5h-15Z" />
        <path d="M12 12.5V20" />
        <path d="M8 20h8" />
        <path d="M16 12.5v3" />
    </svg>
  )
}
