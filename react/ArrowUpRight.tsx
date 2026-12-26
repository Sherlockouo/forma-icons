// Generated from icons/arrow-up-right.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function ArrowUpRight({ size = 24, color = 'currentColor', strokeWidth = 3.2, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M5 19 18.5 5.5M7 5h9q3 0 3 3v9" />
    </svg>
  )
}
