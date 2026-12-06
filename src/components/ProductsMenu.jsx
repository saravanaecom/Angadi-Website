import FREE_BILLING_PAGES from '../data/freeBillingPages.json'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronRight, Gift, Store, Receipt, Monitor, Smartphone, Building2, Package } from 'lucide-react'
import { CATEGORIES, PRODUCT_COUNT, itemPath } from '../data/products/catalog'

const FREE_ICONS = [Store, Receipt, Monitor, Smartphone, Building2]
const FREE_MENU_DESCRIPTIONS = {
  'free-retail-billing-software': ['Manage retail bills and stock.', 'Online, offline or mobile billing.'],
  'free-gst-billing-software': ['Create GST bills and track taxes.', 'Keep sales records organized.'],
  'free-billing-software-for-pc': ['Simple desktop billing for shops.', 'Explore free and paid plans.'],
  'free-mobile-billing-software': ['Manage billing on your phone.', 'Mobile plans at ₹49/month.'],
  'free-billing-software-for-small-business': ['Easy billing for small businesses.', 'Manage invoices, sales and stock.'],
}
const MENU_CATEGORIES = [...CATEGORIES, { id: 'free-billing', title: 'Free Billing Software', icon: Gift, items: FREE_BILLING_PAGES.map((p, i) => ({ ...p, icon: FREE_ICONS[i], to: `/${p.slug}`, menuLines: FREE_MENU_DESCRIPTIONS[p.slug] })) }]

function Item({ p, compact }) {
  const body = (
    <>
      <span className="mega__ic"><p.icon size={compact ? 17 : 20} strokeWidth={1.9} aria-hidden="true" /></span>
      <span className="mega__txt"><b>{p.short}</b>{!compact && <small>{p.menuLines ? <>{p.menuLines[0]}<br />{p.menuLines[1]}</> : p.blurb}</small>}</span>
    </>
  )
  return <Link to={p.to || itemPath(p)} className="mega__item">{body}</Link>
}

// Desktop mega menu: categories on the left, shop types of the hovered category on the right.
// Rendered outside the clipped navbar, so it is positioned against the whole header.
export function MegaMenu({ open, onEnter, onLeave, onClose }) {
  const [active, setActive] = useState(CATEGORIES[0].id)
  const cat = MENU_CATEGORIES.find((c) => c.id === active)
  return (
    <div
      id="mega-products"
      className={`mega${open ? ' is-open' : ''}`}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onFocus={onEnter}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) onLeave() }}
      onKeyDown={(e) => { if (e.key === 'Escape') onClose() }}
    >
      <div className="mega__cats" role="tablist" aria-label="Product categories">
        {MENU_CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            role="tab"
            aria-selected={c.id === active}
            className={`mega__cat${c.id === active ? ' is-active' : ''}`}
            onMouseEnter={() => setActive(c.id)}
            onFocus={() => setActive(c.id)}
            onClick={() => setActive(c.id)}
          >
            <c.icon size={18} aria-hidden="true" /> {c.title} <ChevronRight size={16} aria-hidden="true" />
          </button>
        ))}
      </div>
      <div className="mega__list" role="tabpanel">
        {cat.items.map((p) => <Item key={p.slug} p={p} />)}
      </div>
      <div className="mega__foot">
        <span>{PRODUCT_COUNT}+ industry-specific solutions</span>
        <Link to="/products">View all <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
    </div>
  )
}

// Mobile menu: one collapsible block per category
export function MobileProducts() {
  const [expanded, setExpanded] = useState(false)
  return (
    <details className="nav__mobile-products" onToggle={(event) => setExpanded(event.currentTarget.open)}>
      <summary className="nav__link"><Package size={22} strokeWidth={1.7} aria-hidden="true" /> Products</summary>
      {expanded && <div className="nav__sub">
      {MENU_CATEGORIES.map((c) => (
        <details key={c.id}>
          <summary><c.icon size={18} aria-hidden="true" /> {c.title}</summary>
          <div className="nav__sub-list">{c.items.map((p) => <Item key={p.slug} p={p} compact />)}</div>
        </details>
      ))}
      <Link to="/products" className="nav__sub-all">View all products <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>}
    </details>
  )
}
