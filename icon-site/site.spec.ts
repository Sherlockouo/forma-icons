import { test, expect } from '@playwright/test'
import { icons } from 'forma-icons-react/catalog'
import { AxeBuilder } from '@axe-core/playwright'
import { readFile } from 'node:fs/promises'

test('图标站按流程筛选、检索、收藏与键盘操作', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('.icons button')).toHaveCount(icons.length)
  await page.getByText('流程', { exact: true }).click()
  await page.getByRole('button', { name: /下单支付/ }).click()
  await expect(page.locator('.icons button')).toHaveCount(16)
  await page.keyboard.press('/')
  await page.keyboard.type('credit-card')
  await expect(page.locator('.icons button')).toHaveCount(1)
  await page.getByLabel('收藏当前图标').click()
  await page.reload()
  await page.getByLabel('我的收藏').click()
  await expect(page.locator('.icons button')).toHaveText(['CreditCard'])
  await page.getByLabel('收藏当前图标').click()
  await page.getByText('查看全部图标').click()
  await page.getByLabel('搜索图标').fill('不存在的图标')
  await expect(page.getByText('没有匹配的图标')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.locator('.icons button')).toHaveCount(icons.length)
})

test('自定义参数在链接、SVG、TSX 中一致，保留原图标许可', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('/?icon=Bookmark')
  await page.getByLabel('蓝色').click()
  await page.getByRole('slider', { name: /尺寸/ }).press('ArrowRight')
  await page.getByRole('slider', { name: /线宽/ }).press('Home')
  await page.getByLabel('复制图标链接').click()
  await expect(page.getByText('链接 已复制')).toBeVisible()
  await page.goto(await page.evaluate(() => navigator.clipboard.readText()))
  const svg = page.locator('.right .picture>svg')
  await expect(svg).toHaveAttribute('width', '25')
  await expect(svg).toHaveAttribute('stroke-width', '1')
  await expect(svg).toHaveAttribute('color', '#2563eb')
  await page.getByText('复制 SVG', { exact: true }).click()
  await expect(page.getByText('SVG 已复制')).toBeVisible()
  const code = await page.evaluate(() => navigator.clipboard.readText())
  expect(code).toContain('MIT License')
  expect(code).toContain('stroke="#2563eb"')
  const download = page.waitForEvent('download')
  await page.getByLabel('下载 SVG').click()
  expect(await readFile(await (await download).path(), 'utf8')).toBe(code)
  await page.getByText('复制 React 组件').click()
  await expect(page.getByText('TSX 已复制')).toBeVisible()
  const react = await page.evaluate(() => navigator.clipboard.readText())
  for (const item of [
    'MIT License',
    'function Bookmark',
    'size = 25',
    'strokeWidth = 1',
    "color = '#2563eb'",
  ])
    expect(react).toContain(item)
  await page.getByText('重置').click()
  await expect(svg).toHaveAttribute('width', '24')
  await expect(svg).toHaveAttribute('color', 'currentColor')
})

test('窄屏预览、手动复制和屏幕宽度', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 750 })
  await page.goto('/')
  await page.getByText('筛选', { exact: true }).click()
  const dialog = page.getByRole('dialog')
  await dialog.getByRole('button', { name: /账号安全/ }).click()
  await page.locator('.icons button').first().click()
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { value: undefined }))
  await dialog.getByText('复制 React 组件').click()
  await expect(dialog.getByLabel('手动复制')).toHaveValue(/export function User\(/)
  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)
  for (const width of [320, 390, 768, 980, 981, 1024, 1440]) {
    await page.setViewportSize({ width, height: 800 })
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
  }
})

test('明暗主题无障碍扫描', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('.icons button')).toHaveCount(icons.length)
  for (const dark of [false, true]) {
    if (dark) await page.getByLabel('切换深色').click()
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
  }
})

test('平台图标按名导入、样式、收藏批量导入与 npm 安装', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  const clipboard = () => page.evaluate(() => navigator.clipboard.readText())
  await page.goto('/')
  await page.getByRole('button', { name: /平台品牌/ }).click()
  await expect(page.locator('.icons button')).toHaveCount(120)
  await page.getByLabel('搜索图标').fill('微信')
  await page.getByRole('button', { name: 'WeChat 微信', exact: true }).click()
  await page.getByLabel('收藏当前图标').click()
  await page.getByRole('button', { name: /复制导入语句/ }).click()
  await expect.poll(clipboard).toBe("import { WeChat } from 'forma-icons-react'")
  await page.getByLabel('蓝色').click()
  await page.getByRole('button', { name: /复制 JSX 用法/ }).click()
  await expect.poll(clipboard).toBe('<WeChat size={24} color="#2563eb" />')
  await page.getByLabel('搜索图标').fill('github')
  await page.getByRole('button', { name: 'GitHub GitHub', exact: true }).click()
  await page.getByLabel('收藏当前图标').click()
  await page.getByText('复制 React 组件').click()
  await expect.poll(clipboard).toContain('export function GitHub(')
  await page.getByLabel('安装 React 包').click()
  await page.getByRole('button', { name: /复制批量导入语句/ }).click()
  await expect.poll(clipboard).toBe("import { WeChat, GitHub } from 'forma-icons-react'")
  expect((await new AxeBuilder({ page }).include('dialog').analyze()).violations).toEqual([])
  await page.getByRole('button', { name: /复制安装命令/ }).click()
  await expect.poll(clipboard).toBe('npm install forma-icons-react')
  await expect(page.getByRole('link', { name: 'npm 包' })).toHaveAttribute(
    'href',
    'https://www.npmjs.com/package/forma-icons-react',
  )
  await expect(page.getByRole('dialog')).not.toContainText('.tgz')
})

test('全部图标均在画布内，所有图形有可用的笔画', async ({ page }) => {
  const errors: string[] = []
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text())
  })
  await page.goto('/')
  const glyphs = page.locator('.icons button > svg:first-child')
  await expect(glyphs).toHaveCount(icons.length)
  const invalid = await glyphs.evaluateAll((nodes) =>
    nodes
      .filter((node) => {
        const svg = node as SVGSVGElement
        const { x, y, width, height } = svg.getBBox()
        const margin = Number(svg.getAttribute('stroke-width')) / 2
        return (
          svg.getAttribute('aria-hidden') !== 'true' ||
          svg.getAttribute('viewBox') !== '0 0 24 24' ||
          Math.max(width, height) <= 0 ||
          Math.min(x, y, 24 - x - width, 24 - y - height) < margin - 0.01
        )
      })
      .map((el) => el.parentElement?.textContent),
  )
  expect(invalid).toEqual([])
  expect(errors).toEqual([])
})
