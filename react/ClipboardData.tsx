// Generated from icons/clipboard-data.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function ClipboardData({ size = 24, color = 'currentColor', strokeWidth = 2.65, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <rect x="8.5" y="3" width="7" height="3.8" rx="1.6" />
        <path d="M8.5 5H6.5Q4 5 4 7.5v10Q4 20.5 7 20.5h10q3 0 3-3v-10Q20 5 17.5 5h-2" />
        <path d="M8.5 16.5v-3M12 16.5v-6M15.5 16.5v-4.5" />
    </svg>
  )
}
