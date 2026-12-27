// Generated from icons/we-chat.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function WeChat({ size = 24, color = 'currentColor', strokeWidth = 2.15, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M6 16l-2 1 .6-3C-.5 8 5 3 10 3.5q5 .3 6.5 4M21 20l-3-1q-9 2-9-4.5C9 8 21.5 8 21.5 14.5q0 2-1.4 3ZM7 9h.02M11.5 9h.02M13.2 14.7h.02M17.4 14.7h.02" />
    </svg>
  )
}
