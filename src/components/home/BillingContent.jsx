import '../../styles/home-content.css'

const DETAILS = [
  ['Online and Offline Billing Software', 'Manage your business billing even when internet connectivity is limited. Continue your billing operations and synchronise data when connectivity is restored.', ['Create and manage customer invoices.', 'Handle billing operations offline.', 'Synchronise data between PC and mobile.', 'Access online billing functionality.', 'Manage sales and business records.']],
  ['Mobile Billing App for Easy Business Management', 'Generate invoices, handle mobile GST billing and access essential business functions without depending on a PC setup.', ['Generate invoices from your mobile.', 'Create GST bills and calculate taxes.', 'Manage billing independently on mobile.', 'Synchronise data with your PC.', 'Handle billing while away from your shop.']],
  ['GST Billing Software for Retail and Wholesale Businesses', 'Make your billing process easier with GST invoice generation and tax calculations. Angadi helps retail shops, wholesale businesses and supermarkets prepare invoices and manage their daily sales transactions.', []],
  ['POS Billing Software with Barcode Scanning', 'Speed up your billing process with POS billing functionality, barcode scanning and thermal printer support.', ['POS billing and invoice generation.', 'Barcode scanning support.', 'Thermal printer compatibility.', 'Product and price management.', 'Customer billing records.']],
  ['Inventory and Stock Management Software', 'Keep track of your products and stock movements. Manage purchases, monitor stock levels and stay informed about available inventory.', ['Product and inventory management.', 'Stock alerts.', 'Purchase management.', 'Customer and supplier management.', 'Sales, expense and profit reports.']],
]

export function BillingDetails() {
  return (
    <section className="section section--tint home-billing" aria-labelledby="billing-details-title">
      <div className="container">
        <h2 id="billing-details-title" className="section__title">Easy-to-Use Free Billing Software for Your Business</h2>
        <p>From generating customer invoices to managing stock and monitoring sales, handle important business activities through a single billing solution. Whether you operate a small retail shop, supermarket, restaurant or wholesale business, Angadi helps make billing and inventory management easier.</p>
        <div className="home-billing__details">
          {DETAILS.map(([title, text, points]) => (
            <article key={title}>
              <h3>{title}</h3><p>{text}</p>
              {points.length > 0 && <ul>{points.map(point => <li key={point}>{point}</li>)}</ul>}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

