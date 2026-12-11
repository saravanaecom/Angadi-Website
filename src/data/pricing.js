// Package inclusions transcribed from the supplied Angadi comparison images.
export const PRICING_OPTIONS = [
  { id: 'free', title: 'Angadi Free', subtitle: '₹0 · Starter Package' },
  { id: 'offline', title: 'Angadi Desktop', subtitle: 'Offline Desktop + Web' },
  { id: 'online', title: 'Angadi Online 360', subtitle: 'Desktop + Web + Mobile' },
  { id: 'mobile', title: 'Angadi Mobile', subtitle: 'Android & iOS' },
  { id: 'hybrid', title: 'Angadi Hybrid', subtitle: 'Offline + Online' },
  { id: 'ultimate', title: 'Angadi Ultimate', subtitle: 'Multi-Branch & Warehouse Software' },
]

export const COMPARISON_FEATURES = [
  ['Core Masters', 'Item, Party & Account', 'Item, Party & Account', 'Item, Party & Account'],
  ['Sales & Returns', 'B2B Screen', 'B2B Screen', 'POS / Touch Billing'],
  ['Payment / Receipt', 'Not Billwise', true, true],
  ['WhatsApp Integration', false, true, true],
  ['Purchase & Returns', true, true, true],
  ['Basic Reports', true, true, true],
  ['Advanced Reports', true, true, true],
  ['Barcode Printing', false, true, true],
  ['Weighing Scale Integration', false, true, true],
  ['Retail / Wholesale / Bulk Rate', false, true, true],
  ['Free Qty & Slab Qty Offers', false, true, true],
  ['Credit Limit & Credit Days', false, true, true],
  ['Stock Reorder Level', false, true, true],
  ['AI Purchase Invoice Upload', false, false, true],
  ['Graphical Chart', false, false, true],
  ['Multiple MRP / Expiry Tracking', false, false, true],
  ['Batch / Serial Number Billing', false, false, true],
  ['POS / Touchscreen Billing', false, false, true],
  ['GST Validation / E-Way / E-Invoice', false, false, true],
  ['CRM Points / Negative Stock', false, false, true],
]

export const FREE_FEATURES = [
  ['Company & Users', 'Single Company & Single User'],
  ['Core Masters', 'Item, Party & Account'],
  ['Sales & Returns', 'B2B Screen'],
  ['Payment / Receipt', 'Not Billwise'],
  ['Purchase & Returns', 'Included'],
  ['Basic Reports', 'Included'],
  ['Easy-to-Use Interface', 'Simple & Smooth Billing Experience'],
  ['Self-Service Support Only', 'Video Tutorials + AI Chat Assistance Available'],
]

export function getComparison(id) {
  const mobile = id === 'mobile'
  const names = mobile ? ['Starter', 'Grow', 'Pro', 'ProMax'] : ['Starter', 'Grow', 'Pro']
  const devices = id === 'offline'
    ? ['Single company & 2 users', 'Single company & multiple users', 'Multiple companies & multiple users']
    : ['1 desktop & 1 mobile user', '1 desktop & 2 mobile users', '2 desktops & 2 mobile users']
  const bills = id === 'offline' ? ['Unlimited bills', 'Unlimited bills', 'Unlimited bills'] : ['6,000 / day', '9,000 / day', '15,000 / day']
  const rows = [
    ...(mobile ? [] : [['Company & Users', ...devices]]),
    ['Bills', ...bills, ...(mobile ? ['Unlimited bills'] : [])],
    ...COMPARISON_FEATURES.map(([label, ...values]) => [label, ...values, ...(mobile ? [values[2]] : [])]),
  ]
  return { names, rows }
}
