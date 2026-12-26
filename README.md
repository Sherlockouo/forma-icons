# Forma Icons

Original, round-ended icons for small interfaces. Each drawing fits a 24 × 24 grid with a 3.2-unit stroke. Ink follows the text color.

## Browse and copy

[Download the source](https://github.com/Sherlockouo/forma-icons/archive/refs/heads/main.zip), unzip it and open `index.html`. Search by name, preview at 16–48 px, select SVG or React TSX, then choose an icon to copy it. If the browser blocks the clipboard, the source appears in a text area for manual copying. The preview works offline with no build step.

## Use an icon

**SVG** · Copy a file from [icons](icons) or inline its markup in HTML to inherit `currentColor`. An image loaded with `<img>` has its own color context.

**React** · Copy [Heart.tsx](react/Heart.tsx) into your project. Each module is independent and uses the automatic JSX runtime. Alternatively copy [react](react) to import multiple components through the barrel.

```tsx
import { Heart } from './Heart'

<button aria-label="Save"><Heart size={20} /></button>
<Heart size={32} color="#d34728" aria-label="Favorite" />
```

Default size is 24. Use `size` for both dimensions or pass standard SVG props such as `className`, `strokeWidth`, `style` or `width`. Components default to decorative and become images when labeled with `aria-label` or `aria-labelledby`. Optical corrections on individual details use fixed widths. TSX requires React and its type declarations. No icon package or font installation is needed.

## Maintain the library

Use Node.js 22 or 24. Run `npm ci`, edit the original SVGs, run `npm run build`, then `npm test`. Verification checks the SVG subset, raster duplicates, empty drawings, generated sources, TypeScript and search and clipboard behavior. See [contributing](CONTRIBUTING.md) for drawing and review criteria.

## License

[MIT](LICENSE). Retain the copyright and permission notice when redistributing the icons or generated code.
