// Generated from icons/gift.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Gift({ size = 24, color = 'currentColor', strokeWidth = 2.65, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M4.3 9h15.4q1.3 0 1.3 1.3v1.9q0 1.3 -1.3 1.3h-15.4q-1.3 0 -1.3 -1.3v-1.9q0 -1.3 1.3 -1.3ZM5 14v6.5h14V14M12 10v10M12 9C0 9 6-4 12 9c6-13 12 0 0 0" />
    </svg>
  )
}
