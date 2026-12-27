# Forma Icons

[**Browse Forma Icons**](https://forma-icons-98qg.vercel.app) · [React package](https://github.com/Sherlockouo/forma-icons/releases/download/v0.2.0/forma-icons-react-0.2.0.tgz) · [SVG files](icons) · [React components](react)

560 rounded icons on a 24 × 24 grid, including 120 platform marks. Browse 17 categories and 31 workflows, search in Chinese or English, preview colors and strokes, and copy SVG, TSX or imports for your favorites.

[![Browse the platform collection](docs/forma-icons.png)](https://forma-icons-98qg.vercel.app/?icon=GitHub)

## Install

Install the versioned GitHub release in a React project.

```sh
npm install https://github.com/Sherlockouo/forma-icons/releases/download/v0.2.0/forma-icons-react-0.2.0.tgz
```

```tsx
import { Home, Search, GitHub, WeChat } from 'forma-icons-react'

export function Toolbar() {
  return (
    <nav>
      <a href="/" aria-label="Home"><Home size={20} /></a>
      <button type="button" aria-label="Search"><Search size={20} strokeWidth={2.5} /></button>
      <GitHub aria-label="GitHub" />
      <WeChat color="#07c160" aria-label="WeChat" />
    </nav>
  )
}
```

The ESM package supports tree shaking and direct entry points like `forma-icons-react/icons/Home`. Use `DynamicIcon` from `forma-icons-react/dynamic` for names supplied at runtime. Default size is 24px. Icons inherit text color and are decorative unless labeled. See [package usage](packages/forma-icons-react/README.md).

## Run the site

Use Node.js 22.17+ and npm from the repository root.

```sh
npm ci
npm run dev
```

The SVGs in [icons](icons) are the source for the generated, standalone [React modules](react). Edit the search catalog and regenerate with `npm run generate`. See [contributing](CONTRIBUTING.md).

```sh
npm run build
npm test
npm run test:package
npx playwright install chromium
npm run test:site
```

The build generates the installable package and the Vite website in `dist/`. Vercel uses the repository root and [vercel.json](vercel.json). Run `npm run preview` to check the production build locally. Favorites are stored in the browser.

## License

[MIT](LICENSE). Retain the copyright and permission notice when redistributing the icons or generated code. Platform marks are unofficial monochrome adaptations. Trademarks belong to their respective owners.
