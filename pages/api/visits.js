import { COUNTER } from '../../lib/site'

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')

  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 2500)
  try {
    const url = `${COUNTER.endpoint}/${encodeURIComponent(COUNTER.namespace)}/${encodeURIComponent(COUNTER.key)}`
    const upstream = await fetch(url, { signal: controller.signal })
    if (!upstream.ok) throw new Error(`upstream ${upstream.status}`)
    const data = await upstream.json()
    const value = data ? Number(data.value) : NaN
    if (!Number.isFinite(value) || value <= 0) throw new Error('unexpected payload')
    return res.status(200).json({ value })
  } catch (err) {
    // The counter is decoration, never a reason to fail the page.
    return res.status(503).json({ error: 'counter unavailable' })
  } finally {
    clearTimeout(timeout)
  }
}
