import { SITE_URL } from '../lib/site'

export async function getServerSideProps({ res, req }) {
  const host = req.headers['x-forwarded-host'] || req.headers.host
  const proto = req.headers['x-forwarded-proto'] || 'https'
  const base = host ? `${proto}://${host}` : SITE_URL
  const today = new Date().toISOString().slice(0, 10)
  res.setHeader('Content-Type', 'application/xml')
  res.setHeader('Cache-Control', 'public, max-age=3600')
  res.write(
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    `  <url>\n    <loc>${base}/</loc>\n    <lastmod>${today}</lastmod>\n` +
    `    <changefreq>monthly</changefreq>\n    <priority>1.0</priority>\n  </url>\n` +
    `</urlset>\n`
  )
  res.end()
  return { props: {} }
}

export default function Sitemap() { return null }
