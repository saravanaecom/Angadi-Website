import HERO_CONTENT from '../data/products/heroContent.json'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import DownloadLink from '../components/DownloadLink'
import DemoRequestDialog from '../components/DemoRequestDialog'
import { ArrowRight, Plus, ListChecks, Award, Store, Headphones } from 'lucide-react'
import Seo from '../components/Seo'
import StatStrip from '../components/StatStrip'
import PricingCards from '../components/PricingCards'
import { heroSrc, heroSrcSet } from '../data/heroSlides'
import PAGE_IMAGES from '../data/products/pageImages.json'
import { HARDWARE } from '../data/supermarketPage'
import { productPath } from '../data/products/catalog'
import { PHONE, PHONE_DISPLAY, PHONE_LINK, SITE_URL } from '../data/site'
import '../styles/product-page.css'

const DEVICE_SIZES = '(min-width: 1024px) 560px, calc(100vw - 48px)'

function CtaButtons({ onDemo }) {
  return <div className="pp-btns">
    <DownloadLink className="pp-btn pp-btn--lime">Free Trial <ArrowRight size={18} aria-hidden="true" /></DownloadLink>
    <button type="button" className="pp-btn pp-btn--wa" onClick={onDemo}>Book Free Demo</button>
  </div>
}

// Decorative phone with a mini sales chart (numbers are illustrative)
function PhoneMock({ label, amount, foot, bars }) {
  return (
    <div className="pp-phone" aria-hidden="true">
      <small>{label}</small>
      <b>{amount}</b>
      <div className="pp-bars">{bars.map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div>
      <small>{foot}</small>
    </div>
  )
}

function DeviceImage({ image, src, alt, eager }) {
  return (
    <img
      src={src || heroSrc(image, 1200)}
      srcSet={src ? undefined : heroSrcSet(image)}
      sizes={DEVICE_SIZES}
      width="1200"
      height="800"
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : 'low'}
      decoding="async"
    />
  )
}

function buildJsonLd(p, path, description, count) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: `Angadi ${p.h1}`,
        applicationCategory: 'BusinessApplication',
        applicationSubCategory: 'Point of Sale',
        operatingSystem: p.operatingSystem || 'Windows, macOS, Web, Android, iOS',
        url: SITE_URL + path,
        description,
        areaServed: p.areaServed || 'India',
        featureList: p.groups.flatMap((g) => g.items.map(([, t]) => t)),
        ...(p.offer === null ? {} : { offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR', description: '14-day free trial' } }),
        publisher: { '@type': 'Organization', name: 'Angadi', url: SITE_URL, telephone: `+91${PHONE}` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL + '/' },
          { '@type': 'ListItem', position: 2, name: 'Products', item: SITE_URL + '/products' },
          { '@type': 'ListItem', position: 3, name: p.h1, item: SITE_URL + path },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: p.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
    ],
  }
}

// One template for every shop-type page under /products/<slug> (layout: hero, 3 feature groups, hardware, FAQ, CTA)
export default function ProductPage({ product }) {
  const p = { ...product, ...HERO_CONTENT[product.slug] }
  const [demoOpen, setDemoOpen] = useState(false)
  const pageImages = PAGE_IMAGES[p.slug]
  const path = productPath(p.slug)
  const count = p.groups.reduce((n, g) => n + g.items.length, 0)
  const stats = [
    [ListChecks, `${count}+`, 'Features'],
    [Award, '17+', 'Years'],
    [Store, '10,000+', 'Shops'],
    [Headphones, '24×7', 'Tamil Support'],
  ]
  return (
    <>
      <Seo title={p.title} description={p.description} path={path} jsonLd={buildJsonLd(p, path, p.description, count)} />

      <section className="pp-hero pp-hero--compact">
        <div className="container pp-hero__in">
          <div>
            <nav aria-label="Breadcrumb">
              <ol className="pp-crumb">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/products">Products</Link></li>
                <li aria-current="page">{p.h1}</li>
              </ol>
            </nav>
            <p className="pp-pill">{p.pill}</p>
            <h1>{p.h1} <em>{p.h1em}</em></h1>
            <p className="pp-hero__text">{p.heroText}</p>
            {p.heroSecondaryText && <p className="pp-hero__text">{p.heroSecondaryText}</p>}
            <CtaButtons onDemo={() => setDemoOpen(true)} />
            {p.showStats !== false && <StatStrip stats={stats} />}
          </div>
          <div className="pp-dev pp-dev--hero">
            <div className="pp-lap"><DeviceImage image={p.hero.image} src={pageImages?.hero} alt={p.hero.alt} eager /></div>
            <i className="pp-lap__base" aria-hidden="true" />
          </div>
        </div>
      </section>

      {demoOpen && <DemoRequestDialog onClose={() => setDemoOpen(false)} />}

      {p.groups.map((g, k) => (
        <section key={g.id} id={g.id} className={`pp-sec${k % 2 ? ' pp-sec--alt' : ''} pp-sec--compact`} aria-labelledby={`${g.id}-title`}>
          <div className={`container pp-sec__in${k % 2 ? ' pp-sec__in--rev' : ''}`}>
            <div className={`pp-dev${k === 1 ? ' pp-dev--mon' : ''}`}>
              {k === 1 ? (
                <>
                  <div className="pp-mon"><DeviceImage image={g.image} src={pageImages?.groups[k]} alt={g.alt} /></div>
                  <i className="pp-mon__stand" aria-hidden="true" />
                </>
              ) : (
                <>
                  <div className="pp-lap"><DeviceImage image={g.image} src={pageImages?.groups[k]} alt={g.alt} /></div>
                  <i className="pp-lap__base" aria-hidden="true" />
                </>
              )}
              {g.phone && <PhoneMock label="Today's Sales" amount="₹48,250" foot="Profit ₹9,640" bars={[40, 65, 50, 80, 70, 95, 60]} />}
            </div>
            <div>
              <span className="pp-num" data-n={`0${k + 1}`} aria-hidden="true" />
              <p className="pp-eyebrow">{g.tag}</p>
              <h2 id={`${g.id}-title`}>{g.title}</h2>
              <p className="pp-intro">{g.intro}</p>
              <ul className="pp-list">
                {g.items.map(([Icon, t, d]) => (
                  <li key={t}>
                    <span className="pp-list__ic"><Icon size={18} aria-hidden="true" /></span>
                    <div><h3>{t}</h3><p>{d}</p></div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ))}

      {p.showHardware !== false && <section className="pp-hw pp-hw--compact" aria-labelledby="hw-title">
        <div className="container">
          <div className="pp-head">
            <p className="pp-eyebrow">Hardware Ready</p>
            <h2 id="hw-title">Plug in your counter hardware</h2>
          </div>
          <ul className="pp-hw__list">
            {HARDWARE.map(([Icon, name]) => (
              <li key={name}><span><Icon size={26} strokeWidth={1.8} aria-hidden="true" /></span>{name}</li>
            ))}
          </ul>
        </div>
      </section>}

      <PricingCards />

      <section className="pp-faq" aria-labelledby="faq-title">
        <div className="container">
          <div className="pp-head">
            <p className="pp-eyebrow">FAQ</p>
            <h2 id="faq-title">Questions {p.who} owners ask us</h2>
          </div>
          <div className="pp-faq__list">
            {p.faqs.map(([q, a], i) => (
              <details key={q} className="pp-faq__item" open={i === 0}>
                <summary>{q}<i aria-hidden="true"><Plus size={18} /></i></summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
          <p className="pp-faq__more">Still not sure? Call <a href={PHONE_LINK}>{PHONE_DISPLAY}</a>, our team will explain in Tamil.</p>
        </div>
      </section>

      <section className="pp-cta" aria-labelledby="cta-title">
        <div className="container">
          <div className="pp-cta__box">
            <div>
              <h2 id="cta-title">{p.cta}</h2>
              <p>{p.ctaText || 'Free installation, free training and 14 days free trial. No credit card needed.'}</p>
            </div>
            <CtaButtons onDemo={() => setDemoOpen(true)} />
          </div>
        </div>
      </section>
    </>
  )
}
