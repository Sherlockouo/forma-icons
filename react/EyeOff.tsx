// Generated from icons/eye-off.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function EyeOff({ size = 24, color = 'currentColor', strokeWidth = 2.85, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3.5 3.5l17 17M6 7.8Q4 9.4 2.5 12q5.8 9.4 13.2 6M10 5.8Q16.5 4 21.5 12l-2.4 3.2M10 10a2.8 2.8 0 0 0 4 4" />
    </svg>
  )
}
