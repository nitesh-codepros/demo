export interface BillingPeriod {
  pbp_id: string;
  interval_type: string;
  interval_count: number;
  label: string;
  price: string;
  currency: string;
  is_current: boolean;
  is_limited: boolean;
  is_archived: boolean;
  offers: unknown[];
}

export interface Plan {
  plan_id: string;
  plan_name: string;
  description: string | null;
  billing_periods: BillingPeriod[];
}

export interface ProductImage {
  url: string;
  order: number;
}

export interface VAT {
  is_vat_active: boolean;
  vat_type: string;
  vat_percentage: string | null;
}

export interface Product {
  product_id: string;
  name: string;
  description: string;
  type: string;
  is_active: boolean;
  terms_and_conditions: string;
  features_and_benefits: string;
  vat: VAT;
  product_image: ProductImage[];
  plan: Plan[];
  total_subscribers: string;
  created_at: string;
  updated_at: string;
}

export interface ProductsResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Product[];
}

export interface CheckoutFormData {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  shippingAddress: string;
  sameAsBilling: boolean;
}
