// ─── Warranty status ──────────────────────────────────────────────
export type WarrantyStatus = 'active' | 'expiring' | 'expired'

export type ProductCategory = 'Electronics' | 'Appliances' | 'Furniture' | 'Other'

export type ClaimStatus = 'Submitted' | 'In review' | 'Awaiting parts' | 'Resolved'

export type IssueType =
  | 'Physical damage'
  | 'Manufacturing defect'
  | 'Performance issue'
  | 'Electrical fault'

export type ResolutionType = 'Repair' | 'Replacement' | 'Refund'

// ─── Database row types ───────────────────────────────────────────
export interface User {
  id:           string
  full_name:    string
  mobile:       string
  email:        string
  created_at:   string
}

export interface Product {
  id:                 string
  user_id:            string
  name:               string
  brand:              string
  category:           ProductCategory
  serial_number?:     string
  purchase_date:      string        // stored as YYYY-MM-DD
  warranty_months:    number
  store_name?:        string
  invoice_number?:    string
  invoice_image_url?: string
  price?:             string
  created_at:         string
}

export interface Claim {
  id:                   string
  user_id:              string
  product_id:           string
  tracking_id:          string
  issue_type:           IssueType
  description:          string
  resolution_preferred: ResolutionType
  contact_name:         string
  contact_mobile:       string
  contact_email:        string
  service_address?:     string
  status:               ClaimStatus
  created_at:           string
  product?:             Product      // joined when fetched with product details
}

export interface BrandContact {
  brand_name:     string
  warranty_email: string
  toll_free:      string
  portal_url:     string
}

// ─── Form input types (for React Hook Form) ───────────────────────
export interface AddProductFormData {
  name:             string
  brand:            string
  category:         ProductCategory
  serial_number:    string
  purchase_date:    string
  warranty_months:  number
  store_name:       string
  invoice_number:   string
  price:            string
}

export interface ClaimFormData {
  product_id:           string
  issue_type:           IssueType
  description:          string
  resolution_preferred: ResolutionType
  contact_name:         string
  contact_mobile:       string
  contact_email:        string
  service_address:      string
  city:                 string
  pin_code:             string
}

export interface RegisterFormData {
  full_name:  string
  email:      string
  mobile:     string
  password:   string
}

export interface LoginFormData {
  email:    string
  password: string
}

// ─── API response wrapper ─────────────────────────────────────────
export interface ApiResponse<T> {
  data:     T | null
  error:    string | null
  success:  boolean
}