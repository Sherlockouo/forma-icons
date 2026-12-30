// Generated from icons/recycle.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Recycle({ size = 24, color = 'currentColor', strokeWidth = 2.65, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M7.5 9.5L10.5 4.5q1.5-2.2 3 0l2 3.3" />
        <path d="M12.8 7.5l2.8.5.7-2.8" />
        <path d="M17.5 11.5l2.5 4.3q1.3 2.2-1.3 2.2h-4.2" />
        <path d="M16.5 15.8l-2.2 2.2 2.2 2.2" />
        <path d="M10.5 18H5.3Q2.7 18 4 15.8l2-3.5" />
        <path d="M4.2 13.8l2.2-1.7 1.3 2.6" />
    </svg>
  )
}
