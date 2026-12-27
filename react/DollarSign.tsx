// Generated from icons/dollar-sign.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function DollarSign({ size = 24, color = 'currentColor', strokeWidth = 3, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M18 7Q17 5 12 5C4 5 4 12 12 12s8 7 0 7q-5 0-6-2M12 3v18" />
    </svg>
  )
}
