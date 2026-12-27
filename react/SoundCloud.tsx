// Generated from icons/sound-cloud.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function SoundCloud({ size = 24, color = 'currentColor', strokeWidth = 2.65, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 12v4m4-7v9m4-11v11h7q6-2 1-7-1-6-8-4Z" />
    </svg>
  )
}
