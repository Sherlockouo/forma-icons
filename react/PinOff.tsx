// Generated from icons/pin-off.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function PinOff({ size = 24, color = 'currentColor', strokeWidth = 2.85, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 3l18 18m-11-7-7 7M5 9l9 10M13 3l8 8m-7-6-2 2m5 5 2-2" />
    </svg>
  )
}
