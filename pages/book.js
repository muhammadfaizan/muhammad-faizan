import Page from '../components/Page'
import { SITE_URL, PERSON, BOOK } from '../lib/site'

export default function Book({ site }) {
  return (
    <Page
      site={site}
      path="/book"
      title={`${BOOK.title}: ${BOOK.subtitle} | Muhammad Faizan`}
      description={BOOK.description}
      image={BOOK.og}
      crumb="Book"
      heading={BOOK.title}
      lede={BOOK.subtitle}
      schema={{
        '@context': 'https://schema.org',
        '@type': 'Book',
        name: BOOK.title,
        alternativeName: `${BOOK.title}: ${BOOK.subtitle}`,
        description: BOOK.description,
        inLanguage: 'en',
        author: { '@type': 'Person', '@id': `${site}/#person`, name: PERSON.name },
        isPartOf: { '@type': 'BookSeries', name: BOOK.series },
        position: 1,
        isbn: BOOK.isbn,
        numberOfPages: BOOK.pages,
        bookFormat: 'https://schema.org/Paperback',
        image: `${site}${BOOK.cover}`,
        url: `${site}/book`,
      }}
    >
      <section aria-labelledby="about-h">
        <div className="shead"><h2 id="about-h">One year. Ordered by what kills you first.</h2><span className="mono">{BOOK.series}, Book 1</span></div>
        <div className="bookgrid">
          <img className="cover" src={BOOK.cover} width="1000" height="1304" alt={`Cover of ${BOOK.title} by ${PERSON.name}`} />
          <div className="bookcopy">
            {BOOK.intro.map((t) => <p key={t}>{t}</p>)}
            <p><strong>It is a workbook, not a lecture.</strong> {BOOK.workbook}</p>
            <p className="tags mono">{BOOK.facts}</p>
          </div>
          <aside className="card" aria-labelledby="buy-h">
            <p className="mono">Coming soon · Paperback · {BOOK.pages} pages</p>
            <h3 id="buy-h">By Muhammad Faizan</h3>
            <p>I wrote this book. The paperback is publishing soon, exclusively on Amazon KDP.</p>
            <p className="mono">ISBN {BOOK.isbn}</p>
          </aside>
        </div>
      </section>
      <section className="dark" aria-labelledby="inside-h">
        <div className="shead"><h2 id="inside-h">Inside.</h2><span className="mono">Contents</span></div>
        <ul className="inside">
          {BOOK.inside.map((t) => <li key={t}>{t}</li>)}
        </ul>
      </section>
    </Page>
  )
}

export async function getStaticProps() {
  return { props: { site: SITE_URL } }
}
