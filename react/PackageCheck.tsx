// Generated from icons/package-check.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function PackageCheck({ size = 24, color = 'currentColor', strokeWidth = 2.8, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M9 20l-5.5-3V7.5L12 3l8.5 4.5V11M4 8l8 4 8-4m-8 4v3m1 3 2.5 2.5L21 15" />
    </svg>
  )
}
