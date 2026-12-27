// Generated from icons/battery-charging.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function BatteryCharging({ size = 24, color = 'currentColor', strokeWidth = 2.65, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M8 6H3v12h4m9-12h2v12h-5m8-8v4M13 4l-5 8h5l-4 8" />
    </svg>
  )
}
