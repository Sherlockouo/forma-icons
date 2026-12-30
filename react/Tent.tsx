// Generated from icons/tent.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Tent({ size = 24, color = 'currentColor', strokeWidth = 2.85, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 19.5L12 4.5l9 15Z" />
        <path d="M9.5 19.5L12 14l2.5 5.5" />
        <path d="M12 3v2" />
    </svg>
  )
}
