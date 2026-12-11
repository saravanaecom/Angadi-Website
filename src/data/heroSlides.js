// Hero slider content. Each slide has its own scene picture in /public/images/hero/:
// hero-<image>-1200.webp and hero-<image>-720.webp (3:2). To use a real photo later,
// export it at those two sizes with the same file names and nothing else needs to change.
export const HERO_SLIDES = [
  {
    pill: 'Lifetime Free Offline Starter',
    title: ['Free Billing Software for', 'Retail, Supermarket, Grocery & Wholesale Businesses'],
    compact: true,
    text: 'Simplify your business with Angadi Billing Software. Create invoices, manage GST billing, track sales, and control inventory with an easy-to-use billing solution.',
    textHighlight: 'Angadi Billing Software',
    secondaryText: 'Get started with Lifetime Free Offline Billing Software – no trial expiry, no credit card, and no automatic payments. Choose online, offline, or mobile billing to manage your business effortlessly.',
    secondaryHighlight: 'Lifetime Free Offline Billing Software',
    cta: 'Start Free – Lifetime Free',
    points: ['Barcode & quick item search', 'Thermal & A4 bill print', 'Daily sales & profit report', 'Low stock alerts'],
    image: 'retail-shop-plan',
    alt: 'Retail shop owner billing a customer at the counter with Angadi billing software, barcode scanner and receipt printer',
  },
  {
    pill: 'For Supermarkets & Hypermarkets Billing Software',
    title: ['Free Supermarket Billing', 'Software for', 'Faster Checkout'],
    text: 'Handle busy store hours effortlessly with Angadi Supermarket Billing Software. Speed up checkout with barcode scanning, multi-counter billing, weighing scale integration, and automated offers.',
    secondaryText: 'Choose online, offline, or mobile billing to manage your business effortlessly.',
    cta: 'Free Trial',
    points: ['Multi-counter billing', 'Barcode & weighing scale support', 'Offers, combos & loyalty', 'Batch & expiry tracking'],
    image: 'supermarket-plan',
    alt: 'Supermarket cashier billing a smiling customer with Angadi billing software, barcode scanner and receipt printer',
  },
  {
    pill: '100% Free GST Invoice Ready',
    title: ['Free GST Billing & Invoicing', 'Software for', 'Easy Tax Compliance'],
    text: 'Create accurate GST invoices effortlessly with Angadi. Manage HSN/SAC codes, automate CGST, SGST & IGST calculations, and generate GSTR reports with ease.',
    secondaryText: 'Choose online, offline, or mobile billing to manage your business effortlessly.',
    cta: 'Free Trial',
    points: ['Automatic CGST, SGST & IGST calculation', 'HSN / SAC code support', 'GSTR-1 & GSTR-3B reports', 'B2B & B2C invoicing'],
    image: 'gst-invoice-plan',
    alt: 'Angadi GST invoice billing screen with HSN codes and CGST and SGST split, A4, A5 and A6 tax invoice formats and the Angadi mobile app',
  },
  {
    pill: 'Desktop + Mobile App',
    title: ['Free Cloud Billing Software', 'for PC & Mobile –', 'Always in Sync'],
    text: 'Manage your shop billing seamlessly with Angadi. Generate bills on your desktop and monitor live sales through your mobile app. Enjoy automatic cloud backups and offline billing with seamless data synchronization.',
    secondaryText: 'Choose online, offline, or mobile billing to manage your business effortlessly.',
    cta: 'Free Trial',
    points: ['Live sales tracking through mobile app', 'Automatic cloud backup', 'Offline billing with automatic sync'],
    image: 'cloud-billing-plan',
    alt: 'Angadi cloud billing on a shop computer and the Angadi mobile app, synced through Angadi Cloud with offline and online billing',
  },
  {
    pill: 'Multi-Branch Billing Software',
    title: ['Multi-Branch Billing Software', 'to Manage', 'All Your Branches'],
    text: 'Control your head office and all branches from a single Angadi account. Track branch-wise sales, transfer stock, and manage prices centrally with ease.',
    secondaryText: 'Choose online, offline, or mobile billing to manage your business effortlessly.',
    cta: 'Free Trial',
    points: ['Live head office branch monitoring', 'Branch-wise sales reports', 'Easy stock transfers between branches'],
    image: 'multi-branch-plan',
    alt: 'Angadi multiple branch billing dashboard showing head office and Branch 1, 2 and 3 connected through Angadi Cloud with branch-wise sales',
  },
]

export const heroSrc = (image, w) => `/images/hero/hero-${image}-${w}.webp`
export const heroSrcSet = (image) => `${heroSrc(image, 720)} 720w, ${heroSrc(image, 1200)} 1200w`
// Picture column is ~55% of the page on desktop, full width on mobile
export const HERO_SIZES = '(min-width: 1024px) 55vw, calc(100vw - 32px)'
