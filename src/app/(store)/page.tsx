"use client"

import { HeroBanner } from "@/components/shared/hero-banner"
import { CategoryGrid } from "@/components/shared/category-grid"
import { ProductCarousel } from "@/components/shared/product-carousel"
import { DealsGrid } from "@/components/shared/deal-card"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Zap, Truck, Shield, Gift, Percent, Star } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

// Mock Data - In production, this would come from API/database
const heroBanners = [
  {
    id: "1",
    title: "New Year Sale",
    subtitle: "Up to 70% off on Electronics, Fashion & More",
    image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1600&h=600&fit=crop",
    link: "/deals",
    ctaText: "Shop Now",
    textColor: "light" as const,
  },
  {
    id: "2",
    title: "Fashion Week Special",
    subtitle: "Trendy styles at amazing prices",
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=1600&h=600&fit=crop",
    link: "/category/fashion",
    ctaText: "Explore Fashion",
    textColor: "light" as const,
  },
  {
    id: "3",
    title: "Tech Deals",
    subtitle: "Latest gadgets at best prices",
    image: "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=1600&h=600&fit=crop",
    link: "/category/electronics",
    ctaText: "Shop Electronics",
    textColor: "light" as const,
  },
]

const categories = [
  { id: "1", name: "Electronics", slug: "electronics", image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=400&fit=crop", productCount: 2500 },
  { id: "2", name: "Fashion", slug: "fashion", image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=400&fit=crop", productCount: 5000 },
  { id: "3", name: "Home & Living", slug: "home-living", image: "https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=400&h=400&fit=crop", productCount: 1800 },
  { id: "4", name: "Beauty", slug: "beauty", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=400&fit=crop", productCount: 3200 },
  { id: "5", name: "Sports", slug: "sports", image: "https://images.unsplash.com/photo-1461896836934-48e20e1c5b1d?w=400&h=400&fit=crop", productCount: 1500 },
  { id: "6", name: "Books", slug: "books", image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=400&fit=crop", productCount: 8000 },
]

const featuredProducts = [
  {
    id: "1",
    name: "Apple iPhone 15 Pro Max 256GB - Natural Titanium",
    slug: "apple-iphone-15-pro-max-256gb",
    description: "The most powerful iPhone ever with A17 Pro chip",
    shortDescription: "A17 Pro chip, 48MP camera, Titanium design",
    sku: "SKU-IP15PM-256-NT",
    price: 159900,
    compareAtPrice: 169900,
    costPrice: 140000,
    categoryId: "electronics",
    brandId: "apple",
    stock: 50,
    lowStockThreshold: 10,
    trackInventory: true,
    status: "ACTIVE" as const,
    isActive: true,
    isFeatured: true,
    metaTitle: null,
    metaDescription: null,
    viewCount: 15000,
    soldCount: 850,
    createdAt: new Date(),
    updatedAt: new Date(),
    images: [{ id: "1", productId: "1", url: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500&h=500&fit=crop", alt: "iPhone 15 Pro Max", sortOrder: 0, isPrimary: true }],
    brand: { id: "apple", name: "Apple", slug: "apple", logo: null, description: null, isActive: true },
    averageRating: 4.8,
    reviewCount: 2450,
  },
  {
    id: "2",
    name: "Samsung Galaxy S24 Ultra 512GB - Titanium Black",
    slug: "samsung-galaxy-s24-ultra-512gb",
    description: "Galaxy AI is here with the most powerful Galaxy",
    shortDescription: "Galaxy AI, S Pen, 200MP Camera",
    sku: "SKU-S24U-512-TB",
    price: 134999,
    compareAtPrice: 149999,
    costPrice: 110000,
    categoryId: "electronics",
    brandId: "samsung",
    stock: 75,
    lowStockThreshold: 10,
    trackInventory: true,
    status: "ACTIVE" as const,
    isActive: true,
    isFeatured: true,
    metaTitle: null,
    metaDescription: null,
    viewCount: 12000,
    soldCount: 650,
    createdAt: new Date(),
    updatedAt: new Date(),
    images: [{ id: "2", productId: "2", url: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500&h=500&fit=crop", alt: "Samsung S24 Ultra", sortOrder: 0, isPrimary: true }],
    brand: { id: "samsung", name: "Samsung", slug: "samsung", logo: null, description: null, isActive: true },
    averageRating: 4.7,
    reviewCount: 1850,
  },
  {
    id: "3",
    name: "Sony WH-1000XM5 Wireless Noise Cancelling Headphones",
    slug: "sony-wh-1000xm5-headphones",
    description: "Industry-leading noise cancellation with Auto NC Optimizer",
    shortDescription: "30hr battery, Multipoint connection",
    sku: "SKU-WH1000XM5-BK",
    price: 29990,
    compareAtPrice: 34990,
    costPrice: 22000,
    categoryId: "electronics",
    brandId: "sony",
    stock: 120,
    lowStockThreshold: 20,
    trackInventory: true,
    status: "ACTIVE" as const,
    isActive: true,
    isFeatured: true,
    metaTitle: null,
    metaDescription: null,
    viewCount: 8500,
    soldCount: 1200,
    createdAt: new Date(),
    updatedAt: new Date(),
    images: [{ id: "3", productId: "3", url: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&h=500&fit=crop", alt: "Sony WH-1000XM5", sortOrder: 0, isPrimary: true }],
    brand: { id: "sony", name: "Sony", slug: "sony", logo: null, description: null, isActive: true },
    averageRating: 4.9,
    reviewCount: 3200,
  },
  {
    id: "4",
    name: "MacBook Pro 14-inch M3 Pro - Space Black",
    slug: "macbook-pro-14-m3-pro",
    description: "Supercharged by M3 Pro for demanding workflows",
    shortDescription: "M3 Pro chip, 18GB RAM, 512GB SSD",
    sku: "SKU-MBP14-M3P-512",
    price: 199900,
    compareAtPrice: 219900,
    costPrice: 175000,
    categoryId: "electronics",
    brandId: "apple",
    stock: 30,
    lowStockThreshold: 5,
    trackInventory: true,
    status: "ACTIVE" as const,
    isActive: true,
    isFeatured: false,
    metaTitle: null,
    metaDescription: null,
    viewCount: 6500,
    soldCount: 280,
    createdAt: new Date(),
    updatedAt: new Date(),
    images: [{ id: "4", productId: "4", url: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&h=500&fit=crop", alt: "MacBook Pro 14", sortOrder: 0, isPrimary: true }],
    brand: { id: "apple", name: "Apple", slug: "apple", logo: null, description: null, isActive: true },
    averageRating: 4.9,
    reviewCount: 890,
  },
  {
    id: "5",
    name: "Nike Air Jordan 1 Retro High OG - Chicago",
    slug: "nike-air-jordan-1-retro-chicago",
    description: "The iconic colorway that started it all",
    shortDescription: "Premium leather, Air cushioning",
    sku: "SKU-AJ1-CHI-10",
    price: 16995,
    compareAtPrice: 18995,
    costPrice: 12000,
    categoryId: "fashion",
    brandId: "nike",
    stock: 45,
    lowStockThreshold: 10,
    trackInventory: true,
    status: "ACTIVE" as const,
    isActive: true,
    isFeatured: true,
    metaTitle: null,
    metaDescription: null,
    viewCount: 9800,
    soldCount: 420,
    createdAt: new Date(),
    updatedAt: new Date(),
    images: [{ id: "5", productId: "5", url: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=500&h=500&fit=crop", alt: "Air Jordan 1 Chicago", sortOrder: 0, isPrimary: true }],
    brand: { id: "nike", name: "Nike", slug: "nike", logo: null, description: null, isActive: true },
    averageRating: 4.8,
    reviewCount: 1560,
  },
  {
    id: "6",
    name: "Dyson V15 Detect Absolute Vacuum Cleaner",
    slug: "dyson-v15-detect-absolute",
    description: "Reveals hidden dust with laser detection",
    shortDescription: "Laser dust detection, 60min runtime",
    sku: "SKU-DYS-V15-ABS",
    price: 62900,
    compareAtPrice: 69900,
    costPrice: 48000,
    categoryId: "home-living",
    brandId: "dyson",
    stock: 25,
    lowStockThreshold: 5,
    trackInventory: true,
    status: "ACTIVE" as const,
    isActive: true,
    isFeatured: false,
    metaTitle: null,
    metaDescription: null,
    viewCount: 5400,
    soldCount: 180,
    createdAt: new Date(),
    updatedAt: new Date(),
    images: [{ id: "6", productId: "6", url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=500&fit=crop", alt: "Dyson V15 Detect", sortOrder: 0, isPrimary: true }],
    brand: { id: "dyson", name: "Dyson", slug: "dyson", logo: null, description: null, isActive: true },
    averageRating: 4.7,
    reviewCount: 680,
  },
]

const deals = [
  {
    id: "1",
    title: "boAt Rockerz 450 Bluetooth Headphones",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
    originalPrice: 2990,
    salePrice: 999,
    endTime: new Date(Date.now() + 24 * 60 * 60 * 1000),
    link: "/products/boat-rockerz-450",
    soldCount: 1850,
    totalStock: 2000,
  },
  {
    id: "2",
    title: "Noise ColorFit Pro 4 Smartwatch",
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400&h=400&fit=crop",
    originalPrice: 5999,
    salePrice: 2499,
    endTime: new Date(Date.now() + 18 * 60 * 60 * 1000),
    link: "/products/noise-colorfit-pro-4",
    soldCount: 920,
    totalStock: 1000,
  },
  {
    id: "3",
    title: "JBL Flip 6 Portable Bluetooth Speaker",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop",
    originalPrice: 14999,
    salePrice: 8999,
    endTime: new Date(Date.now() + 12 * 60 * 60 * 1000),
    link: "/products/jbl-flip-6",
    soldCount: 450,
    totalStock: 500,
  },
  {
    id: "4",
    title: "Samsung 32 inch Smart Monitor M5",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=400&fit=crop",
    originalPrice: 32990,
    salePrice: 21990,
    endTime: new Date(Date.now() + 8 * 60 * 60 * 1000),
    link: "/products/samsung-m5-monitor",
    soldCount: 280,
    totalStock: 300,
  },
  {
    id: "5",
    title: "Philips Air Fryer HD9270",
    image: "https://images.unsplash.com/photo-1626509653291-18d9a934b9db?w=400&h=400&fit=crop",
    originalPrice: 12995,
    salePrice: 7999,
    endTime: new Date(Date.now() + 6 * 60 * 60 * 1000),
    link: "/products/philips-air-fryer",
    soldCount: 380,
    totalStock: 400,
  },
]

const newArrivals = [
  {
    id: "7",
    name: "Apple Watch Series 9 GPS 45mm",
    slug: "apple-watch-series-9-gps-45mm",
    description: "More powerful than ever",
    shortDescription: "S9 chip, Double Tap gesture",
    sku: "SKU-AWS9-45-MN",
    price: 44900,
    compareAtPrice: null,
    costPrice: 38000,
    categoryId: "electronics",
    brandId: "apple",
    stock: 60,
    lowStockThreshold: 10,
    trackInventory: true,
    status: "ACTIVE" as const,
    isActive: true,
    isFeatured: false,
    metaTitle: null,
    metaDescription: null,
    viewCount: 3200,
    soldCount: 150,
    createdAt: new Date(),
    updatedAt: new Date(),
    images: [{ id: "7", productId: "7", url: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=500&h=500&fit=crop", alt: "Apple Watch Series 9", sortOrder: 0, isPrimary: true }],
    brand: { id: "apple", name: "Apple", slug: "apple", logo: null, description: null, isActive: true },
    averageRating: 4.6,
    reviewCount: 320,
  },
  {
    id: "8",
    name: "Levi's 501 Original Fit Jeans - Dark Wash",
    slug: "levis-501-original-fit-jeans-dark-wash",
    description: "The iconic original. Straightforward and timeless.",
    shortDescription: "100% Cotton, Button fly",
    sku: "SKU-LV501-DW-32",
    price: 4299,
    compareAtPrice: 5999,
    costPrice: 2800,
    categoryId: "fashion",
    brandId: "levis",
    stock: 200,
    lowStockThreshold: 20,
    trackInventory: true,
    status: "ACTIVE" as const,
    isActive: true,
    isFeatured: false,
    metaTitle: null,
    metaDescription: null,
    viewCount: 4500,
    soldCount: 380,
    createdAt: new Date(),
    updatedAt: new Date(),
    images: [{ id: "8", productId: "8", url: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&h=500&fit=crop", alt: "Levi's 501 Jeans", sortOrder: 0, isPrimary: true }],
    brand: { id: "levis", name: "Levi's", slug: "levis", logo: null, description: null, isActive: true },
    averageRating: 4.5,
    reviewCount: 890,
  },
  {
    id: "9",
    name: "Samsung 65 inch Crystal 4K UHD Smart TV",
    slug: "samsung-65-crystal-4k-uhd-smart-tv",
    description: "Crystal clear, colorful picture in stunning 4K",
    shortDescription: "Crystal Processor 4K, HDR, Tizen OS",
    sku: "SKU-SAM-65CU8000",
    price: 74990,
    compareAtPrice: 89990,
    costPrice: 58000,
    categoryId: "electronics",
    brandId: "samsung",
    stock: 40,
    lowStockThreshold: 5,
    trackInventory: true,
    status: "ACTIVE" as const,
    isActive: true,
    isFeatured: false,
    metaTitle: null,
    metaDescription: null,
    viewCount: 7800,
    soldCount: 220,
    createdAt: new Date(),
    updatedAt: new Date(),
    images: [{ id: "9", productId: "9", url: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500&h=500&fit=crop", alt: "Samsung 65 inch TV", sortOrder: 0, isPrimary: true }],
    brand: { id: "samsung", name: "Samsung", slug: "samsung", logo: null, description: null, isActive: true },
    averageRating: 4.6,
    reviewCount: 560,
  },
  {
    id: "10",
    name: "The North Face Thermoball Eco Jacket",
    slug: "north-face-thermoball-eco-jacket",
    description: "Sustainable warmth with recycled materials",
    shortDescription: "Recycled insulation, Water-resistant",
    sku: "SKU-TNF-TBE-L",
    price: 15990,
    compareAtPrice: 19990,
    costPrice: 11000,
    categoryId: "fashion",
    brandId: "thenorthface",
    stock: 80,
    lowStockThreshold: 15,
    trackInventory: true,
    status: "ACTIVE" as const,
    isActive: true,
    isFeatured: false,
    metaTitle: null,
    metaDescription: null,
    viewCount: 2900,
    soldCount: 120,
    createdAt: new Date(),
    updatedAt: new Date(),
    images: [{ id: "10", productId: "10", url: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&h=500&fit=crop", alt: "North Face Jacket", sortOrder: 0, isPrimary: true }],
    brand: { id: "thenorthface", name: "The North Face", slug: "the-north-face", logo: null, description: null, isActive: true },
    averageRating: 4.7,
    reviewCount: 340,
  },
  {
    id: "11",
    name: "Kindle Paperwhite 11th Gen - 6.8 inch",
    slug: "kindle-paperwhite-11th-gen",
    description: "Our thinnest, lightest Kindle Paperwhite yet",
    shortDescription: "6.8 inch display, Adjustable warm light",
    sku: "SKU-KPW-11-8GB",
    price: 14999,
    compareAtPrice: null,
    costPrice: 11000,
    categoryId: "electronics",
    brandId: "amazon",
    stock: 100,
    lowStockThreshold: 15,
    trackInventory: true,
    status: "ACTIVE" as const,
    isActive: true,
    isFeatured: false,
    metaTitle: null,
    metaDescription: null,
    viewCount: 5600,
    soldCount: 450,
    createdAt: new Date(),
    updatedAt: new Date(),
    images: [{ id: "11", productId: "11", url: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=500&h=500&fit=crop", alt: "Kindle Paperwhite", sortOrder: 0, isPrimary: true }],
    brand: { id: "amazon", name: "Amazon", slug: "amazon", logo: null, description: null, isActive: true },
    averageRating: 4.8,
    reviewCount: 1240,
  },
  {
    id: "12",
    name: "Nintendo Switch OLED Model - White",
    slug: "nintendo-switch-oled-white",
    description: "7-inch OLED screen with vibrant colors",
    shortDescription: "OLED Display, Wide adjustable stand",
    sku: "SKU-NSW-OLED-WH",
    price: 34999,
    compareAtPrice: 39999,
    costPrice: 28000,
    categoryId: "electronics",
    brandId: "nintendo",
    stock: 35,
    lowStockThreshold: 10,
    trackInventory: true,
    status: "ACTIVE" as const,
    isActive: true,
    isFeatured: false,
    metaTitle: null,
    metaDescription: null,
    viewCount: 8900,
    soldCount: 280,
    createdAt: new Date(),
    updatedAt: new Date(),
    images: [{ id: "12", productId: "12", url: "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=500&h=500&fit=crop", alt: "Nintendo Switch OLED", sortOrder: 0, isPrimary: true }],
    brand: { id: "nintendo", name: "Nintendo", slug: "nintendo", logo: null, description: null, isActive: true },
    averageRating: 4.9,
    reviewCount: 890,
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <section className="container mx-auto px-4 pt-4">
        <HeroBanner banners={heroBanners} />
      </section>

      {/* Features Strip */}
      <section className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="flex items-center gap-3 p-4 hover:shadow-md transition-shadow">
            <div className="p-2 rounded-full bg-orange-100">
              <Truck className="h-5 w-5 text-orange-500" />
            </div>
            <div>
              <p className="font-medium text-sm">Free Shipping</p>
              <p className="text-xs text-muted-foreground">On orders over Rs.499</p>
            </div>
          </Card>
          <Card className="flex items-center gap-3 p-4 hover:shadow-md transition-shadow">
            <div className="p-2 rounded-full bg-green-100">
              <Shield className="h-5 w-5 text-green-500" />
            </div>
            <div>
              <p className="font-medium text-sm">Secure Payment</p>
              <p className="text-xs text-muted-foreground">100% Protected</p>
            </div>
          </Card>
          <Card className="flex items-center gap-3 p-4 hover:shadow-md transition-shadow">
            <div className="p-2 rounded-full bg-blue-100">
              <Gift className="h-5 w-5 text-blue-500" />
            </div>
            <div>
              <p className="font-medium text-sm">Easy Returns</p>
              <p className="text-xs text-muted-foreground">30-day policy</p>
            </div>
          </Card>
          <Card className="flex items-center gap-3 p-4 hover:shadow-md transition-shadow">
            <div className="p-2 rounded-full bg-purple-100">
              <Percent className="h-5 w-5 text-purple-500" />
            </div>
            <div>
              <p className="font-medium text-sm">Best Prices</p>
              <p className="text-xs text-muted-foreground">Guaranteed</p>
            </div>
          </Card>
        </div>
      </section>

      {/* Categories */}
      <section className="container mx-auto px-4">
        <CategoryGrid categories={categories} title="Shop by Category" />
      </section>

      {/* Flash Deals */}
      <section className="container mx-auto px-4">
        <DealsGrid
          title="Flash Deals"
          subtitle="Hurry up! Limited time offers"
          deals={deals}
        />
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4">
        <ProductCarousel
          title="Featured Products"
          subtitle="Handpicked just for you"
          products={featuredProducts}
          viewAllLink="/products?featured=true"
        />
      </section>

      {/* Promotional Banners */}
      <section className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-2 gap-4">
          <Link href="/category/electronics">
            <Card className="relative overflow-hidden h-48 group cursor-pointer">
              <Image
                src="https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800&h=400&fit=crop"
                alt="Electronics Sale"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent" />
              <div className="absolute inset-0 p-6 flex flex-col justify-center text-white">
                <Badge className="w-fit mb-2 bg-orange-500">Up to 40% Off</Badge>
                <h3 className="text-2xl font-bold mb-1">Electronics Sale</h3>
                <p className="text-white/80">Laptops, Phones & More</p>
              </div>
            </Card>
          </Link>
          <Link href="/category/fashion">
            <Card className="relative overflow-hidden h-48 group cursor-pointer">
              <Image
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&h=400&fit=crop"
                alt="Fashion Deals"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent" />
              <div className="absolute inset-0 p-6 flex flex-col justify-center text-white">
                <Badge className="w-fit mb-2 bg-pink-500">New Collection</Badge>
                <h3 className="text-2xl font-bold mb-1">Fashion Week</h3>
                <p className="text-white/80">Trending styles</p>
              </div>
            </Card>
          </Link>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="container mx-auto px-4">
        <ProductCarousel
          title="New Arrivals"
          subtitle="Fresh from our collection"
          products={newArrivals}
          viewAllLink="/new-arrivals"
        />
      </section>

      {/* Top Rated */}
      <section className="container mx-auto px-4">
        <ProductCarousel
          title="Top Rated"
          subtitle="Customer favorites"
          products={[...featuredProducts].sort((a, b) => (b.averageRating || 0) - (a.averageRating || 0))}
          viewAllLink="/products?sort=rating"
        />
      </section>

      {/* Brands Section */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold mb-6 text-center">Shop by Brand</h2>
        <div className="flex flex-wrap justify-center items-center gap-8">
          {["Apple", "Samsung", "Nike", "Sony", "Dyson", "Levi's"].map((brand) => (
            <Link
              key={brand}
              href={`/brand/${brand.toLowerCase().replace("'", "")}`}
              className="text-2xl font-bold text-muted-foreground hover:text-foreground transition-colors"
            >
              {brand}
            </Link>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-gradient-to-r from-orange-500 to-pink-500 py-12">
        <div className="container mx-auto px-4 text-center text-white">
          <Zap className="h-12 w-12 mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-2">Get Exclusive Deals</h2>
          <p className="text-white/80 mb-6 max-w-md mx-auto">
            Subscribe to our newsletter and get 10% off your first order plus exclusive access to deals!
          </p>
          <div className="flex gap-2 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <Button className="bg-white text-orange-500 hover:bg-white/90 px-6">
              Subscribe
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
