import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import '../styles/home-content.css'

export default function PricingCards() {
  return (
    <section className="section home-billing home-billing--plans" aria-labelledby="billing-plans-title">
      <div className="container">
        <h2 id="billing-plans-title" className="section__title">Flexible Billing Software Plans</h2>
        <p>Choose the billing plan that fits your business.</p>
        <ul className="home-plans">
          {[
            ['Lifetime Free Software', 'Offline Starter', null, 'Free', 'Lifetime free'],
            ['Offline Package', 'Desktop billing', '₹3,999', '₹1,999', 'onwards'],
            ['Online Package', 'Desktop + Mobile', '₹399', '₹199', '/month'],
            ['Mobile App', 'Mobile billing', '₹99', '₹49', '/month'],
          ].map(([name, detail, original, offer, unit]) => (
            <li key={name} className="home-plans__card">
              <h3>{name}</h3>
              <p>{detail}</p>
              <div className="home-plans__price">
                {original && <del aria-label={`Original price ${original}${unit === '/month' ? ' per month' : ' onwards'}`}>{original}</del>}
                <strong>{offer}</strong><small>{unit}</small>
              </div>
            </li>
          ))}
        </ul>
        <Link to="/pricing" className="btn btn--outline">View Plans &amp; Pricing <ArrowRight size={18} aria-hidden="true" /></Link>
      </div>
    </section>
  )
}

