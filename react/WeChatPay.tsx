// Generated from icons/we-chat-pay.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function WeChatPay({ size = 24, color = 'currentColor', strokeWidth = 2.65, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M21 11q1 8-11 8l-5 2 .6-4C-2 11 6 0 17 5M8 10l3.5 4L21 5" />
    </svg>
  )
}
