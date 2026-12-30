// Generated from icons/snowflake.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Snowflake({ size = 24, color = 'currentColor', strokeWidth = 2.35, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9" />
        <path d="M9.8 4.2L12 6.4l2.2-2.2M9.8 19.8L12 17.6l2.2 2.2" />
        <path d="M4.6 10.6l2.6-.9-.7-2.6M19.4 13.4l-2.6.9.7 2.6" />
        <path d="M17.5 7.1l-.7 2.6 2.6.9M6.5 16.9l.7-2.6-2.6-.9" />
    </svg>
  )
}
