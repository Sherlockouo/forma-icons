// Generated from icons/huawei.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Huawei({ size = 24, color = 'currentColor', strokeWidth = 2.55, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M12 16V4M9 16 6 5m9 11 3-11M6 17l-3-6m15 6 3-6M4 20h16" />
    </svg>
  )
}
