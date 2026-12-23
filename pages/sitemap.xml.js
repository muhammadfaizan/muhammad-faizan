import { SITE_URL } from '../lib/site'

const PATHS = ['/', '/services/ai-agent-development', '/services/corporate-ai-training', '/work', '/book']

export async function getServerSideProps({ res }) {
  res.setHeader('Content-Type', 'application/xml')
  res.setHeader('Cache-Control', 'public, max-age=3600')
  res.write(
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    PATHS.map((p) => `  <url><loc>${SITE_URL}${p}</loc></url>\n`).join('') +
    `</urlset>\n`
  )
  res.end()
  return { props: {} }
}

export default function Sitemap() { return null }
