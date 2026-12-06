import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Seo from '../components/Seo'
import { CATEGORIES, PRODUCT_COUNT, productPath, itemPath } from '../data/products/catalog'
import { SITE_URL, WHATSAPP_LINK } from '../data/site'
import '../styles/product-page.css'
import '../styles/products.css'
import '../styles/home-content.css'

const CARD_PHOTOS = {
  'supermarket-billing-software': 'supermarket',
  'grocery-billing-software': 'grocery',
  'retail-shop-billing-software': 'retail',
}

const CARD_IMAGES = {
  'vegetable-fruit-billing-software': 'vegetable-fruits-billing-software',
  'garments-textile-billing-software': 'garments-textiles-billing-software',
  'footwear-billing-software': 'footwear-shop-billing-software',
  'mobile-computer-shop-billing-software': 'mobile-computer-billing-software',
  'spa-salon-billing-software': 'spa-salon-billing-software',
  'wholesale-billing-software': 'wholesale-billing-software',
  'fmcg-distributor-billing-software': 'fmcg-distributor-software',
  'pharma-distributor-billing-software': 'pharma-distributor-software',
  'warehouse-inventory-software': 'warehouse-inventory-software',
  'gst-billing-software': 'gst-billing-software',
  'e-invoice-e-way-bill-software': 'e-invoice-eway-bill-software',
  'quotation-invoice-software': 'quotation-invoice-software',
  'cloud-billing-software': 'cloud-billing-software',
  'web-billing-software': 'web-based-billing-software',
  'multi-branch-billing-software': 'multi-branch-billing-software',
  'android-billing-app': 'android-billing-app',
  'owner-mobile-app': 'owner-mobile-app',
  'van-sales-billing-app': 'van-sales-billing-app',
}

const DESCRIPTION = `Angadi billing software for ${PRODUCT_COUNT}+ business types: supermarket, grocery, textiles, footwear, mobile shop, salon, distribution, GST, cloud and mobile billing.`

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Angadi Billing Software Products',
  itemListElement: CATEGORIES.flatMap((c) => c.items.filter((p) => p.ready !== false))
    .map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: `${p.short} Billing Software`, url: SITE_URL + productPath(p.slug) })),
}

// /products: every shop type grouped by category
export default function Products() {
  return (
    <>
      <Seo title="Billing Software Products for Every Business" description={DESCRIPTION} path="/products" jsonLd={jsonLd} />
      <div id="all-products" className="prd-directory container">
        <h1>Explore All Billing Software</h1>
        <p>Find the right solution for your business from {PRODUCT_COUNT}+ products.</p>
        <nav className="prd-jump" aria-label="Product categories">
          {CATEGORIES.map((c) => <a key={c.id} href={`#${c.id}`}><c.icon size={18} aria-hidden="true" /> {c.title}</a>)}
        </nav>
      </div>

      {CATEGORIES.map((c) => (
        <section key={c.id} id={c.id} className="prd-cat" aria-labelledby={`${c.id}-title`}>
          <div className="container">
            <div className="prd-cat__head">
              <span className="prd-cat__ic"><c.icon size={24} aria-hidden="true" /></span>
              <h2 id={`${c.id}-title`}>{c.title}</h2>
              <span className="prd-cat__count">{c.items.length}</span>
            </div>
            <ul className="prd-grid">
              {c.items.map((p) => {
                const body = (
                  <>
                    {CARD_PHOTOS[p.slug] ? (
                      <div className={`prd-card__image business-photos__image business-photos__image--${CARD_PHOTOS[p.slug]}`} aria-hidden="true" />
                    ) : (
                      <img className="prd-card__image" src={`/images/business/${CARD_IMAGES[p.slug]}.webp`} alt="" loading="lazy" decoding="async" width="720" height="480" />
                    )}
                    <div className="prd-card__label">
                      <p.icon size={24} strokeWidth={1.9} aria-hidden="true" />
                      <h3>{p.short}</h3>
                    </div>
                    <p>{p.blurb}</p>
                  </>
                )
                return (
                  <li key={p.slug}>
                    <Link to={itemPath(p)} className="prd-card">{body}</Link>
                  </li>
                )
              })}
            </ul>
          </div>
        </section>
      ))}

      <section className="pp-cta" aria-labelledby="cta-title">
        <div className="container">
          <div className="pp-cta__box">
            <div>
              <h2 id="cta-title">Not sure which one fits your shop?</h2>
              <p>Tell us about your business and we will set up the right Angadi for you. Free demo, free installation.</p>
            </div>
            <div className="pp-btns">
              <Link to="/contact-us" className="pp-btn pp-btn--lime">Book Free Demo <ArrowRight size={18} aria-hidden="true" /></Link>
              <a href={WHATSAPP_LINK} className="pp-btn pp-btn--wa" target="_blank" rel="noopener noreferrer">WhatsApp Us</a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
