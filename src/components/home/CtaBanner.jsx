import { Link } from 'react-router-dom'
import DownloadLink from '../DownloadLink'
import { ArrowRight, Settings, Headphones, IndianRupee, ShieldCheck } from 'lucide-react'

const PERKS = [
  [Settings, 'Quick Setup in Minutes'],
  [Headphones, 'Dedicated Indian Support'],
  [IndianRupee, 'Affordable Plans'],
  [ShieldCheck, 'Secure & Reliable'],
]

export default function CtaBanner() {
  return (
    <section className="section cta" aria-labelledby="cta-title">
      <div className="container cta__inner">
        <div>
          <h2 id="cta-title" className="section__title">Simplify Your Business Billing with Angadi</h2>
          <p className="section__sub">
            Make billing, invoicing and inventory management easier with Angadi. Explore online, offline and mobile billing solutions for your business.
          </p>
          <div className="btn-row">
            <DownloadLink className="btn btn--primary btn--lg">
              Start Free – Lifetime Free <ArrowRight size={18} />
            </DownloadLink>
            <Link to="/contact-us" className="btn btn--outline btn--lg">Contact Us</Link>
          </div>
        </div>
        <ul className="perks">
          {PERKS.map(([Icon, label]) => (
            <li key={label}>
              <Icon size={34} strokeWidth={1.6} aria-hidden="true" />
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
