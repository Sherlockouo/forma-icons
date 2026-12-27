import { name, version } from '../packages/forma-icons-react/package.json'

export const packageFile = name + '-' + version + '.tgz'
export const installCommand = 'npm install ./' + packageFile

export function importIcons(ids: string[]) {
  return `import { ${ids.join(', ')} } from '${name}'`
}

export function iconJsx(
  id: string,
  { size, color, stroke }: { size: number; color: string; stroke?: number },
) {
  const props = [
    `size={${size}}`,
    color !== 'currentColor' && `color="${color}"`,
    stroke != null && `strokeWidth={${stroke}}`,
  ].filter(Boolean)
  return `<${id} ${props.join(' ')} />`
}
