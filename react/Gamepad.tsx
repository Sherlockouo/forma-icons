// Generated from icons/gamepad.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Gamepad({ size = 24, color = 'currentColor', strokeWidth = 2.55, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M8 6h8q3 0 4 5l1 6q-.5 5-6-1H9q-5.5 6-6 1l1-6q1-5 4-5ZM6 11h4m-2-2v4M14.5 12h.01M17 10h.01" />
    </svg>
  )
}
