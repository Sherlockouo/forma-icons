// Generated from icons/alipay.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Alipay({ size = 24, color = 'currentColor', strokeWidth = 2.7, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M4 6h16m-8-3v7M6 10h11Q14 21 7 21c-6 0-5-8 2-6q7 2 12 5" />
    </svg>
  )
}
