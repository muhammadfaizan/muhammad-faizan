# Muhammad Faizan — personal site

Next.js site for [muhammadfaizan](https://github.com/muhammadfaizan). Home, two service pages and a work page.
No UI framework; Next, React, Vercel Analytics and two self-hosted typefaces.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Structure

| Path | What it is |
|---|---|
| `pages/index.js` | The page, its metadata and its structured data |
| `lib/site.js` | Name, links and the agent's questions and answers — edit content here |
| `components/AgentConsole.js` | The "ask the agent" panel |
| `components/ScanTerminal.js` | The dependency-scan demo that plays on scroll |
| `components/HeroSplit.js` | The panel that sweeps across the headline on scroll |
| `pages/sitemap.xml.js`, `pages/robots.txt.js` | Generated per request from the live host |

## SEO

Canonical, Open Graph and structured-data URLs come from `lib/site.js`, which resolves in
this order:

1. `NEXT_PUBLIC_SITE_URL` — set this in the Vercel dashboard when a custom domain goes live.
2. `https://intro-muhammad-faizan.vercel.app` — the current production site.

Structured data on the page: `Person`, `WebSite` and `FAQPage`. The FAQ entries are the
agent's five questions, which are in the markup whether or not JavaScript runs.

After deploying, submit `/sitemap.xml` in Google Search Console and check the page with the
Rich Results Test.

## Accessibility and motion

One `h1`, one landmark per region, visible focus rings, and every animation (the headline
sweep, the scan demo, the typing, the ticker) stops under `prefers-reduced-motion: reduce`.
