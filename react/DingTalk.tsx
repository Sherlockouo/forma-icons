// Generated from icons/ding-talk.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function DingTalk({ size = 24, color = 'currentColor', strokeWidth = 2.3, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 3l17 4q1 .4 0 2l-5 6h3l-8 6 2-5-5-2 6-1-8-4 8 .5L3 3Z" />
    </svg>
  )
}
