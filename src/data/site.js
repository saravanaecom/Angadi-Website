// Live domain (also in public/robots.txt and public/sitemap.xml)
export const SITE_URL = 'https://www.angadii.in'
export const SITE_NAME = 'Angadi'
export const TAGLINE = 'Smart Bill Smart Business'

export const PHONE = '9500078250'
export const PHONE_DISPLAY = `${PHONE.slice(0, 5)} ${PHONE.slice(5)}` // 95000 78250
export const PHONE_LINK = `tel:+91${PHONE}`
export const WHATSAPP_LINK = `https://wa.me/91${PHONE}?text=${encodeURIComponent('Hi, I want to know more about Angadi Billing Software')}`

export const EMAIL = 'angadiiofficial@gmail.com'
export const EMAIL_LINK = `mailto:${EMAIL}`
export const whatsappWith = (text) => `https://wa.me/91${PHONE}?text=${encodeURIComponent(text)}`

export const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about-us', label: 'About Us' },
  { to: '/products', label: 'Products' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/features', label: 'Features' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact-us', label: 'Contact Us' },
]

// TODO: replace these placeholders with your real links
export const SOCIAL_LINKS = {
  youtube: 'https://www.youtube.com/@AngadiBillingSoftware',
  facebook: 'https://www.facebook.com/people/Angadi-Billing-Software/61595599531063/?utm_source=chatgpt.com',
  instagram: 'https://www.instagram.com/angadi_billingsoftware/?utm_source=chatgpt.com',
  linkedin: 'https://www.linkedin.com/in/angadi-billing-software-495a64455',
}
export const DOWNLOAD_LINK = 'https://download.angadii.in/Angadi.exe'
export const ANDROID_APP_LINK = 'https://play.google.com/store/apps/details?id=in.angadi.billingapp&hl=en_IN'
export const IOS_APP_LINK = 'https://apps.apple.com/in/app/bill-master/id6738004666'

export function getMobileAppStore({ userAgent = '', platform = '', maxTouchPoints = 0 } = {}) {
  const isIOS = /iPad|iPhone|iPod/i.test(userAgent)
    || (/Mac/i.test(platform) && maxTouchPoints > 1)

  if (isIOS) return 'ios'
  if (/Android/i.test(userAgent)) return 'android'
  return 'other'
}

export function getMobileAppLink(device = {}) {
  const store = getMobileAppStore(device)

  if (store === 'ios') return IOS_APP_LINK
  if (store === 'android') return ANDROID_APP_LINK
  return DOWNLOAD_LINK
}

export const HEADER_LOGIN_LINK = 'https://app.angadii.in/'
export const LOGIN_LINK = '/angadi-360-online'
export const GOOGLE_REVIEW_LINK = 'https://www.google.com/maps' // change to your Google Business review page
export const GOOGLE_RATING = '4.9' // change to your real Google rating
