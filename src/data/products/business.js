import CONTENT from './business-content.json'
import { Receipt, Package, ChartLine, Users, Truck, FileCheck, Cloud, Building2, ShieldCheck } from 'lucide-react'

// Dedicated content for the ten Distribution, GST and Cloud detail pages.
// Keep menu labels, slugs and overview card images in the existing catalog.
const DETAILS = {
  'wholesale-billing-software': {
    name: 'Wholesale Billing Software', audience: 'wholesale businesses', image: 'purchase-stock',
    intro: 'Bring bulk invoices, customer rates, purchases and outstanding payments into a clear wholesale billing workflow. Explore Angadi for your wholesale counter and distribution operations.',
    groups: [
      ['Wholesale Billing & Customer Rates', 'Handle everyday bulk orders with clear customer and product records.', [['Bulk invoices', 'Organize quantities, products and customer details for wholesale sales.'], ['Party-wise rates', 'Review customer-specific pricing before preparing a bill.'], ['Customer accounts', 'Keep credit sales and customer balances easy to follow.']]],
      ['Purchases & Wholesale Stock', 'Connect supplier purchases with the stock your sales team needs.', [['Supplier records', 'Maintain purchase information and supplier contact details.'], ['Stock movements', 'Review incoming goods, sales and stock adjustments.'], ['Returns tracking', 'Keep sales and purchase returns linked to the relevant records.']]],
      ['Outstanding & Business Reports', 'Review your business position before planning the next purchase.', [['Customer outstanding', 'Follow up pending customer payments with clear account records.'], ['Sales summaries', 'Review sales across customers and products.'], ['Purchase review', 'Compare purchases and available stock when planning replenishment.']]],
    ],
    question: ['Can I manage different wholesale customer rates?', 'Party-wise rates and outstanding tracking are part of the wholesale workflow. Bring your pricing requirements to a demo so our team can show the right setup.'],
  },
  'fmcg-distributor-billing-software': {
    name: 'FMCG Distributor Billing Software', audience: 'FMCG distributors', image: 'purchase-stock',
    intro: 'Organize retailer orders, schemes, stock and collections for your FMCG distribution business. Review beat-wise selling and van-stock workflows with the Angadi team.',
    groups: [
      ['Retailer Orders & Billing', 'Keep your sales visits and retailer orders organized.', [['Beat-wise orders', 'Group retailer orders around your distribution routes.'], ['Retailer details', 'Maintain the customer information needed for billing and follow-up.'], ['Schemes & pricing', 'Review the offers and rates applicable to each order.']]],
      ['Distributor & Van Stock', 'Follow products from your stockroom to your delivery workflow.', [['Van-stock records', 'Organize stock allocated to delivery and sales vehicles.'], ['Purchase entries', 'Keep supplier purchases and received quantities together.'], ['Return records', 'Record returned goods for stock and account review.']]],
      ['Collections & Sales Review', 'Use clear records to plan your next sales round.', [['Retailer dues', 'Review pending amounts before collection visits.'], ['Order summaries', 'Track orders and quantities across your retailer network.'], ['Stock planning', 'Review available stock before replenishing distribution routes.']]],
    ],
    question: ['Can Angadi support beat-wise distribution?', 'The distributor workflow covers beat-wise orders, schemes and van stock. Contact us to review your routes and package requirements.'],
  },
  'pharma-distributor-billing-software': {
    name: 'Pharma Distributor Billing Software', audience: 'pharma distributors', image: 'purchase-stock',
    intro: 'Keep pharmaceutical billing, batch details, expiry records and supplier information organized. Explore a distribution workflow suited to your product and business records.',
    groups: [
      ['Pharma Billing & Party Records', 'Keep essential product and customer information close to each invoice.', [['Product records', 'Organize medicine names, quantities and billing details.'], ['Party information', 'Maintain customer and supplier records for transactions.'], ['Drug licence details', 'Keep relevant licence information with your business records.']]],
      ['Batch & Expiry Management', 'Review stock using the batch and expiry details that matter to your operation.', [['Batch records', 'Maintain batch references alongside received and sold products.'], ['Expiry review', 'Review expiry information before stock allocation.'], ['Returns records', 'Keep returned product and batch details available for review.']]],
      ['Distribution Reports', 'Bring stock and account information into your daily review.', [['Stock visibility', 'Review available quantities and batch information.'], ['Party balances', 'Follow outstanding customer and supplier amounts.'], ['Transaction history', 'Refer to earlier purchases and sales when resolving queries.']]],
    ],
    question: ['Does the software replace pharmaceutical compliance checks?', 'No. Confirm your licence, record-keeping and regulatory requirements separately. Ask our team to demonstrate the batch and expiry workflow for your products.'],
  },
  'warehouse-inventory-software': {
    name: 'Warehouse & Inventory Software', audience: 'warehouse businesses', image: 'purchase-stock',
    intro: 'Organize inward goods, rack-wise stock and dispatch records in one warehouse workflow. Keep your team focused on what arrived, where it is stored and what needs to leave.',
    groups: [
      ['Goods Inward & Item Records', 'Build a clear starting point for every stock movement.', [['Goods received', 'Record incoming products and quantities.'], ['Item information', 'Maintain consistent product names and references.'], ['Supplier references', 'Keep purchase details available alongside received goods.']]],
      ['Rack-wise Stock & Dispatch', 'Organize storage and movement across the warehouse.', [['Storage locations', 'Use rack-wise records to organize stored goods.'], ['Dispatch records', 'Keep outgoing quantities and destination details together.'], ['Stock adjustments', 'Record corrections and review differences in stock.']]],
      ['Inventory Review & Planning', 'Make stock checks part of your regular routine.', [['Stock position', 'Review available inventory before accepting new dispatch requests.'], ['Movement history', 'Follow inward and outward activity for each product.'], ['Physical checks', 'Compare counted stock with inventory records.']]],
    ],
    question: ['Can I organize inventory by rack?', 'Rack-wise stock, inward and dispatch are the focus of this solution. Share your warehouse structure during a demo to review the setup.'],
  },
  'gst-billing-software': {
    name: 'GST Billing Software', audience: 'business', image: 'gst-invoice-billing',
    intro: 'Create GST invoices, maintain product tax details and organize sales and purchase records. Angadi helps you bring billing information together for day-to-day business and accountant review.',
    groups: [
      ['GST Invoices & Product Details', 'Keep invoice information consistent across your billing workflow.', [['GST invoices', 'Maintain customer, item and tax details on business bills.'], ['HSN/SAC records', 'Organize relevant product and service codes.'], ['Tax settings', 'Review applicable tax details for your transactions.']]],
      ['Sales & Purchase Records', 'Connect invoice activity with customer and supplier information.', [['Sales records', 'Keep issued invoice details available for review.'], ['Purchase information', 'Organize supplier bills and purchases.'], ['Party details', 'Maintain customer and supplier information used in billing.']]],
      ['GST Reports & Review', 'Prepare organized billing records for your accountant.', [['Sales summaries', 'Review billed sales and recorded tax details.'], ['Report review', 'Discuss available GST reports and export formats during your demo.'], ['Invoice checks', 'Review tax settings and invoice details before sharing records.']]],
    ],
    question: ['Does billing software guarantee GST compliance?', 'No. Businesses remain responsible for applicable invoice requirements, tax settings and filing obligations. Review your records with your accountant.'],
  },
  'e-invoice-e-way-bill-software': {
    name: 'E-Invoice & E-Way Bill Software', audience: 'business', image: 'gst-invoice-plan',
    intro: 'Explore invoice-linked e-invoice and e-way bill workflows for your business. Discuss your registration, document and integration needs with Angadi before choosing a package.',
    groups: [
      ['Invoice Preparation', 'Start with clear customer, item and transaction information.', [['Invoice details', 'Review party and product details before document processing.'], ['Tax information', 'Check relevant tax identifiers and invoice values.'], ['Document references', 'Keep invoice references organized for follow-up.']]],
      ['E-Invoice & Transport Workflow', 'Review the setup required for your business documents.', [['IRN workflow', 'Ask our team to demonstrate supported IRN processing and integration.'], ['E-way bill details', 'Review transport information required for your dispatch workflow.'], ['Package setup', 'Confirm credentials, connectivity and package inclusions before activation.']]],
      ['Document Review & Follow-up', 'Keep your team informed about the status of business records.', [['Status checks', 'Review supported document status and response handling in a demo.'], ['Corrections process', 'Discuss how your team should handle document errors and corrections.'], ['Accountant review', 'Share your business requirements with your accountant and the setup team.']]],
    ],
    question: ['Is e-invoicing required for every business?', 'Requirements depend on your business and applicable rules. Check eligibility and obligations with your accountant; contact Angadi to confirm supported integrations and package terms.'],
  },
  'quotation-invoice-software': {
    name: 'Quotation & Invoice Software', audience: 'business', image: 'billing-product',
    intro: 'Prepare clear quotations and turn accepted quotes into invoices. Keep products, customer details and pricing organized from the first enquiry through billing.',
    groups: [
      ['Professional Quotations', 'Give customers a clear summary of your proposed sale.', [['Itemized quotes', 'Organize products, quantities and rates in a quotation.'], ['Customer details', 'Keep each quotation connected to the right customer.'], ['Pricing review', 'Check prices and terms before sharing an offer.']]],
      ['Quote-to-Invoice Workflow', 'Carry accepted quotation information into the billing process.', [['Quote conversion', 'Create invoices from accepted quotations.'], ['Invoice details', 'Review final quantities, prices and tax information.'], ['Customer records', 'Keep quotation and invoice references available for follow-up.']]],
      ['Sales Follow-up & Records', 'Organize your team around clear customer transactions.', [['Quotation history', 'Refer to previous quotations during customer discussions.'], ['Invoice review', 'Review completed billing and customer balances.'], ['Sales planning', 'Use your transaction records to support follow-up and sales review.']]],
    ],
    question: ['Can I turn a quotation into an invoice?', 'Yes. The quotation workflow supports converting accepted quotes into invoices. Ask for a demo using your usual quotation format.'],
  },
  'cloud-billing-software': {
    name: 'Cloud Billing Software', audience: 'business', image: 'cloud-billing-desktop-mobile',
    intro: 'Explore connected billing for your invoices, business records and inventory. Choose a cloud setup that fits how your team works and how you need to access information.',
    groups: [
      ['Connected Billing', 'Keep everyday invoicing part of a connected business workflow.', [['Customer invoices', 'Manage billing with customer and product information.'], ['Business records', 'Organize sales and transaction records in your selected setup.'], ['Online access', 'Review supported access options with the Angadi team.']]],
      ['Products & Connected Records', 'Bring the information needed for daily operations together.', [['Product information', 'Maintain item details used across billing workflows.'], ['Inventory review', 'Review available stock information in your selected package.'], ['Device setup', 'Confirm supported devices and synchronization options before setup.']]],
      ['Owner Access & Reporting', 'Choose the visibility your business needs.', [['Sales review', 'Review the reports available for your business package.'], ['Team access', 'Discuss user access and permissions during setup.'], ['Backup guidance', 'Confirm backup, recovery and data-access terms with our team.']]],
    ],
    question: ['Can I use cloud billing without an internet connection?', 'Online access requires connectivity. Ask our team which offline billing and synchronization options are available in your selected setup.'],
  },
  'web-billing-software': {
    name: 'Web-Based Billing Software', audience: 'business', image: 'cloud-billing-plan',
    intro: 'Explore browser-based billing for your business without a traditional desktop installation. Review supported browsers, billing features and access options before choosing your setup.',
    groups: [
      ['Billing in Your Browser', 'Access your billing workflow through a supported web setup.', [['Browser access', 'Review supported browsers and sign-in requirements.'], ['Invoice creation', 'Organize customer and product details for billing.'], ['Customer information', 'Keep billing records connected to your customer details.']]],
      ['Online Business Records', 'Keep the records your team needs in a convenient workflow.', [['Product records', 'Organize the items and prices used for billing.'], ['Sales information', 'Review recorded transactions in your selected package.'], ['Stock information', 'Discuss the inventory functions included in your web setup.']]],
      ['Access & Setup', 'Plan the practical details before moving your counter online.', [['User access', 'Review team accounts and permissions with Angadi.'], ['Print workflow', 'Check browser printing and printer compatibility during your demo.'], ['Connectivity', 'Plan internet access and discuss alternatives for interruptions.']]],
    ],
    question: ['Do I need to install desktop software?', 'Web-based billing is designed for browser access. Confirm supported browsers and any printing or device setup required for your counter.'],
  },
  'multi-branch-billing-software': {
    name: 'Multi-Branch Billing Software', audience: 'multi-branch business', image: 'multi-branch-billing',
    intro: 'Bring head-office and branch information into a coordinated billing workflow. Review sales, stock and branch access with a setup built around your business locations.',
    groups: [
      ['Branch Billing & Product Records', 'Support daily billing across your business locations.', [['Branch invoices', 'Organize sales activity by business location.'], ['Product information', 'Review how item records are managed across branches.'], ['Branch access', 'Plan user access for counter teams and branch managers.']]],
      ['Stock Across Locations', 'Review inventory movement and availability between branches.', [['Branch stock', 'Review available quantities at your locations.'], ['Transfer workflow', 'Discuss stock transfers and receiving procedures with our team.'], ['Purchase planning', 'Use branch inventory information to plan replenishment.']]],
      ['Head-Office Visibility', 'Bring branch activity into your regular business review.', [['Branch dashboard', 'Review head-office and branch information in one dashboard.'], ['Sales comparison', 'Discuss branch-wise sales reports and management views.'], ['Rollout planning', 'Confirm connectivity, devices and package terms for each location.']]],
    ],
    question: ['Can I review multiple branches from head office?', 'The multi-branch solution brings head-office and branch information together. Share your number of locations and reporting needs to review the right package.'],
  },
}

const GROUP_ICONS = [[Receipt, Users, FileCheck], [Package, Truck, Building2], [ChartLine, ShieldCheck, Cloud]]

export function createBusinessProduct(slug, short, icon, blurb) {
  const d = DETAILS[slug]
  const content = CONTENT[slug]
  return {
    slug, short, icon, blurb, ready: true, who: d.audience,
    title: `${d.name} for Your Business`, description: d.intro,
    pill: `For ${d.audience}`, h1: d.name, h1em: 'Built Around Your Business', heroText: `${d.intro} ${content.hero}`,
    hero: { image: d.image, alt: `${d.name} business workflow illustration` },
    groups: d.groups.map(([title, intro, items], i) => ({
      id: ['billing-workflow', 'business-records', 'reports-access'][i], title, intro: content.intros[i],
      tag: ['Everyday operations', 'Organized business records', 'Clear business decisions'][i],
      image: [d.image, 'purchase-stock', 'analytics-dashboard'][i],
      alt: `${title} illustration for ${short}`, phone: false,
      items: [...items, ...content.items[i]].map(([name, text], n) => [GROUP_ICONS[i][n % GROUP_ICONS[i].length], name, text]),
    })),
    faqs: [d.question, ...content.faqs,
      [`Can I see ${short} in a demo?`, 'Yes. Contact Angadi to arrange a demonstration using your business workflow and discuss package inclusions.'],
      ['How do I choose a package?', 'Share your users, devices, locations and billing requirements with our team. Review the current pricing page and confirm the features included before choosing a plan.'],
      ['Can I get help with setup?', 'Contact Angadi for installation and training guidance. Bring your product records and device details so our team can help plan your setup.'],
    ],
    cta: `Explore ${d.name} with Our Team`,
    ctaText: 'Book a demo to review features, compatibility and the right package for your business.',
    showHardware: false, showStats: false, showPhone: false,
    operatingSystem: 'Contact Angadi for supported devices and system requirements',
    offer: null,
  }
}
