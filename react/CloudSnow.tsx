// Generated from icons/cloud-snow.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function CloudSnow({ size = 24, color = 'currentColor', strokeWidth = 2.7, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M6 15.5a4.2 4.2 0 0 1 .2-8A6.5 6.5 0 0 1 18.8 9.8a3.8 3.8 0 0 1-1 5.7" />
        <path d="M8 18h.01M12 20h.01M16 18h.01M10 15.5h.01M14 15.5h.01" />
    </svg>
  )
}
