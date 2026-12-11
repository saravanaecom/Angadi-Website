import DownloadLink from '../components/DownloadLink'
import HeroPlatforms from '../components/home/HeroPlatforms'
import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, X, Gift, Monitor, Cloud, Smartphone, Layers, Warehouse, ArrowRight, ShieldCheck, Building2, Package, Receipt, MessageCircle, ChartLine, Wallet, ShoppingCart } from 'lucide-react'
import Seo from '../components/Seo'
import { PRICING_OPTIONS, FREE_FEATURES, COMPARISON_FEATURES, getComparison } from '../data/pricing'
import '../styles/pricing.css'

const TAB_ICONS = [Gift, Monitor, Cloud, Smartphone, Layers, Warehouse]
const FREE_ICONS = [Building2, Package, ShoppingCart, Wallet, ShoppingCart, ChartLine, Monitor, MessageCircle]

function Included({ value }) {
  if (typeof value !== 'boolean') return <span>{value}</span>
  const Icon = value ? Check : X
  return <span className={`package-status ${value ? 'package-status--yes' : 'package-status--no'}`}><Icon size={18} aria-hidden="true" /><span className="package-sr-only">{value ? 'Included' : 'Not included'}</span></span>
}

function FreeEdition() {
  return <div className="free-package">
    <div className="free-package__intro">
      <span className="package-eyebrow">STARTER PACKAGE</span>
      <h2>Start for Free</h2>
      <p>Everything you need to start billing smarter.</p>
      <div className="free-package__price"><b className="free-package__amount">₹0</b><span>Free Edition</span></div>
      <Link to="/contact-us" className="package-button">Start Billing for Free <ArrowRight size={18} aria-hidden="true" /></Link>
    </div>
    <div className="free-package__features">{FREE_FEATURES.map(([title, text], i) => {
      const Icon = FREE_ICONS[i]
      return <article key={title}><Icon size={27} aria-hidden="true" /><div><h3>{title}</h3><p>{text}</p></div></article>
    })}</div>
    <ul className="package-assurances">{['No Credit Card Required', 'No Auto UPI Deduction', 'Install & Use Immediately'].map(text => <li key={text}><ShieldCheck size={22} aria-hidden="true" />{text}</li>)}</ul>
  </div>
}

function MobilePlanFeatures({ option, names, rows, bills }) {
  const [selected, setSelected] = useState(0)
  return <div className="mobile-plan">
    <div className="mobile-plan__selector" role="group" aria-label="Choose a plan">
      {names.map((name, index) => <button type="button" key={name} aria-pressed={selected === index} onClick={() => setSelected(index)}>{name}</button>)}
    </div>
    <section aria-label={`${names[selected]} package features`}>
      <header className="mobile-plan__summary"><h3>{names[selected]} Package</h3><p>{bills[selected]}{bills[selected].includes('/ day') ? ' bills' : ''}</p></header>
      <dl className="mobile-plan__features">{rows.map(([label, ...values]) => <div key={label} className={typeof values[selected] === 'boolean' ? 'mobile-plan__feature' : 'mobile-plan__feature mobile-plan__feature--detail'}>
        <dt>{label}</dt><dd><Included value={values[selected]} /></dd>
      </div>)}</dl>
      <Link to="/contact-us" className="package-button" aria-label={`Enquire about ${option.title} ${names[selected]}`}>Enquire About {names[selected]} <ArrowRight size={16} aria-hidden="true" /></Link>
    </section>
  </div>
}

function Comparison({ option }) {
  const { names, rows } = getComparison(option.id)
  const bills = rows.find(([label]) => label === 'Bills').slice(1)
  return <div className="package-comparison">
    <div className={option.id === 'online' ? 'package-online-heading' : undefined}>
      <header className="package-panel__heading"><span className="package-eyebrow">PACKAGE COMPARISON</span><h2>{option.title}</h2><p>Choose the right package for your business.</p></header>
      {option.id === 'online' && <div className="package-online-platforms"><HeroPlatforms /></div>}
    </div>
    <MobilePlanFeatures key={option.id} option={option} names={names} rows={rows} bills={bills} />
    <div className={`package-summaries${names.length === 4 ? ' package-summaries--four' : ''}`}>
      {names.map((name, i) => <article key={name} className="package-summary">
        <h3>{name}</h3><p>{bills[i]}{bills[i].includes('/ day') ? ' bills' : ''}</p>
        <Link to="/contact-us" className="package-button" aria-label={`Enquire about ${option.title} ${name}`}>Enquire Now <ArrowRight size={16} aria-hidden="true" /></Link>
      </article>)}
    </div>
    {option.id === 'mobile' && <p className="package-note"><strong>Pro vs ProMax:</strong> Same features. Pro includes 15,000 bills/day; ProMax includes unlimited bills. Contact us for mobile user limits and pricing.</p>}
    <p className="package-scroll-hint">Compare all features below. Swipe sideways on smaller screens.</p>
    <div className="package-table-scroll" role="region" aria-label={`${option.title} feature comparison`} tabIndex={0}>
      <table className="package-table"><caption>{option.title} — package inclusions</caption>
        <thead><tr><th scope="col">Feature</th>{names.map(name => <th scope="col" key={name}>{name}</th>)}</tr></thead>
        <tbody>{rows.map(([label, ...values]) => <tr key={label}><th scope="row">{label}</th>{values.map((value, i) => <td key={names[i]}><Included value={value} /></td>)}</tr>)}</tbody>
      </table>
    </div>
    <div className="package-legend"><span><Included value={true} /> Included</span><span><Included value={false} /> Not included</span></div>
  </div>
}

function Hybrid() {
  return <div className="hybrid-package">
    <header className="package-panel__heading"><span className="package-eyebrow">ALL PRO FEATURES INCLUDED</span><h2>Angadi Hybrid</h2><p>Offline power. Online flexibility. Cloud connectivity.</p></header>
    <div className="hybrid-package__source"><Monitor size={44} aria-hidden="true" /><h3>Offline + Online System</h3><p>Your desktop workflow, connected to the cloud.</p></div>
    <div className="hybrid-package__cloud"><Cloud size={32} aria-hidden="true" /><strong>Cloud Connectivity</strong></div>
    <div className="hybrid-package__connections">
      <article><Monitor size={36} aria-hidden="true" /><h3>Web Browser Access</h3><p>Works through the cloud online.</p></article>
      <article><Smartphone size={36} aria-hidden="true" /><h3>2 Mobile Users</h3><p>Works through the cloud online.</p></article>
    </div>
    <p className="hybrid-package__included"><Check size={22} aria-hidden="true" /> All Pro package features included</p>
    <ul className="hybrid-package__features" aria-label="Included Pro features">
      {COMPARISON_FEATURES.filter(([, , , value]) => value !== false).map(([label, , , value]) => <li key={label}>
        <Check size={18} aria-hidden="true" />
        <span>{label}{typeof value === 'string' && <small>{value}</small>}</span>
      </li>)}
    </ul>
    <div className="hybrid-package__offer"><span className="package-eyebrow">EXCLUSIVE LAUNCH OFFER</span><p>Additional <strong>1 Computer + 1 Mobile User</strong> — <strong>FREE</strong></p></div>
    <Link to="/contact-us" className="package-button">Enquire About Hybrid <ArrowRight size={18} aria-hidden="true" /></Link>
  </div>
}

function Ultimate() {
  return <div className="ultimate-package">
    <header className="package-panel__heading"><span className="package-eyebrow">ANGADI ULTIMATE</span><h2>One Central Warehouse. Every Branch Connected.</h2><p>Manage products, purchases and stock centrally, with offline and online billing at every branch.</p></header>
    <section className="ultimate-warehouse" aria-labelledby="ultimate-warehouse-title">
      <Warehouse size={42} aria-hidden="true" /><h3 id="ultimate-warehouse-title">Central Warehouse</h3>
      <p>One place to manage stock and supply every branch.</p>
      <ul>{['Product Creation', 'Purchase Entry', 'Stock Transfer', 'Barcode Printing'].map(label => <li key={label}><Check size={17} aria-hidden="true" />{label}</li>)}</ul>
    </section>
    <div className="ultimate-connection"><Cloud size={22} aria-hidden="true" /><span>Centralized Stock &amp; Branch Connectivity</span></div>
    <div className="ultimate-branches">{[1, 2, 3].map(branch => <article key={branch}>
      <Building2 size={28} aria-hidden="true" /><h3>Branch {branch}</h3><strong>Offline &amp; Online</strong><p>Receive stock, create bills and track branch sales.</p>
    </article>)}</div>
    <p className="ultimate-sync">Keep billing even without internet. Branch data syncs with the central system when the connection returns.</p>
    <section className="ultimate-pro" aria-labelledby="ultimate-pro-title">
      <h3 id="ultimate-pro-title">Pro Features</h3><p>Powerful billing and inventory tools for your growing business.</p>
      <ul className="hybrid-package__features">{COMPARISON_FEATURES.filter(([, , , value]) => value !== false).map(([label, , , value]) => <li key={label}><Check size={18} aria-hidden="true" /><span>{label}{typeof value === 'string' && <small>{value}</small>}</span></li>)}</ul>
    </section>
    <Link to="/contact-us" className="package-button">Book an ULTIMATE Demo <ArrowRight size={18} aria-hidden="true" /></Link>
  </div>
}

export default function Pricing() {
  const [active, setActive] = useState('free')
  const tabs = useRef([])
  const option = PRICING_OPTIONS.find(item => item.id === active)
  function navigateTabs(event, i) {
    let next
    if (event.key === 'ArrowRight') next = (i + 1) % PRICING_OPTIONS.length
    if (event.key === 'ArrowLeft') next = (i + PRICING_OPTIONS.length - 1) % PRICING_OPTIONS.length
    if (event.key === 'Home') next = 0
    if (event.key === 'End') next = PRICING_OPTIONS.length - 1
    if (next === undefined) return
    event.preventDefault()
    setActive(PRICING_OPTIONS[next].id)
    tabs.current[next]?.focus()
  }
  return <>
    <Seo title="Pricing Plans — Free, Offline, Online & Mobile" description="Compare Angadi Free Edition, Offline Software, Online 360, Mobile App and Hybrid packages. Explore Angadi Ultimate for multi-branch and warehouse software." path="/pricing" />
    <div className="pricing-page"><div className="container">
      <header className="pricing-heading"><p>ANGADI PRICING</p><h1>Choose Your Angadi Plan</h1><span>Flexible billing options for every business.</span></header>
      <aside className="pricing-beta" aria-label="Beta version launch"><div><span className="pricing-beta__badge">BETA VERSION LAUNCH</span><h2>Meet the new Angadi Beta.</h2><p>Try the beta release and share your feedback with us.</p></div><DownloadLink className="package-button">Download for Windows <ArrowRight size={18} aria-hidden="true" /></DownloadLink></aside>
      <div className="package-tabs" role="tablist" aria-label="Billing software editions">{PRICING_OPTIONS.map((item, i) => {
        const Icon = TAB_ICONS[i]
        return <button key={item.id} ref={el => { tabs.current[i] = el }} id={`package-tab-${item.id}`} role="tab" type="button" aria-selected={active === item.id} aria-controls="package-panel" tabIndex={active === item.id ? 0 : -1} onClick={() => setActive(item.id)} onKeyDown={event => navigateTabs(event, i)}>
          <Icon size={20} aria-hidden="true" />
          <span><strong>{item.title}</strong><small>{item.subtitle}</small></span>
        </button>
      })}</div>
      <section id="package-panel" className="package-panel" role="tabpanel" aria-labelledby={`package-tab-${active}`} tabIndex={0}>
        {active === 'free' ? <FreeEdition /> : active === 'hybrid' ? <Hybrid /> : active === 'ultimate' ? <Ultimate /> : <Comparison option={option} />}
      </section>
      <p className="package-terms">Terms &amp; conditions apply. Contact Angadi for paid package pricing and activation details.</p>
    </div></div>
  </>
}
