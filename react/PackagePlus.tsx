// Generated from icons/package-plus.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function PackagePlus({ size = 24, color = 'currentColor', strokeWidth = 2.75, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M10 20.5l-6.5-3.5V7.5L12 3l8.5 4.5V11" />
        <path d="M4 7.8L12 12l8-4.2M12 12v4" />
        <path d="M17.5 14v6.5M14.2 17.2h6.5" />
    </svg>
  )
}
