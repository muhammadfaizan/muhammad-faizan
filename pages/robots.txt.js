import { SITE_URL } from '../lib/site'

export async function getServerSideProps({ res, req }) {
  const host = req.headers['x-forwarded-host'] || req.headers.host
  const proto = req.headers['x-forwarded-proto'] || 'https'
  const base = host ? `${proto}://${host}` : SITE_URL
  res.setHeader('Content-Type', 'text/plain')
  res.setHeader('Cache-Control', 'public, max-age=3600')
  res.write(`User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`)
  res.end()
  return { props: {} }
}

export default function Robots() { return null }
