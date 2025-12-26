// ============================================
// USER TYPES
// ============================================

export interface User {
  id: string
  email: string
  name: string | null
  phone: string | null
  avatar: string | null
  role: UserRole
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

export type UserRole = 'CUSTOMER' | 'SELLER' | 'ADMIN' | 'SUPER_ADMIN'

export interface Address {
  id: string
  userId: string
  type: AddressType
  name: string
  phone: string
  street: string
  city: string
  state: string
  postalCode: string
  country: string
  landmark: string | null
  isDefault: boolean
}

export type AddressType = 'HOME' | 'WORK' | 'OTHER'

// ============================================
// PRODUCT TYPES
// ============================================

export interface Product {
  id: string
  name: string
  slug: string
  description: string
  shortDescription: string | null
  sku: string
  price: number
  compareAtPrice: number | null
  costPrice: number | null
  categoryId: string
  subcategoryId?: string
  brandId: string | null
  stock: number
  lowStockThreshold: number
  trackInventory: boolean
  status: ProductStatus
  isActive: boolean
  isFeatured: boolean
  isDeal?: boolean
  isNew?: boolean
  metaTitle: string | null
  metaDescription: string | null
  viewCount: number
  soldCount: number
  createdAt: Date
  updatedAt: Date
  category?: Category
  brand?: Brand
  images?: ProductImage[]
  variants?: ProductVariant[]
  reviews?: Review[]
  averageRating?: number
  reviewCount?: number
}

export type ProductStatus = 'DRAFT' | 'ACTIVE' | 'ARCHIVED'

export interface ProductImage {
  id: string
  productId: string
  url: string
  alt: string | null
  sortOrder: number
  isPrimary: boolean
}

export interface ProductVariant {
  id: string
  productId: string
  name: string
  sku: string
  price: number
  stock: number
  isActive: boolean
  color: string | null
  size: string | null
  material: string | null
}

// ============================================
// CATEGORY TYPES
// ============================================

export interface Category {
  id: string
  name: string
  slug: string
  description: string | null
  image: string | null
  icon: string | null
  parentId: string | null
  isActive: boolean
  sortOrder: number
  parent?: Category
  children?: Category[]
  productCount?: number
}

// ============================================
// BRAND TYPES
// ============================================

export interface Brand {
  id: string
  name: string
  slug: string
  logo: string | null
  description: string | null
  isActive: boolean
}

// ============================================
// REVIEW TYPES
// ============================================

export interface Review {
  id: string
  userId: string
  productId: string
  rating: number
  title: string | null
  comment: string | null
  images: string[]
  isVerified: boolean
  isApproved: boolean
  helpful: number
  createdAt: Date
  user?: Pick<User, 'id' | 'name' | 'avatar'>
}

// ============================================
// CART TYPES
// ============================================

export interface Cart {
  id: string
  userId: string
  couponId: string | null
  items: CartItem[]
  coupon?: Coupon
  subtotal: number
  discount: number
  total: number
}

export interface CartItem {
  id: string
  cartId: string
  productId: string
  variantId: string | null
  quantity: number
  product: Product
  variant?: ProductVariant
}

// ============================================
// ORDER TYPES
// ============================================

export interface Order {
  id: string
  orderNumber: string
  userId: string
  addressId: string
  subtotal: number
  discount: number
  tax: number
  shippingCost: number
  total: number
  status: OrderStatus
  paymentStatus: PaymentStatus
  paymentMethod: PaymentMethod
  couponId: string | null
  couponCode: string | null
  trackingNumber: string | null
  shippedAt: Date | null
  deliveredAt: Date | null
  notes: string | null
  adminNotes: string | null
  createdAt: Date
  updatedAt: Date
  user?: User
  address?: Address
  items?: OrderItem[]
  timeline?: OrderTimeline[]
}

export type OrderStatus =
  | 'PENDING'
  | 'CONFIRMED'
  | 'PROCESSING'
  | 'SHIPPED'
  | 'OUT_FOR_DELIVERY'
  | 'DELIVERED'
  | 'CANCELLED'
  | 'RETURNED'
  | 'REFUNDED'

export type PaymentStatus =
  | 'PENDING'
  | 'PAID'
  | 'FAILED'
  | 'REFUNDED'
  | 'PARTIALLY_REFUNDED'

export type PaymentMethod =
  | 'COD'
  | 'CARD'
  | 'UPI'
  | 'NETBANKING'
  | 'WALLET'
  | 'EMI'

export interface OrderItem {
  id: string
  orderId: string
  productId: string
  variantId: string | null
  name: string
  sku: string
  price: number
  quantity: number
  total: number
  color: string | null
  size: string | null
  product?: Product
}

export interface OrderTimeline {
  id: string
  orderId: string
  status: string
  message: string
  createdAt: Date
}

// ============================================
// COUPON TYPES
// ============================================

export interface Coupon {
  id: string
  code: string
  description: string | null
  type: CouponType
  value: number
  minOrderValue: number | null
  maxDiscount: number | null
  usageLimit: number | null
  usageCount: number
  perUserLimit: number
  startDate: Date | null
  endDate: Date | null
  isActive: boolean
}

export type CouponType = 'PERCENTAGE' | 'FIXED' | 'FREE_SHIPPING'

// ============================================
// WISHLIST TYPES
// ============================================

export interface WishlistItem {
  id: string
  userId: string
  productId: string
  createdAt: Date
  product?: Product
}

// ============================================
// NOTIFICATION TYPES
// ============================================

export interface Notification {
  id: string
  userId: string
  type: NotificationType
  title: string
  message: string
  data: Record<string, unknown> | null
  isRead: boolean
  createdAt: Date
}

export type NotificationType =
  | 'ORDER_UPDATE'
  | 'PRICE_DROP'
  | 'BACK_IN_STOCK'
  | 'PROMOTION'
  | 'SYSTEM'

// ============================================
// BANNER TYPES
// ============================================

export interface Banner {
  id: string
  title: string
  subtitle: string | null
  image: string
  mobileImage: string | null
  link: string | null
  position: BannerPosition
  sortOrder: number
  isActive: boolean
  startDate: Date | null
  endDate: Date | null
}

export type BannerPosition = 'HERO' | 'SIDEBAR' | 'CATEGORY' | 'FOOTER'

// ============================================
// API RESPONSE TYPES
// ============================================

export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  limit: number
  totalPages: number
  hasNext: boolean
  hasPrev: boolean
}

export interface FilterOptions {
  categories?: string[]
  brands?: string[]
  priceMin?: number
  priceMax?: number
  rating?: number
  inStock?: boolean
  sortBy?: 'price_asc' | 'price_desc' | 'newest' | 'popular' | 'rating'
}

export interface SearchParams {
  query?: string
  page?: number
  limit?: number
  filters?: FilterOptions
}
