import { Receipt, Users, Package, ChartLine, Smartphone, ShieldCheck } from 'lucide-react'

const MOBILE_DETAILS = {
  'android-billing-app': {
    title: 'Android Billing App', audience: 'shop', image: 'mobile-computer-billing',
    intro: 'Manage everyday invoices and GST billing from your phone or tablet. Explore Angadi mobile billing for your shop, with a setup suited to your device and daily sales workflow.',
    groups: [
      ['Mobile Invoices & Billing', 'Keep customer and product details close at hand while preparing bills on your mobile device.', [
        ['Mobile invoices', 'Prepare customer bills from your phone.'],
        ['GST billing', 'Keep item and tax details on your bills.'],
        ['Customer details', 'Organize customer names and contacts.'],
        ['Product selection', 'Review items and quantities before billing.'],
        ['Price checks', 'Confirm product prices before each sale.'],
        ['Invoice review', 'Check the final bill before sharing.'],
      ]],
      ['Products & Daily Records', 'Use clear item records and a regular review routine to keep daily mobile billing organized.', [
        ['Product records', 'Keep product names and prices organized.'],
        ['Sales records', 'Review invoices from your daily sales.'],
        ['Customer follow-up', 'Use bill references for customer queries.'],
        ['Payment review', 'Check receipts against billed amounts.'],
        ['Device setup', 'Confirm support for your phone or tablet.'],
        ['Connected workflow', 'Review PC sync options during your demo.'],
      ]],
      ['Access & Getting Started', 'Review the app on your own device before selecting a package and starting everyday use.', [
        ['Mobile demonstration', 'Try your usual billing steps in a demo.'],
        ['Account access', 'Set up access for your daily workflow.'],
        ['Connection needs', 'Confirm offline and online requirements.'],
        ['Invoice output', 'Check available sharing and print options.'],
        ['Package selection', 'Review features included in your plan.'],
        ['Setup guidance', 'Get help preparing your opening records.'],
      ]],
    ],
    faqs: [
      ['Can I use mobile billing without a PC?', 'Angadi offers mobile invoicing and GST billing that can operate independently. Review the functions and setup included in your mobile package.'],
      ['Will the app work on my Android device?', 'Share your phone or tablet model and Android version with Angadi. Confirm device compatibility before installing or subscribing.'],
      ['Is the Android app free?', 'The mobile app is listed at ₹49 per month. The lifetime-free option is the offline Starter software; confirm mobile package terms with our team.'],
      ['Can I synchronize with my PC?', 'PC and mobile synchronization is available in supported setups. Ask our team to demonstrate the workflow for your selected package.'],
      ['Can I print bills from my phone?', 'Check supported printers, connection methods and invoice formats with Angadi using your actual device and printer model.'],
      ['Where can I get the official app?', 'Contact Angadi for the official app listing and setup guidance. Our team can help you review device and package requirements.'],
    ],
  },
  'owner-mobile-app': {
    title: 'Owner Mobile App', audience: 'business', image: 'analytics-dashboard',
    intro: 'Stay informed about your business while away from the counter. Explore sales and stock views on your phone, with access and reporting suited to your Angadi setup.',
    groups: [
      ['Sales Visibility on Your Phone', 'Review business activity from your mobile device and follow up with the counter team when needed.', [
        ['Sales overview', 'Review sales information on your phone.'],
        ['Daily activity', 'Check the day’s recorded transactions.'],
        ['Invoice references', 'Use bill details to follow up queries.'],
        ['Counter review', 'Discuss sales questions with your staff.'],
        ['Date-based review', 'Compare results for matching periods.'],
        ['Data freshness', 'Check when connected records were updated.'],
      ]],
      ['Stock & Business Follow-up', 'Use stock information and clear transaction references to support decisions with your team.', [
        ['Stock visibility', 'Review available stock information.'],
        ['Product follow-up', 'Discuss stock needs with your shop team.'],
        ['Purchase planning', 'Check stock before planning new orders.'],
        ['Branch requirements', 'Review branch views for your package.'],
        ['Account queries', 'Keep transaction references ready.'],
        ['Team coordination', 'Assign follow-ups from your daily review.'],
      ]],
      ['Owner Access & Reporting Setup', 'Choose the information you need to review and confirm the supported mobile views during your demo.', [
        ['Owner sign-in', 'Keep access limited to authorized users.'],
        ['Report selection', 'Confirm which reports your plan includes.'],
        ['Device compatibility', 'Check support for your mobile device.'],
        ['Connection setup', 'Review how counter data reaches the app.'],
        ['Access changes', 'Ask how to update or remove user access.'],
        ['Review routine', 'Plan simple daily business checks.'],
      ]],
    ],
    faqs: [
      ['What is the Owner Mobile App used for?', 'It helps owners review sales and stock information from their phone. Confirm the views and reports included in your Angadi package.'],
      ['Is this the same as a mobile billing app?', 'Owner reporting and invoice creation serve different needs. Ask our team which app and package fit whether you want to monitor your business, create bills, or both.'],
      ['How current is the information shown?', 'Data availability depends on connectivity and your selected synchronization setup. Review update behavior and interruption handling during your demo.'],
      ['Can I review several branches?', 'Share your branch count and reporting needs with Angadi. Confirm which mobile views are available with your multi-branch package.'],
      ['Can staff use my owner account?', 'Use separate authorized access where supported. Discuss user roles and permissions with our team instead of sharing an owner login.'],
      ['How do I get started?', 'Contact Angadi with your current billing setup and phone details. Bring examples of the sales and stock information you want to review.'],
    ],
  },
  'van-sales-billing-app': {
    title: 'Van Sales Billing App', audience: 'distribution business', image: 'purchase-stock',
    intro: 'Organize field billing, retailer visits and collections while your sales team is on the move. Explore a van-sales setup that connects clear order records with your daily distribution routine.',
    groups: [
      ['Field Orders & Mobile Billing', 'Keep retailer and order information clear from the sales visit through invoice preparation.', [
        ['Field billing', 'Prepare bills during retailer visits.'],
        ['Retailer details', 'Keep customer contact records organized.'],
        ['Order quantities', 'Confirm requested items before billing.'],
        ['Price review', 'Check agreed rates for each retailer.'],
        ['Invoice checks', 'Review quantities and totals with buyers.'],
        ['Visit references', 'Keep order details ready for follow-up.'],
      ]],
      ['Vehicle Stock & Delivery Review', 'Coordinate vehicle loads and returned goods using a clear daily checking process.', [
        ['Load preparation', 'Check goods before the vehicle leaves.'],
        ['Van-stock setup', 'Review stock functions for your package.'],
        ['Delivery checks', 'Compare supplied items with the order.'],
        ['Returned goods', 'Review unsold and returned quantities.'],
        ['Stock differences', 'Resolve load and delivery mismatches.'],
        ['Next-route planning', 'Check stock needs before the next round.'],
      ]],
      ['Collections & Office Handover', 'Keep receipts and unresolved retailer questions ready for review when the field team returns.', [
        ['Field collections', 'Keep customer payment details clear.'],
        ['Receipt review', 'Match collected amounts with invoices.'],
        ['Outstanding follow-up', 'Check pending amounts before revisits.'],
        ['End-of-route checks', 'Review sales, returns and collections.'],
        ['Office coordination', 'Confirm supported data-sharing options.'],
        ['Connection planning', 'Discuss coverage needs for your routes.'],
      ]],
    ],
    faqs: [
      ['Who can use the Van Sales Billing App?', 'Distributors and field-sales teams can explore it for billing and collections during retailer visits. Review your route and delivery process with Angadi.'],
      ['Can I manage vehicle stock?', 'Discuss loading, deliveries and returned goods during your demo. Confirm the van-stock functions and reports included in your selected package.'],
      ['Does the app work without mobile coverage?', 'Confirm which field functions can work offline and how records are shared when connectivity returns. Review your route conditions before choosing a setup.'],
      ['How should field collections be checked?', 'Match receipts with customer invoices and review differences during the office handover. Keep unresolved retailer queries ready for follow-up.'],
      ['Can field data connect with office billing?', 'Ask Angadi to demonstrate supported synchronization and access options for your office and field devices. Confirm package requirements before setup.'],
      ['What should I bring to the demo?', 'Bring a retailer list, sample orders, vehicle-load details and your collection process. These help the team demonstrate a suitable daily workflow.'],
    ],
  },
}

const ICONS = [Receipt, Users, Package, ChartLine, Smartphone, ShieldCheck]
export function createMobileProduct(slug, short, icon, blurb) {
  const d = MOBILE_DETAILS[slug]
  return {
    slug, short, icon, blurb, ready: true, who: d.audience,
    title: `${d.title} for Your Business`, description: d.intro,
    pill: 'Mobile Billing & Business Access', h1: d.title, h1em: 'For Business on the Move', heroText: d.intro,
    hero: { image: d.image, alt: `${d.title} business workflow illustration` },
    groups: d.groups.map(([title, intro, items], i) => ({
      id: ['mobile-workflow', 'daily-records', 'access-review'][i], title, intro,
      tag: ['Everyday mobile workflow', 'Organized business records', 'Stay connected to your business'][i],
      image: [d.image, 'mobile-computer-billing', 'analytics-dashboard'][i],
      alt: `${title} illustration`, phone: false,
      items: items.map(([name, text], n) => [ICONS[n], name, text]),
    })),
    faqs: d.faqs, cta: `Explore the ${d.title} with Angadi`,
    ctaText: 'Book a demo to review mobile features, device compatibility and package inclusions.',
    showHardware: false, showStats: false, showPhone: false,
    operatingSystem: 'Contact Angadi for supported mobile devices and operating-system versions', offer: null,
  }
}
