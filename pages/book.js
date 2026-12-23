import Page from '../components/Page'
import { SITE_URL, PERSON, BOOK, ORDER } from '../lib/site'

export default function Book({ site }) {
  const text = encodeURIComponent(`Hello, I would like to order ${BOOK.title}. Number of copies: 1. Delivery address:`)
  const mail = `mailto:${PERSON.email}?subject=${encodeURIComponent(`Order: ${BOOK.title}`)}`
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
        offers: [
          { '@type': 'Offer', price: BOOK.pricePK, priceCurrency: 'PKR', eligibleRegion: { '@type': 'Country', name: 'PK' }, url: `${site}/book`, itemCondition: 'https://schema.org/NewCondition' },
          { '@type': 'Offer', price: BOOK.price, priceCurrency: 'USD', url: `${site}/book`, itemCondition: 'https://schema.org/NewCondition' },
        ],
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
            <p className="tags mono">ISBN {BOOK.isbn}</p>
          </div>
          <aside className="card" aria-labelledby="buy-h">
            <p className="mono">Paperback · {BOOK.pages} pages</p>
            <h3 id="buy-h">Order a copy</h3>
            <p className="price">{BOOK.priceLabelPK}</p>
            <p className="mono">{BOOK.priceLabel} elsewhere</p>
            <p>Message me with your name, delivery address and number of copies. I reply with delivery options, the total and how to pay.</p>
            <a className="btn" href={`${ORDER.whatsapp}?text=${text}`}>Order on WhatsApp</a>
            <p className="contact">Or call <a href={`tel:${ORDER.tel}`}>{ORDER.phone}</a> · <a href={mail}>email instead</a></p>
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
