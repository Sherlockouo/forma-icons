// Generated from icons/slack.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Slack({ size = 24, color = 'currentColor', strokeWidth = 2.8, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M10 9V4a1.7 1.7 0 1 0-1.7 1.7M6 10H3.5" transform="rotate(0 12 12)" />
        <path d="M10 9V4a1.7 1.7 0 1 0-1.7 1.7M6 10H3.5" transform="rotate(90 12 12)" />
        <path d="M10 9V4a1.7 1.7 0 1 0-1.7 1.7M6 10H3.5" transform="rotate(180 12 12)" />
        <path d="M10 9V4a1.7 1.7 0 1 0-1.7 1.7M6 10H3.5" transform="rotate(270 12 12)" />
    </svg>
  )
}
