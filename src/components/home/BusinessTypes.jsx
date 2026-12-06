import { Link } from 'react-router-dom'
import { Store, ShoppingCart, ShoppingBasket, Warehouse, ChevronRight } from 'lucide-react'
import { productPath } from '../../data/products/catalog'
import '../../styles/home-content.css'

const TYPES = [
  [Store, 'Retail', 'retail', productPath('retail-shop-billing-software'), 'Manage product billing, customer invoices, sales and stock for retail shops.'],
  [ShoppingCart, 'Supermarket', 'supermarket', productPath('supermarket-billing-software'), 'Handle barcode-based billing, product management and inventory tracking.'],
  [ShoppingBasket, 'Grocery', 'grocery', productPath('grocery-billing-software'), 'Manage customer billing, sales transactions and business reports.'],
  [Warehouse, 'Wholesale', 'wholesale', '/products', 'Manage invoices, purchases, suppliers and inventory for wholesale operations.'],
]

export default function BusinessTypes() {
  return (
    <section className="section" aria-labelledby="types-title">
      <div className="container">
        <div className="section__head">
          <h2 id="types-title" className="section__title">Billing Software for Different Business Types</h2>
          <Link to="/products" className="link-more">View All <ChevronRight size={16} /></Link>
        </div>
        <p className="section__sub">Angadi supports billing and inventory management needs across different business categories.</p>
        <ul className="business-photos">
          {TYPES.map(([Icon, label, photo, to, description]) => (
            <li key={label}>
              <Link to={to} className="business-photos__card">
                <div className={`business-photos__image business-photos__image--${photo}`} aria-hidden="true" />
                <div className="business-photos__label"><Icon size={24} aria-hidden="true" /><h3>{label} Billing Software</h3></div>
                <p>{description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
