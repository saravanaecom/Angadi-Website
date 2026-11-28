import { Award, Users, Cloud, Smartphone, Headphones } from 'lucide-react'
import HeroPlatforms from './HeroPlatforms'

const ITEMS = [
  [Award, '18+ Years', 'KASSAPOS Experience', 'Built into ANGADI'],
  [Users, '10,000+', 'KASSAPOS Customers', 'Real Business Insights'],
  [Cloud, 'Cloud Offline &', 'Online Billing', 'Access Anywhere, Anytime'],
  [Smartphone, 'Owner', 'Mobile App', 'Business in Your Pocket'],
  [Headphones, 'Dedicated', 'Tamil Support', 'Quick & Reliable Help'],
]

// Dark green strip of 5 key features under the hero slider
export default function HeroHighlights() {
  return (
    <div className="container">
      <HeroPlatforms />
      <ul className="highlights">
        {ITEMS.map(([Icon, top, main, sub]) => (
          <li key={main}>
            <Icon size={28} aria-hidden="true" />
            <span>
              <b>{top}</b>
              <strong>{main}</strong>
              <small>{sub}</small>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
