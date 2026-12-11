import { Link, useLocation } from 'react-router-dom'
import FREE_BILLING_PAGES from '../data/freeBillingPages.json'
import { RETAIL_PRODUCTS } from '../data/products/retail'
import { Phone, MessageCircle, Mail } from 'lucide-react'
import Logo from './Logo'
import { LEGAL_LINKS } from '../data/legal'
import { NAV_LINKS, PHONE_DISPLAY, PHONE_LINK, WHATSAPP_LINK, EMAIL, EMAIL_LINK } from '../data/site'

export default function Footer() {
  const { pathname } = useLocation()
  return (
    <footer className="footer">
      <div className={`container footer__grid${pathname === '/' ? ' footer__grid--home' : ''}`}>
        <div>
          <Logo full />
          <p className="footer__about">
            Fast, easy and reliable billing software for retail shops, supermarkets, restaurants,
            wholesale and more. Made in India.
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="footer__title">Quick Links</h2>
          <ul className="footer__links">
            {NAV_LINKS.map((link) => (
              <li key={link.to}><Link to={link.to}>{link.label}</Link></li>
            ))}
          </ul>
        </nav>

      {pathname === '/' && <>
        <nav className="footer__product-group" aria-label="Free Billing Software">
          <h2 className="footer__title">Free Billing Software</h2>
          <ul className="footer__links">
            {FREE_BILLING_PAGES.map(page => <li key={page.slug}><Link to={`/${page.slug}`}>{page.short}</Link></li>)}
          </ul>
        </nav>
        <nav className="footer__product-group" aria-label="Retail Billing Software">
          <h2 className="footer__title"><Link to="/products#retail">Retail Billing Software</Link></h2>
          <ul className="footer__links">
            {RETAIL_PRODUCTS.map(product => <li key={product.slug}><Link to={`/products/${product.slug}`}>{product.short} Billing Software</Link></li>)}
          </ul>
        </nav>
      </>}

        <div>
          <h2 className="footer__title">Contact</h2>
          <ul className="footer__links">
            <li><a href={PHONE_LINK}><Phone size={16} /> +91 {PHONE_DISPLAY}</a></li>
            <li>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                <MessageCircle size={16} /> WhatsApp Us
              </a>
            </li>
            <li><a href={EMAIL_LINK}><Mail size={16} /> {EMAIL}</a></li>
          </ul>
        </div>
      </div>
      <div className="footer__bar">
        <div className="container footer__bar-in">
          <p>© {new Date().getFullYear()} Angadi Software Solutions. All rights reserved.</p>
          <nav aria-label="Legal">
            {LEGAL_LINKS.map((l) => <Link key={l.to} to={l.to}>{l.label}</Link>)}
          </nav>
        </div>
      </div>
    </footer>
  )
}
