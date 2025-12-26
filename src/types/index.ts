export type UserRole = 'customer' | 'admin'
export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
export type PaymentMethod = 'cod' | 'bank_transfer'

export interface Product {
  id: string
  name: string
  slug: string
  description: string | null
  short_description: string | null
  price: number
  stock_quantity: number
  is_active: boolean
  created_at: string
  updated_at: string
  images?: ProductImage[]
}

export interface ProductImage {
  id: string
  product_id: string
  image_url: string
  alt_text: string | null
  is_primary: boolean
  display_order: number
  created_at: string
}

export interface UserProfile {
  id: string
  email: string | null
  full_name: string | null
  role: UserRole
  created_at: string
  updated_at: string
}

export interface Address {
  id: string
  user_id: string | null
  full_name: string
  phone: string | null
  address_line1: string
  address_line2: string | null
  city: string
  state: string | null
  postal_code: string
  country: string
  is_default: boolean
  created_at: string
  updated_at: string
}

export interface Cart {
  id: string
  user_id: string | null
  created_at: string
  updated_at: string
  items?: CartItem[]
}

export interface CartItem {
  id: string
  cart_id: string
  product_id: string
  quantity: number
  created_at: string
  updated_at: string
  product?: Product
}

export interface Order {
  id: string
  user_id: string | null
  order_number: string
  status: OrderStatus
  total_amount: number
  shipping_amount: number
  subtotal: number
  payment_method?: PaymentMethod
  shipping_address: Address
  billing_address: Address | null
  email: string
  phone: string | null
  notes: string | null
  created_at: string
  updated_at: string
  items?: OrderItem[]
}

export interface OrderItem {
  id: string
  order_id: string
  product_id: string
  product_name: string
  product_slug: string
  product_image_url: string | null
  price: number
  quantity: number
  subtotal: number
  created_at: string
}

export interface CheckoutFormData {
  email: string
  full_name: string
  phone: string
  address_line1: string
  address_line2?: string
  city: string
  state: string
  postal_code: string
  country: string
  save_address?: boolean
}
