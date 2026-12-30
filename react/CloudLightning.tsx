// Generated from icons/cloud-lightning.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function CloudLightning({ size = 24, color = 'currentColor', strokeWidth = 2.7, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M6 15.5a4.2 4.2 0 0 1 .2-8A6.5 6.5 0 0 1 18.8 9.8a3.8 3.8 0 0 1-1 5.7" />
        <path d="M13 11l-3 5h4l-2.5 5" />
    </svg>
  )
}
