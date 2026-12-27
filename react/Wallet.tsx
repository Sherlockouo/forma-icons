// Generated from icons/wallet.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Wallet({ size = 24, color = 'currentColor', strokeWidth = 2.8, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M20 8H6a2 2 0 0 1-.4-4l11-1v5M3.5 6v11q0 4 4 4H20V8M20 13h-4a1.6 1.6 0 0 0 0 3.2h4" />
    </svg>
  )
}
