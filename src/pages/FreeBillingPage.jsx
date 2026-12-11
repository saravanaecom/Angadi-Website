import { Link } from 'react-router-dom'
import { useState } from 'react'
import DownloadLink from '../components/DownloadLink'
import DemoRequestDialog from '../components/DemoRequestDialog'
import { ArrowRight, Check, Plus } from 'lucide-react'
import Seo from '../components/Seo'
import PricingCards from '../components/PricingCards'
import FREE_BILLING_PAGES from '../data/freeBillingPages.json'
import '../styles/product-page.css'
import '../styles/free-billing.css'

function ContentBlocks({ blocks }) {
  const groups = []
  blocks.forEach((block) => {
    if (block.type === 'item') {
      if (groups.at(-1)?.type !== 'list') groups.push({ type: 'list', items: [] })
      groups.at(-1).items.push(block.text)
    } else groups.push(block)
  })
  return groups.map((block, i) => block.type === 'list'
    ? <ul className="free-page__points" key={i}>{block.items.map((text) => <li key={text}><Check size={18} aria-hidden="true" /><span>{text}</span></li>)}</ul>
    : block.type === 'heading' ? <h3 key={i}>{block.text}</h3> : <p key={i}>{block.text}</p>)
}

export default function FreeBillingPage({ product: p }) {
  const [demoOpen, setDemoOpen] = useState(false)
  const jsonLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: p.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }
  return <>
    <Seo title={p.title} description={p.description} path={`/${p.slug}`} jsonLd={jsonLd} />
    <section className="pp-hero free-page__hero">
      <div className="container">
        <nav aria-label="Breadcrumb"><ol className="pp-crumb"><li><Link to="/">Home</Link></li><li><Link to="/products">Products</Link></li><li aria-current="page">{p.short}</li></ol></nav>
        <div className="free-page__hero-grid">
          <div>
            <span className="pp-pill">Online · Offline · Mobile</span>
            <h1>{p.heading}</h1>
            {p.intro.map((text) => <p key={text} className="free-page__intro">{text}</p>)}
            <div className="pp-btns">
              <DownloadLink className="pp-btn pp-btn--lime">Start Free – Lifetime Free <ArrowRight size={18} aria-hidden="true" /></DownloadLink>
              <button type="button" className="pp-btn pp-btn--wa" onClick={() => setDemoOpen(true)}>Book Free Demo</button>
            </div>
            <p className="free-page__note">Lifetime-free offline Starter available. Online and mobile packages are priced separately.</p>
          </div>
          <img src={p.heroImage} width={p.heroWidth} height={p.heroHeight} alt={`Angadi ${p.short} promotional banner`} fetchPriority="high" />
        </div>
      </div>
    </section>
    <div className="free-page__content container">
      {p.sections.map((section, i) => <section className="free-page__section" key={section.title} aria-labelledby={`free-section-${i}`}>
        <h2 id={`free-section-${i}`}>{section.title}</h2>
        <ContentBlocks blocks={section.blocks} />
      </section>)}
    </div>
    <div id="plans" className="free-page__plans"><PricingCards /></div>
    <section className="section free-page__faq" aria-labelledby="free-faq-title"><div className="container">
      <h2 id="free-faq-title" className="section__title">Frequently Asked Questions</h2>
      <div className="free-page__questions">{p.faqs.map(([q, a]) => <details key={q}><summary>{q}<Plus size={18} aria-hidden="true" /></summary><p>{a}</p></details>)}</div>
    </div></section>
    <section className="section section--tint"><div className="container">
      <h2 className="section__title">Explore More Billing Solutions</h2>
      <div className="free-page__related">{FREE_BILLING_PAGES.filter(other => other.slug !== p.slug).map(other => <Link key={other.slug} to={`/${other.slug}`}>{other.short}<ArrowRight size={18} aria-hidden="true" /></Link>)}</div>
      <div className="pp-btns"><button type="button" className="pp-btn pp-btn--lime" onClick={() => setDemoOpen(true)}>Book Free Demo <ArrowRight size={18} aria-hidden="true" /></button><Link to="/pricing" className="pp-btn pp-btn--wa">View Plans &amp; Pricing</Link></div>
    </div></section>
    {demoOpen && <DemoRequestDialog onClose={() => setDemoOpen(false)} />}
  </>
}
