import { jsx } from 'react/jsx-runtime'

// Each module creates the immutable SVG children once, outside the React render path.
export function renderIcon(
  weight,
  children,
  { size = 24, color = 'currentColor', strokeWidth = weight, ...props },
) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return jsx('svg', {
    viewBox: '0 0 24 24',
    width: size,
    height: size,
    color,
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': labeled ? undefined : true,
    role: labeled ? 'img' : undefined,
    ...props,
    children,
  })
}
