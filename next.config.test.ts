import config from './next.config'

test('old works and posts links redirect home', async () => {
  const redirects = await config.redirects!()
  expect(redirects).toContainEqual({
    source: '/works/:path*',
    destination: '/',
    permanent: true
  })
  expect(redirects).toContainEqual({
    source: '/posts/:path*',
    destination: '/',
    permanent: true
  })
})

test('the Kanotes landing moves to kanotes.leph.dev, the privacy policy path stays', async () => {
  const redirects = await config.redirects!()
  const fromPortfolio = redirects.find(
    r => r.source === '/apps/kanotes' && r.destination.startsWith('https://')
  )
  expect(fromPortfolio?.destination).toBe('https://kanotes.leph.dev')
  expect(fromPortfolio?.permanent).toBe(true)
  expect(redirects.some(r => r.source.startsWith('/apps/kanotes/'))).toBe(false)
})

test('kanotes.leph.dev serves the landing at / and the privacy policy at /privacy', async () => {
  const rewrites = await config.rewrites!()
  const list = (Array.isArray(rewrites) ? rewrites : rewrites.beforeFiles) ?? []
  const onKanotes = (source: string) =>
    list.find(
      r =>
        r.source === source &&
        r.has?.some(h => h.type === 'host' && h.value === 'kanotes.leph.dev')
    )?.destination
  expect(onKanotes('/')).toBe('/apps/kanotes')
  expect(onKanotes('/privacy')).toBe('/apps/kanotes/privacy')
})
