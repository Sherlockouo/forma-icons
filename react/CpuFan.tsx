// Generated from icons/cpu-fan.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function CpuFan({ size = 24, color = 'currentColor', strokeWidth = 2.65, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M12 10C5 9 7 2 13 3q3 0-1 7Z" transform="rotate(0 12 12)" />
        <path d="M12 10C5 9 7 2 13 3q3 0-1 7Z" transform="rotate(120 12 12)" />
        <path d="M12 10C5 9 7 2 13 3q3 0-1 7Z" transform="rotate(240 12 12)" />
    </svg>
  )
}
