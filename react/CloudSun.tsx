// Generated from icons/cloud-sun.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function CloudSun({ size = 24, color = 'currentColor', strokeWidth = 2.7, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M12 3v1.5M18 5.5l-1 1M21 11h-1.5M6.5 5.5l1 1" />
        <path d="M9.5 10a4 4 0 0 1 7.2 1.8" />
        <path d="M6.5 20a3.8 3.8 0 0 1-.4-7.6A5.2 5.2 0 0 1 16 13a3.5 3.5 0 0 1 .5 7Z" />
    </svg>
  )
}
