import PricingCards from '../components/PricingCards'
import { HomeLaunchOffers } from '../components/LaunchCountdown'
import Seo from '../components/Seo'
import Hero from '../components/home/Hero'
import BusinessTypes from '../components/home/BusinessTypes'
import { BillingDetails } from '../components/home/BillingContent'
import { WhyTrust, WhyChoose } from '../components/home/WhyAngadi'
import HomeFaq from '../components/home/HomeFaq'
import { HOME_FAQS } from '../data/homeFaq'

import CtaBanner from '../components/home/CtaBanner'
import { PHONE, SITE_URL } from '../data/site'

const appLd = {
  '@type': 'SoftwareApplication',
  name: 'Angadi Billing Software',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Windows, macOS, Web, Android, iOS',
  url: SITE_URL,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR', description: 'Lifetime free offline Starter package. Online billing and additional services are available through separate paid packages.' },
  publisher: {
    '@type': 'Organization',
    name: 'Angadi',
    logo: `${SITE_URL}/images/angadi-logo-full.webp`,
    telephone: `+91${PHONE}`,
    address: { '@type': 'PostalAddress', addressCountry: 'IN' },
  },
}

const faqLd = {
  '@type': 'FAQPage',
  mainEntity: HOME_FAQS.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
}

const jsonLd = { '@context': 'https://schema.org', '@graph': [appLd, faqLd] }

export default function Home() {
  return (
    <>
      <Seo
        title="Free Billing Software for Retail, Supermarket, Grocery & Wholesale Businesses"
        description="Angadi offers free offline Starter billing software for retail shops, supermarkets, grocery and wholesale businesses. Explore online, offline and mobile billing."
        path="/"
        jsonLd={jsonLd}
      />
      <HomeLaunchOffers />
      <Hero />
      <BusinessTypes />
      <WhyTrust />
      <WhyChoose />
      <BillingDetails />
      <PricingCards />
      <HomeFaq />

      <CtaBanner />
    </>
  )
}
