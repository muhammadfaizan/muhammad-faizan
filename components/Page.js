import Head from 'next/head'
import Link from 'next/link'
import { PERSON } from '../lib/site'
import Nav from './Nav'

// Shared shell for the inner pages: own title, description, canonical and structured data.
export default function Page({ site, path, title, description, crumb, heading, lede, schema, image, children }) {
  const url = `${site}${path}`
  const ogImage = `${site}${image || '/og.png'}`
  const graph = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${site}/` },
        { '@type': 'ListItem', position: 2, name: crumb, item: url },
      ],
    },
    ...(schema ? [schema] : []),
  ]

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href={url} />
        <meta name="theme-color" content="#f1eee7" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={url} />
        <meta property="og:site_name" content={PERSON.name} />
        <meta property="og:image" content={ogImage} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content={ogImage} />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
      </Head>

      <Nav />

      <header className="phead">
        <p className="eyebrow mono"><Link href="/">{PERSON.name}</Link><span aria-hidden="true">/</span><span>{crumb}</span></p>
        <h1 className="ptitle">{heading}</h1>
        <p className="lede">{lede}</p>
      </header>

      <main>{children}</main>

      <footer className="dark foot" aria-labelledby="contact-h">
        <div className="shead">
          <h2 id="contact-h">Tell me what you need.</h2>
          <span className="mono">Contact</span>
        </div>
        <a className="mailto" href={`mailto:${PERSON.email}`}>{PERSON.email}</a>
        <div className="footrow mono">
          <span>{PERSON.name} · Karachi, Pakistan</span>
          <span><Link href="/services/ai-agent-development">Agent development</Link> · <Link href="/services/corporate-ai-training">AI training</Link> · <Link href="/work">Work</Link> · <Link href="/book">Book</Link></span>
          <span><a href={PERSON.github}>GitHub</a> · <a href={PERSON.linkedin}>LinkedIn</a></span>
        </div>
      </footer>
    </>
  )
}
