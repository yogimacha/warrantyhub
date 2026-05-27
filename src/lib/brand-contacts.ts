import type { BrandContact } from '@/types'

// Local fallback — used if DB lookup fails
// Keep in sync with your brand_contacts Supabase table
const BRAND_CONTACTS: Record<string, BrandContact> = {
  Samsung:        { brand_name: 'Samsung',       warranty_email: 'warranty@samsung.com',   toll_free: '1800-5-7267864', portal_url: 'samsung.com/in/support' },
  LG:             { brand_name: 'LG',            warranty_email: 'lgcare@lgindia.com',      toll_free: '1800-180-9999',  portal_url: 'lg.com/in/support' },
  Apple:          { brand_name: 'Apple',         warranty_email: 'applecare@apple.com',     toll_free: '1800-4250-744',  portal_url: 'support.apple.com' },
  Sony:           { brand_name: 'Sony',          warranty_email: 'care@sony.co.in',         toll_free: '1800-103-7799',  portal_url: 'sony.co.in/support' },
  Lenovo:         { brand_name: 'Lenovo',        warranty_email: 'warranty@lenovo.com',     toll_free: '1800-419-7555',  portal_url: 'support.lenovo.com' },
  HP:             { brand_name: 'HP',            warranty_email: 'support@hp.com',          toll_free: '1800-108-4747',  portal_url: 'support.hp.com' },
  Dell:           { brand_name: 'Dell',          warranty_email: 'support@dell.com',        toll_free: '1800-425-4051',  portal_url: 'dell.com/support' },
  Philips:        { brand_name: 'Philips',       warranty_email: 'support@philips.in',      toll_free: '1800-102-2929',  portal_url: 'philips.co.in/support' },
  Bosch:          { brand_name: 'Bosch',         warranty_email: 'customercare@bosch.com',  toll_free: '1800-266-1880',  portal_url: 'bosch-home.com/in' },
  Whirlpool:      { brand_name: 'Whirlpool',     warranty_email: 'care@whirlpool.com',      toll_free: '1800-208-1800',  portal_url: 'whirlpool.co.in/support' },
  Voltas:         { brand_name: 'Voltas',        warranty_email: 'consumer@voltas.com',     toll_free: '1800-209-4555',  portal_url: 'voltas.com/support' },
  Havells:        { brand_name: 'Havells',       warranty_email: 'consumer@havells.com',    toll_free: '1800-11-0303',   portal_url: 'havells.com/support' },
  OnePlus:        { brand_name: 'OnePlus',       warranty_email: 'support@oneplus.com',     toll_free: '1800-102-8411',  portal_url: 'oneplus.com/in/support' },
  Realme:         { brand_name: 'Realme',        warranty_email: 'care@realme.com',         toll_free: '1800-102-2777',  portal_url: 'realme.com/in/support' },
  Xiaomi:         { brand_name: 'Xiaomi',        warranty_email: 'care@mi.com',             toll_free: '1800-103-6286',  portal_url: 'mi.com/in/support' },
  Oppo:           { brand_name: 'Oppo',          warranty_email: 'support@oppo.com',        toll_free: '1800-103-2777',  portal_url: 'oppo.com/in/support' },
  Vivo:           { brand_name: 'Vivo',          warranty_email: 'support@vivo.com',        toll_free: '1800-208-3388',  portal_url: 'vivo.com/in/support' },
  Asus:           { brand_name: 'Asus',          warranty_email: 'support@asus.com',        toll_free: '1800-2090-365',  portal_url: 'asus.com/in/support' },
  Acer:           { brand_name: 'Acer',          warranty_email: 'support@acer.com',        toll_free: '1800-11-1100',   portal_url: 'acer.com/in/support' },
  'Wooden Street':{ brand_name: 'Wooden Street', warranty_email: 'support@woodenstreet.com',toll_free: '1800-209-5040',  portal_url: 'woodenstreet.com/support' },
}

const DEFAULT_CONTACT: BrandContact = {
  brand_name:     'Brand',
  warranty_email: 'warranty@brand.com',
  toll_free:      'Check brand website',
  portal_url:     'Check brand website',
}

/**
 * Look up a brand's contact details.
 * Does a case-insensitive match so "samsung", "SAMSUNG", "Samsung" all work.
 */
export function getBrandContact(brandName: string): BrandContact {
  const key = Object.keys(BRAND_CONTACTS).find(
    k => k.toLowerCase() === brandName.toLowerCase()
  )
  return key ? BRAND_CONTACTS[key] : DEFAULT_CONTACT
}

/**
 * Returns all brands — useful for a brand dropdown or search.
 */
export function getAllBrands(): string[] {
  return Object.keys(BRAND_CONTACTS).sort()
}