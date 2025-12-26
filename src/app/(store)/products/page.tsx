"use client"

import * as React from "react"
import { Suspense } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { motion } from "framer-motion"
import { Filter, SlidersHorizontal, Grid, List, X, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { RangeSlider } from "@/components/ui/slider"
import { ProductCard, ProductCardSkeleton } from "@/components/product/product-card"
import { cn, formatPrice } from "@/lib/utils"
import type { Product } from "@/types"

// Comprehensive mock data with all categories
const allProducts: Product[] = [
  // Electronics - Mobiles
  {
    id: "1",
    name: "Apple iPhone 15 Pro Max 256GB",
    slug: "apple-iphone-15-pro-max-256gb",
    description: "The most powerful iPhone ever",
    shortDescription: "A17 Pro chip, 48MP camera",
    sku: "SKU-IP15PM-256",
    price: 159900,
    compareAtPrice: 169900,
    costPrice: 140000,
    categoryId: "electronics",
    subcategoryId: "mobiles",
    brandId: "apple",
    stock: 50,
    lowStockThreshold: 10,
    trackInventory: true,
    status: "ACTIVE",
    isActive: true,
    isFeatured: true,
    isDeal: true,
    isNew: false,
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
    name: "Samsung Galaxy S24 Ultra 512GB",
    slug: "samsung-galaxy-s24-ultra-512gb",
    description: "Galaxy AI is here",
    shortDescription: "Galaxy AI, S Pen, 200MP Camera",
    sku: "SKU-S24U-512",
    price: 134999,
    compareAtPrice: 149999,
    costPrice: 110000,
    categoryId: "electronics",
    subcategoryId: "mobiles",
    brandId: "samsung",
    stock: 75,
    lowStockThreshold: 10,
    trackInventory: true,
    status: "ACTIVE",
    isActive: true,
    isFeatured: true,
    isDeal: true,
    isNew: true,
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
    name: "OnePlus 12 5G 256GB",
    slug: "oneplus-12-5g-256gb",
    description: "Flagship performance",
    shortDescription: "Snapdragon 8 Gen 3, 50MP Hasselblad",
    sku: "SKU-OP12-256",
    price: 64999,
    compareAtPrice: 69999,
    costPrice: 55000,
    categoryId: "electronics",
    subcategoryId: "mobiles",
    brandId: "oneplus",
    stock: 100,
    lowStockThreshold: 15,
    trackInventory: true,
    status: "ACTIVE",
    isActive: true,
    isFeatured: false,
    isDeal: false,
    isNew: true,
    metaTitle: null,
    metaDescription: null,
    viewCount: 8000,
    soldCount: 420,
    createdAt: new Date(),
    updatedAt: new Date(),
    images: [{ id: "3", productId: "3", url: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&h=500&fit=crop", alt: "OnePlus 12", sortOrder: 0, isPrimary: true }],
    brand: { id: "oneplus", name: "OnePlus", slug: "oneplus", logo: null, description: null, isActive: true },
    averageRating: 4.6,
    reviewCount: 980,
  },
  // Electronics - Audio
  {
    id: "4",
    name: "Sony WH-1000XM5 Wireless Headphones",
    slug: "sony-wh-1000xm5-headphones",
    description: "Industry-leading noise cancellation",
    shortDescription: "30hr battery, Multipoint",
    sku: "SKU-WH1000XM5",
    price: 29990,
    compareAtPrice: 34990,
    costPrice: 22000,
    categoryId: "electronics",
    subcategoryId: "audio",
    brandId: "sony",
    stock: 120,
    lowStockThreshold: 20,
    trackInventory: true,
    status: "ACTIVE",
    isActive: true,
    isFeatured: true,
    isDeal: true,
    isNew: false,
    metaTitle: null,
    metaDescription: null,
    viewCount: 8500,
    soldCount: 1200,
    createdAt: new Date(),
    updatedAt: new Date(),
    images: [{ id: "4", productId: "4", url: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&h=500&fit=crop", alt: "Sony WH-1000XM5", sortOrder: 0, isPrimary: true }],
    brand: { id: "sony", name: "Sony", slug: "sony", logo: null, description: null, isActive: true },
    averageRating: 4.9,
    reviewCount: 3200,
  },
  {
    id: "5",
    name: "Apple AirPods Pro 2nd Gen",
    slug: "apple-airpods-pro-2",
    description: "Active noise cancellation with transparency mode",
    shortDescription: "H2 chip, Spatial Audio",
    sku: "SKU-APP2",
    price: 24900,
    compareAtPrice: 26900,
    costPrice: 20000,
    categoryId: "electronics",
    subcategoryId: "audio",
    brandId: "apple",
    stock: 200,
    lowStockThreshold: 30,
    trackInventory: true,
    status: "ACTIVE",
    isActive: true,
    isFeatured: false,
    isDeal: false,
    isNew: false,
    metaTitle: null,
    metaDescription: null,
    viewCount: 9500,
    soldCount: 2100,
    createdAt: new Date(),
    updatedAt: new Date(),
    images: [{ id: "5", productId: "5", url: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=500&h=500&fit=crop", alt: "AirPods Pro", sortOrder: 0, isPrimary: true }],
    brand: { id: "apple", name: "Apple", slug: "apple", logo: null, description: null, isActive: true },
    averageRating: 4.8,
    reviewCount: 4500,
  },
  // Electronics - Laptops
  {
    id: "6",
    name: "MacBook Pro 14-inch M3 Pro",
    slug: "macbook-pro-14-m3-pro",
    description: "Apple M3 Pro chip for exceptional performance",
    shortDescription: "18hr battery, Liquid Retina XDR",
    sku: "SKU-MBP14M3P",
    price: 199900,
    compareAtPrice: 209900,
    costPrice: 175000,
    categoryId: "electronics",
    subcategoryId: "laptops",
    brandId: "apple",
    stock: 30,
    lowStockThreshold: 5,
    trackInventory: true,
    status: "ACTIVE",
    isActive: true,
    isFeatured: true,
    isDeal: false,
    isNew: true,
    metaTitle: null,
    metaDescription: null,
    viewCount: 7000,
    soldCount: 180,
    createdAt: new Date(),
    updatedAt: new Date(),
    images: [{ id: "6", productId: "6", url: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&h=500&fit=crop", alt: "MacBook Pro", sortOrder: 0, isPrimary: true }],
    brand: { id: "apple", name: "Apple", slug: "apple", logo: null, description: null, isActive: true },
    averageRating: 4.9,
    reviewCount: 890,
  },
  {
    id: "7",
    name: "Dell XPS 15 OLED Touch",
    slug: "dell-xps-15-oled",
    description: "Stunning 3.5K OLED touch display",
    shortDescription: "Intel Core i7, 16GB RAM, 512GB SSD",
    sku: "SKU-XPS15OLED",
    price: 159900,
    compareAtPrice: 179900,
    costPrice: 140000,
    categoryId: "electronics",
    subcategoryId: "laptops",
    brandId: "dell",
    stock: 25,
    lowStockThreshold: 5,
    trackInventory: true,
    status: "ACTIVE",
    isActive: true,
    isFeatured: false,
    isDeal: true,
    isNew: false,
    metaTitle: null,
    metaDescription: null,
    viewCount: 5500,
    soldCount: 150,
    createdAt: new Date(),
    updatedAt: new Date(),
    images: [{ id: "7", productId: "7", url: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=500&h=500&fit=crop", alt: "Dell XPS 15", sortOrder: 0, isPrimary: true }],
    brand: { id: "dell", name: "Dell", slug: "dell", logo: null, description: null, isActive: true },
    averageRating: 4.6,
    reviewCount: 620,
  },
  // Fashion - Men
  {
    id: "8",
    name: "Nike Air Jordan 1 Retro High",
    slug: "nike-air-jordan-1-retro-high",
    description: "Classic basketball sneaker",
    shortDescription: "Leather upper, Air-Sole unit",
    sku: "SKU-AJ1RH",
    price: 16995,
    compareAtPrice: 18995,
    costPrice: 12000,
    categoryId: "fashion",
    subcategoryId: "footwear",
    brandId: "nike",
    stock: 80,
    lowStockThreshold: 15,
    trackInventory: true,
    status: "ACTIVE",
    isActive: true,
    isFeatured: true,
    isDeal: true,
    isNew: false,
    metaTitle: null,
    metaDescription: null,
    viewCount: 11000,
    soldCount: 890,
    createdAt: new Date(),
    updatedAt: new Date(),
    images: [{ id: "8", productId: "8", url: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=500&h=500&fit=crop", alt: "Air Jordan 1", sortOrder: 0, isPrimary: true }],
    brand: { id: "nike", name: "Nike", slug: "nike", logo: null, description: null, isActive: true },
    averageRating: 4.8,
    reviewCount: 2100,
  },
  {
    id: "9",
    name: "Adidas Ultraboost 23",
    slug: "adidas-ultraboost-23",
    description: "Premium running shoe with Boost midsole",
    shortDescription: "Primeknit upper, Continental rubber",
    sku: "SKU-UB23",
    price: 14999,
    compareAtPrice: 16999,
    costPrice: 11000,
    categoryId: "fashion",
    subcategoryId: "footwear",
    brandId: "adidas",
    stock: 120,
    lowStockThreshold: 20,
    trackInventory: true,
    status: "ACTIVE",
    isActive: true,
    isFeatured: false,
    isDeal: false,
    isNew: true,
    metaTitle: null,
    metaDescription: null,
    viewCount: 8500,
    soldCount: 720,
    createdAt: new Date(),
    updatedAt: new Date(),
    images: [{ id: "9", productId: "9", url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop", alt: "Ultraboost 23", sortOrder: 0, isPrimary: true }],
    brand: { id: "adidas", name: "Adidas", slug: "adidas", logo: null, description: null, isActive: true },
    averageRating: 4.7,
    reviewCount: 1560,
  },
  {
    id: "10",
    name: "Levi's 501 Original Fit Jeans",
    slug: "levis-501-original-jeans",
    description: "The iconic original fit",
    shortDescription: "100% Cotton, Button fly",
    sku: "SKU-501ORG",
    price: 3999,
    compareAtPrice: 4999,
    costPrice: 2500,
    categoryId: "fashion",
    subcategoryId: "men",
    brandId: "levis",
    stock: 200,
    lowStockThreshold: 30,
    trackInventory: true,
    status: "ACTIVE",
    isActive: true,
    isFeatured: false,
    isDeal: true,
    isNew: false,
    metaTitle: null,
    metaDescription: null,
    viewCount: 6500,
    soldCount: 1100,
    createdAt: new Date(),
    updatedAt: new Date(),
    images: [{ id: "10", productId: "10", url: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&h=500&fit=crop", alt: "Levi's 501", sortOrder: 0, isPrimary: true }],
    brand: { id: "levis", name: "Levi's", slug: "levis", logo: null, description: null, isActive: true },
    averageRating: 4.5,
    reviewCount: 2800,
  },
  // Fashion - Women
  {
    id: "11",
    name: "Zara Floral Summer Dress",
    slug: "zara-floral-summer-dress",
    description: "Elegant floral print midi dress",
    shortDescription: "100% Viscose, A-line silhouette",
    sku: "SKU-ZFSD",
    price: 2999,
    compareAtPrice: 3999,
    costPrice: 1800,
    categoryId: "fashion",
    subcategoryId: "women",
    brandId: "zara",
    stock: 150,
    lowStockThreshold: 25,
    trackInventory: true,
    status: "ACTIVE",
    isActive: true,
    isFeatured: true,
    isDeal: true,
    isNew: true,
    metaTitle: null,
    metaDescription: null,
    viewCount: 9200,
    soldCount: 680,
    createdAt: new Date(),
    updatedAt: new Date(),
    images: [{ id: "11", productId: "11", url: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=500&h=500&fit=crop", alt: "Floral Dress", sortOrder: 0, isPrimary: true }],
    brand: { id: "zara", name: "Zara", slug: "zara", logo: null, description: null, isActive: true },
    averageRating: 4.4,
    reviewCount: 1420,
  },
  {
    id: "12",
    name: "H&M Oversized Blazer",
    slug: "hm-oversized-blazer",
    description: "Relaxed fit single-breasted blazer",
    shortDescription: "Polyester blend, Two buttons",
    sku: "SKU-HMOB",
    price: 3499,
    compareAtPrice: 4499,
    costPrice: 2200,
    categoryId: "fashion",
    subcategoryId: "women",
    brandId: "hm",
    stock: 100,
    lowStockThreshold: 15,
    trackInventory: true,
    status: "ACTIVE",
    isActive: true,
    isFeatured: false,
    isDeal: false,
    isNew: true,
    metaTitle: null,
    metaDescription: null,
    viewCount: 5800,
    soldCount: 420,
    createdAt: new Date(),
    updatedAt: new Date(),
    images: [{ id: "12", productId: "12", url: "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=500&h=500&fit=crop", alt: "Oversized Blazer", sortOrder: 0, isPrimary: true }],
    brand: { id: "hm", name: "H&M", slug: "hm", logo: null, description: null, isActive: true },
    averageRating: 4.3,
    reviewCount: 890,
  },
  // Home & Living
  {
    id: "13",
    name: "Dyson V15 Detect Absolute",
    slug: "dyson-v15-detect-absolute",
    description: "Most powerful cordless vacuum",
    shortDescription: "Laser dust detection, 60min runtime",
    sku: "SKU-V15DA",
    price: 62900,
    compareAtPrice: 69900,
    costPrice: 52000,
    categoryId: "home-living",
    subcategoryId: "kitchen",
    brandId: "dyson",
    stock: 40,
    lowStockThreshold: 8,
    trackInventory: true,
    status: "ACTIVE",
    isActive: true,
    isFeatured: true,
    isDeal: true,
    isNew: false,
    metaTitle: null,
    metaDescription: null,
    viewCount: 7200,
    soldCount: 340,
    createdAt: new Date(),
    updatedAt: new Date(),
    images: [{ id: "13", productId: "13", url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=500&fit=crop", alt: "Dyson V15", sortOrder: 0, isPrimary: true }],
    brand: { id: "dyson", name: "Dyson", slug: "dyson", logo: null, description: null, isActive: true },
    averageRating: 4.8,
    reviewCount: 1250,
  },
  {
    id: "14",
    name: "IKEA MALM Queen Bed Frame",
    slug: "ikea-malm-queen-bed",
    description: "Modern bed frame with storage",
    shortDescription: "Oak veneer, 4 storage boxes included",
    sku: "SKU-MALMQ",
    price: 24990,
    compareAtPrice: 29990,
    costPrice: 18000,
    categoryId: "home-living",
    subcategoryId: "furniture",
    brandId: "ikea",
    stock: 25,
    lowStockThreshold: 5,
    trackInventory: true,
    status: "ACTIVE",
    isActive: true,
    isFeatured: false,
    isDeal: true,
    isNew: false,
    metaTitle: null,
    metaDescription: null,
    viewCount: 4500,
    soldCount: 180,
    createdAt: new Date(),
    updatedAt: new Date(),
    images: [{ id: "14", productId: "14", url: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500&h=500&fit=crop", alt: "MALM Bed", sortOrder: 0, isPrimary: true }],
    brand: { id: "ikea", name: "IKEA", slug: "ikea", logo: null, description: null, isActive: true },
    averageRating: 4.5,
    reviewCount: 680,
  },
  {
    id: "15",
    name: "Philips Hue White Ambiance Starter Kit",
    slug: "philips-hue-starter-kit",
    description: "Smart LED lighting system",
    shortDescription: "3 bulbs + Bridge, Voice control",
    sku: "SKU-HWASK",
    price: 12999,
    compareAtPrice: 14999,
    costPrice: 9500,
    categoryId: "home-living",
    subcategoryId: "lighting",
    brandId: "philips",
    stock: 80,
    lowStockThreshold: 15,
    trackInventory: true,
    status: "ACTIVE",
    isActive: true,
    isFeatured: false,
    isDeal: false,
    isNew: true,
    metaTitle: null,
    metaDescription: null,
    viewCount: 6100,
    soldCount: 520,
    createdAt: new Date(),
    updatedAt: new Date(),
    images: [{ id: "15", productId: "15", url: "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=500&h=500&fit=crop", alt: "Philips Hue", sortOrder: 0, isPrimary: true }],
    brand: { id: "philips", name: "Philips", slug: "philips", logo: null, description: null, isActive: true },
    averageRating: 4.6,
    reviewCount: 1100,
  },
  // Beauty
  {
    id: "16",
    name: "Maybelline Fit Me Foundation",
    slug: "maybelline-fit-me-foundation",
    description: "Natural coverage foundation",
    shortDescription: "Matte + Poreless, SPF 18",
    sku: "SKU-MFMF",
    price: 599,
    compareAtPrice: 799,
    costPrice: 350,
    categoryId: "beauty",
    subcategoryId: "makeup",
    brandId: "maybelline",
    stock: 300,
    lowStockThreshold: 50,
    trackInventory: true,
    status: "ACTIVE",
    isActive: true,
    isFeatured: false,
    isDeal: true,
    isNew: false,
    metaTitle: null,
    metaDescription: null,
    viewCount: 12000,
    soldCount: 3500,
    createdAt: new Date(),
    updatedAt: new Date(),
    images: [{ id: "16", productId: "16", url: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500&h=500&fit=crop", alt: "Fit Me Foundation", sortOrder: 0, isPrimary: true }],
    brand: { id: "maybelline", name: "Maybelline", slug: "maybelline", logo: null, description: null, isActive: true },
    averageRating: 4.4,
    reviewCount: 5600,
  },
  {
    id: "17",
    name: "The Ordinary Niacinamide 10% + Zinc 1%",
    slug: "ordinary-niacinamide-serum",
    description: "High-strength vitamin and mineral formula",
    shortDescription: "30ml, Oil control, Pore reduction",
    sku: "SKU-TONZ",
    price: 690,
    compareAtPrice: 850,
    costPrice: 450,
    categoryId: "beauty",
    subcategoryId: "skincare",
    brandId: "theordinary",
    stock: 250,
    lowStockThreshold: 40,
    trackInventory: true,
    status: "ACTIVE",
    isActive: true,
    isFeatured: true,
    isDeal: false,
    isNew: false,
    metaTitle: null,
    metaDescription: null,
    viewCount: 15000,
    soldCount: 4200,
    createdAt: new Date(),
    updatedAt: new Date(),
    images: [{ id: "17", productId: "17", url: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&h=500&fit=crop", alt: "Niacinamide Serum", sortOrder: 0, isPrimary: true }],
    brand: { id: "theordinary", name: "The Ordinary", slug: "theordinary", logo: null, description: null, isActive: true },
    averageRating: 4.7,
    reviewCount: 8900,
  },
  {
    id: "18",
    name: "L'Oreal Paris Elvive Total Repair 5",
    slug: "loreal-elvive-total-repair",
    description: "Repairing shampoo and conditioner set",
    shortDescription: "Damaged hair treatment, 400ml each",
    sku: "SKU-LETR5",
    price: 899,
    compareAtPrice: 1099,
    costPrice: 600,
    categoryId: "beauty",
    subcategoryId: "haircare",
    brandId: "loreal",
    stock: 180,
    lowStockThreshold: 30,
    trackInventory: true,
    status: "ACTIVE",
    isActive: true,
    isFeatured: false,
    isDeal: true,
    isNew: true,
    metaTitle: null,
    metaDescription: null,
    viewCount: 7800,
    soldCount: 2100,
    createdAt: new Date(),
    updatedAt: new Date(),
    images: [{ id: "18", productId: "18", url: "https://images.unsplash.com/photo-1526947425960-945c6e72858f?w=500&h=500&fit=crop", alt: "Elvive Shampoo", sortOrder: 0, isPrimary: true }],
    brand: { id: "loreal", name: "L'Oreal", slug: "loreal", logo: null, description: null, isActive: true },
    averageRating: 4.5,
    reviewCount: 3400,
  },
  // Sports
  {
    id: "19",
    name: "Fitbit Charge 6 Fitness Tracker",
    slug: "fitbit-charge-6",
    description: "Advanced health and fitness tracker",
    shortDescription: "ECG, SpO2, GPS, 7-day battery",
    sku: "SKU-FBC6",
    price: 14999,
    compareAtPrice: 17999,
    costPrice: 11000,
    categoryId: "sports",
    subcategoryId: "fitness",
    brandId: "fitbit",
    stock: 90,
    lowStockThreshold: 15,
    trackInventory: true,
    status: "ACTIVE",
    isActive: true,
    isFeatured: true,
    isDeal: true,
    isNew: true,
    metaTitle: null,
    metaDescription: null,
    viewCount: 8500,
    soldCount: 620,
    createdAt: new Date(),
    updatedAt: new Date(),
    images: [{ id: "19", productId: "19", url: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500&h=500&fit=crop", alt: "Fitbit Charge 6", sortOrder: 0, isPrimary: true }],
    brand: { id: "fitbit", name: "Fitbit", slug: "fitbit", logo: null, description: null, isActive: true },
    averageRating: 4.6,
    reviewCount: 1850,
  },
  {
    id: "20",
    name: "Nike Dri-FIT Training T-Shirt",
    slug: "nike-dri-fit-training-tshirt",
    description: "Performance training top",
    shortDescription: "Moisture-wicking, Breathable mesh",
    sku: "SKU-NDFTT",
    price: 1995,
    compareAtPrice: 2495,
    costPrice: 1200,
    categoryId: "sports",
    subcategoryId: "sportswear",
    brandId: "nike",
    stock: 200,
    lowStockThreshold: 35,
    trackInventory: true,
    status: "ACTIVE",
    isActive: true,
    isFeatured: false,
    isDeal: true,
    isNew: false,
    metaTitle: null,
    metaDescription: null,
    viewCount: 6200,
    soldCount: 890,
    createdAt: new Date(),
    updatedAt: new Date(),
    images: [{ id: "20", productId: "20", url: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=500&h=500&fit=crop", alt: "Nike Training Shirt", sortOrder: 0, isPrimary: true }],
    brand: { id: "nike", name: "Nike", slug: "nike", logo: null, description: null, isActive: true },
    averageRating: 4.5,
    reviewCount: 2100,
  },
  {
    id: "21",
    name: "Yonex Astrox 88D Pro Badminton Racket",
    slug: "yonex-astrox-88d-pro",
    description: "Professional badminton racket",
    shortDescription: "Rotational Generator System, 4U",
    sku: "SKU-YA88DP",
    price: 18990,
    compareAtPrice: 21990,
    costPrice: 14000,
    categoryId: "sports",
    subcategoryId: "team-sports",
    brandId: "yonex",
    stock: 35,
    lowStockThreshold: 8,
    trackInventory: true,
    status: "ACTIVE",
    isActive: true,
    isFeatured: false,
    isDeal: false,
    isNew: true,
    metaTitle: null,
    metaDescription: null,
    viewCount: 3500,
    soldCount: 180,
    createdAt: new Date(),
    updatedAt: new Date(),
    images: [{ id: "21", productId: "21", url: "https://images.unsplash.com/photo-1617883861744-13b534e3b928?w=500&h=500&fit=crop", alt: "Yonex Racket", sortOrder: 0, isPrimary: true }],
    brand: { id: "yonex", name: "Yonex", slug: "yonex", logo: null, description: null, isActive: true },
    averageRating: 4.8,
    reviewCount: 420,
  },
  // More Electronics
  {
    id: "22",
    name: "LG C3 55-inch OLED TV",
    slug: "lg-c3-55-oled-tv",
    description: "4K OLED with AI ThinQ",
    shortDescription: "Dolby Vision, 120Hz, WebOS",
    sku: "SKU-LGC355",
    price: 129990,
    compareAtPrice: 149990,
    costPrice: 105000,
    categoryId: "electronics",
    subcategoryId: "accessories",
    brandId: "lg",
    stock: 20,
    lowStockThreshold: 5,
    trackInventory: true,
    status: "ACTIVE",
    isActive: true,
    isFeatured: true,
    isDeal: true,
    isNew: false,
    metaTitle: null,
    metaDescription: null,
    viewCount: 5800,
    soldCount: 120,
    createdAt: new Date(),
    updatedAt: new Date(),
    images: [{ id: "22", productId: "22", url: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500&h=500&fit=crop", alt: "LG OLED TV", sortOrder: 0, isPrimary: true }],
    brand: { id: "lg", name: "LG", slug: "lg", logo: null, description: null, isActive: true },
    averageRating: 4.9,
    reviewCount: 680,
  },
  {
    id: "23",
    name: "Canon EOS R6 Mark II",
    slug: "canon-eos-r6-mark-ii",
    description: "Full-frame mirrorless camera",
    shortDescription: "24.2MP, 40fps, 4K 60p",
    sku: "SKU-EOSR6M2",
    price: 229990,
    compareAtPrice: 249990,
    costPrice: 195000,
    categoryId: "electronics",
    subcategoryId: "cameras",
    brandId: "canon",
    stock: 15,
    lowStockThreshold: 3,
    trackInventory: true,
    status: "ACTIVE",
    isActive: true,
    isFeatured: true,
    isDeal: false,
    isNew: true,
    metaTitle: null,
    metaDescription: null,
    viewCount: 4200,
    soldCount: 65,
    createdAt: new Date(),
    updatedAt: new Date(),
    images: [{ id: "23", productId: "23", url: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&h=500&fit=crop", alt: "Canon EOS R6", sortOrder: 0, isPrimary: true }],
    brand: { id: "canon", name: "Canon", slug: "canon", logo: null, description: null, isActive: true },
    averageRating: 4.9,
    reviewCount: 320,
  },
  {
    id: "24",
    name: "Apple iPad Pro 12.9-inch M2",
    slug: "apple-ipad-pro-12-9-m2",
    description: "The ultimate iPad experience",
    shortDescription: "M2 chip, Liquid Retina XDR, 256GB",
    sku: "SKU-IPADP129",
    price: 112900,
    compareAtPrice: 119900,
    costPrice: 95000,
    categoryId: "electronics",
    subcategoryId: "tablets",
    brandId: "apple",
    stock: 45,
    lowStockThreshold: 10,
    trackInventory: true,
    status: "ACTIVE",
    isActive: true,
    isFeatured: true,
    isDeal: true,
    isNew: false,
    metaTitle: null,
    metaDescription: null,
    viewCount: 8900,
    soldCount: 380,
    createdAt: new Date(),
    updatedAt: new Date(),
    images: [{ id: "24", productId: "24", url: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500&h=500&fit=crop", alt: "iPad Pro", sortOrder: 0, isPrimary: true }],
    brand: { id: "apple", name: "Apple", slug: "apple", logo: null, description: null, isActive: true },
    averageRating: 4.8,
    reviewCount: 1450,
  },
]

const brands = ["Apple", "Samsung", "Sony", "Nike", "Adidas", "Dyson", "LG", "OnePlus", "Dell", "Canon"]
const categories = ["Electronics", "Fashion", "Home & Living", "Beauty", "Sports"]

// Category to slug mapping
const categorySlugMap: Record<string, string> = {
  "electronics": "Electronics",
  "fashion": "Fashion",
  "home-living": "Home & Living",
  "beauty": "Beauty",
  "sports": "Sports",
}

function ProductsPageContent() {
  const searchParams = useSearchParams()
  const [isLoading, setIsLoading] = React.useState(true)
  const [products, setProducts] = React.useState<Product[]>([])
  const [viewMode, setViewMode] = React.useState<"grid" | "list">("grid")
  const [isFilterOpen, setIsFilterOpen] = React.useState(false)

  // URL Params
  const searchQuery = searchParams.get("search") || ""
  const categoryParam = searchParams.get("category") || ""
  const subcategoryParam = searchParams.get("subcategory") || ""
  const isDeals = searchParams.get("deals") === "true"
  const isNew = searchParams.get("new") === "true"

  // Filters
  const [selectedBrands, setSelectedBrands] = React.useState<string[]>([])
  const [selectedCategories, setSelectedCategories] = React.useState<string[]>([])
  const [priceRange, setPriceRange] = React.useState<[number, number]>([0, 250000])
  const [sortBy, setSortBy] = React.useState("popular")
  const [rating, setRating] = React.useState<number | null>(null)
  const [inStock, setInStock] = React.useState(false)

  // Get page title based on filters
  const getPageTitle = () => {
    if (searchQuery) return `Search results for "${searchQuery}"`
    if (isDeals) return "Today's Deals"
    if (isNew) return "New Arrivals"
    if (categoryParam) {
      const categoryName = categorySlugMap[categoryParam] || categoryParam
      if (subcategoryParam) {
        return `${categoryName} - ${subcategoryParam.charAt(0).toUpperCase() + subcategoryParam.slice(1)}`
      }
      return categoryName
    }
    return "All Products"
  }

  React.useEffect(() => {
    setIsLoading(true)

    // Filter products based on URL params
    let filtered = [...allProducts]

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.brand?.name.toLowerCase().includes(query) ||
          p.categoryId.toLowerCase().includes(query)
      )
    }

    // Category filter
    if (categoryParam) {
      filtered = filtered.filter((p) => p.categoryId === categoryParam)
    }

    // Subcategory filter
    if (subcategoryParam) {
      filtered = filtered.filter((p) => (p as any).subcategoryId === subcategoryParam)
    }

    // Deals filter
    if (isDeals) {
      filtered = filtered.filter((p) => (p as any).isDeal === true)
    }

    // New arrivals filter
    if (isNew) {
      filtered = filtered.filter((p) => (p as any).isNew === true)
    }

    // Simulate loading
    setTimeout(() => {
      setProducts(filtered)
      setIsLoading(false)
    }, 500)
  }, [searchQuery, categoryParam, subcategoryParam, isDeals, isNew])

  // Apply additional filters (brands, price, etc.)
  const filteredProducts = React.useMemo(() => {
    let result = [...products]

    // Brand filter
    if (selectedBrands.length > 0) {
      result = result.filter((p) =>
        selectedBrands.some((b) => p.brand?.name.toLowerCase() === b.toLowerCase())
      )
    }

    // Category filter (sidebar)
    if (selectedCategories.length > 0) {
      result = result.filter((p) =>
        selectedCategories.some((c) => categorySlugMap[p.categoryId]?.toLowerCase() === c.toLowerCase())
      )
    }

    // Price filter
    result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1])

    // Rating filter
    if (rating) {
      result = result.filter((p) => (p.averageRating || 0) >= rating)
    }

    // Stock filter
    if (inStock) {
      result = result.filter((p) => p.stock > 0)
    }

    // Sorting
    switch (sortBy) {
      case "price_asc":
        result.sort((a, b) => a.price - b.price)
        break
      case "price_desc":
        result.sort((a, b) => b.price - a.price)
        break
      case "rating":
        result.sort((a, b) => (b.averageRating || 0) - (a.averageRating || 0))
        break
      case "newest":
        result.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
        break
      case "discount":
        result.sort((a, b) => {
          const discountA = a.compareAtPrice ? (a.compareAtPrice - a.price) / a.compareAtPrice : 0
          const discountB = b.compareAtPrice ? (b.compareAtPrice - b.price) / b.compareAtPrice : 0
          return discountB - discountA
        })
        break
      default:
        result.sort((a, b) => b.soldCount - a.soldCount)
    }

    return result
  }, [products, selectedBrands, selectedCategories, priceRange, rating, inStock, sortBy])

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand)
        ? prev.filter((b) => b !== brand)
        : [...prev, brand]
    )
  }

  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    )
  }

  const clearFilters = () => {
    setSelectedBrands([])
    setSelectedCategories([])
    setPriceRange([0, 250000])
    setRating(null)
    setInStock(false)
  }

  const activeFiltersCount =
    selectedBrands.length +
    selectedCategories.length +
    (rating ? 1 : 0) +
    (inStock ? 1 : 0) +
    (priceRange[0] > 0 || priceRange[1] < 250000 ? 1 : 0)

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Price Range */}
      <div>
        <h3 className="font-medium mb-4">Price Range</h3>
        <RangeSlider
          value={priceRange}
          min={0}
          max={250000}
          step={1000}
          onValueChange={(value) => setPriceRange(value as [number, number])}
        />
        <div className="flex items-center justify-between mt-2 text-sm">
          <span>{formatPrice(priceRange[0])}</span>
          <span>{formatPrice(priceRange[1])}</span>
        </div>
      </div>

      <Separator />

      {/* Categories */}
      <Accordion type="single" collapsible defaultValue="categories">
        <AccordionItem value="categories" className="border-none">
          <AccordionTrigger className="hover:no-underline py-2">
            Categories
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-2">
              {categories.map((category) => (
                <div key={category} className="flex items-center space-x-2">
                  <Checkbox
                    id={category}
                    checked={selectedCategories.includes(category)}
                    onCheckedChange={() => toggleCategory(category)}
                  />
                  <Label htmlFor={category} className="cursor-pointer">
                    {category}
                  </Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      <Separator />

      {/* Brands */}
      <Accordion type="single" collapsible defaultValue="brands">
        <AccordionItem value="brands" className="border-none">
          <AccordionTrigger className="hover:no-underline py-2">
            Brands
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-2">
              {brands.map((brand) => (
                <div key={brand} className="flex items-center space-x-2">
                  <Checkbox
                    id={brand}
                    checked={selectedBrands.includes(brand)}
                    onCheckedChange={() => toggleBrand(brand)}
                  />
                  <Label htmlFor={brand} className="cursor-pointer">
                    {brand}
                  </Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      <Separator />

      {/* Rating */}
      <div>
        <h3 className="font-medium mb-4">Customer Rating</h3>
        <div className="space-y-2">
          {[4, 3, 2, 1].map((r) => (
            <div
              key={r}
              className={cn(
                "flex items-center gap-2 cursor-pointer p-2 rounded-lg transition-colors",
                rating === r ? "bg-orange-50 border border-orange-200" : "hover:bg-slate-50"
              )}
              onClick={() => setRating(rating === r ? null : r)}
            >
              <div className="flex items-center">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg
                    key={i}
                    className={cn(
                      "h-4 w-4",
                      i < r ? "text-yellow-400 fill-yellow-400" : "text-slate-200"
                    )}
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-sm">& Up</span>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      {/* Availability */}
      <div className="flex items-center space-x-2">
        <Checkbox
          id="in-stock"
          checked={inStock}
          onCheckedChange={(checked) => setInStock(checked as boolean)}
        />
        <Label htmlFor="in-stock" className="cursor-pointer">
          In Stock Only
        </Label>
      </div>

      {/* Clear Filters */}
      {activeFiltersCount > 0 && (
        <Button variant="outline" className="w-full" onClick={clearFilters}>
          Clear All Filters
        </Button>
      )}
    </div>
  )

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Breadcrumb */}
      <nav className="text-sm text-muted-foreground mb-6">
        <Link href="/" className="hover:text-foreground">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-foreground">{getPageTitle()}</span>
      </nav>

      <div className="flex gap-8">
        {/* Sidebar Filters - Desktop */}
        <aside className="hidden lg:block w-64 shrink-0">
          <div className="sticky top-24">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <Filter className="h-5 w-5" />
                Filters
              </h2>
              {activeFiltersCount > 0 && (
                <Badge variant="secondary">{activeFiltersCount}</Badge>
              )}
            </div>
            <FilterContent />
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl font-bold">{getPageTitle()}</h1>
              <p className="text-muted-foreground">
                {isLoading ? "Loading..." : `${filteredProducts.length} products found`}
              </p>
            </div>

            <div className="flex items-center gap-3">
              {/* Mobile Filter Button */}
              <Sheet open={isFilterOpen} onOpenChange={setIsFilterOpen}>
                <SheetTrigger asChild>
                  <Button variant="outline" className="lg:hidden">
                    <SlidersHorizontal className="h-4 w-4 mr-2" />
                    Filters
                    {activeFiltersCount > 0 && (
                      <Badge className="ml-2" variant="secondary">
                        {activeFiltersCount}
                      </Badge>
                    )}
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-80 overflow-y-auto">
                  <SheetHeader>
                    <SheetTitle>Filters</SheetTitle>
                  </SheetHeader>
                  <div className="mt-6">
                    <FilterContent />
                  </div>
                </SheetContent>
              </Sheet>

              {/* Sort */}
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-44">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="popular">Most Popular</SelectItem>
                  <SelectItem value="newest">Newest First</SelectItem>
                  <SelectItem value="price_asc">Price: Low to High</SelectItem>
                  <SelectItem value="price_desc">Price: High to Low</SelectItem>
                  <SelectItem value="rating">Customer Rating</SelectItem>
                  <SelectItem value="discount">Discount</SelectItem>
                </SelectContent>
              </Select>

              {/* View Mode */}
              <div className="hidden sm:flex items-center border rounded-lg">
                <Button
                  variant={viewMode === "grid" ? "secondary" : "ghost"}
                  size="icon"
                  className="rounded-r-none"
                  onClick={() => setViewMode("grid")}
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "secondary" : "ghost"}
                  size="icon"
                  className="rounded-l-none"
                  onClick={() => setViewMode("list")}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Active Filters */}
          {(activeFiltersCount > 0 || searchQuery || categoryParam || isDeals || isNew) && (
            <div className="flex flex-wrap items-center gap-2 mb-6">
              {searchQuery && (
                <Badge variant="outline" className="gap-1">
                  Search: {searchQuery}
                </Badge>
              )}
              {categoryParam && (
                <Badge variant="outline" className="gap-1">
                  {categorySlugMap[categoryParam] || categoryParam}
                </Badge>
              )}
              {isDeals && (
                <Badge variant="outline" className="gap-1 bg-orange-50 text-orange-600">
                  Today&apos;s Deals
                </Badge>
              )}
              {isNew && (
                <Badge variant="outline" className="gap-1 bg-green-50 text-green-600">
                  New Arrivals
                </Badge>
              )}
              {selectedBrands.map((brand) => (
                <Badge key={brand} variant="secondary" className="gap-1">
                  {brand}
                  <X
                    className="h-3 w-3 cursor-pointer"
                    onClick={() => toggleBrand(brand)}
                  />
                </Badge>
              ))}
              {selectedCategories.map((category) => (
                <Badge key={category} variant="secondary" className="gap-1">
                  {category}
                  <X
                    className="h-3 w-3 cursor-pointer"
                    onClick={() => toggleCategory(category)}
                  />
                </Badge>
              ))}
              {(priceRange[0] > 0 || priceRange[1] < 250000) && (
                <Badge variant="secondary" className="gap-1">
                  {formatPrice(priceRange[0])} - {formatPrice(priceRange[1])}
                  <X
                    className="h-3 w-3 cursor-pointer"
                    onClick={() => setPriceRange([0, 250000])}
                  />
                </Badge>
              )}
              {rating && (
                <Badge variant="secondary" className="gap-1">
                  {rating}+ Stars
                  <X
                    className="h-3 w-3 cursor-pointer"
                    onClick={() => setRating(null)}
                  />
                </Badge>
              )}
              {activeFiltersCount > 0 && (
                <Button variant="ghost" size="sm" onClick={clearFilters}>
                  Clear All
                </Button>
              )}
            </div>
          )}

          {/* Product Grid */}
          <div
            className={cn(
              "grid gap-4",
              viewMode === "grid"
                ? "grid-cols-2 md:grid-cols-3 xl:grid-cols-4"
                : "grid-cols-1"
            )}
          >
            {isLoading
              ? Array.from({ length: 12 }).map((_, i) => (
                  <ProductCardSkeleton key={i} />
                ))
              : filteredProducts.length > 0
              ? filteredProducts.map((product, index) => (
                  <motion.div
                    key={`${product.id}-${index}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.02 }}
                  >
                    <ProductCard
                      product={product}
                      variant={viewMode === "list" ? "horizontal" : "default"}
                    />
                  </motion.div>
                ))
              : (
                <div className="col-span-full py-12 text-center">
                  <p className="text-lg font-medium text-muted-foreground">No products found</p>
                  <p className="text-sm text-muted-foreground mt-1">Try adjusting your filters or search query</p>
                  <Button variant="outline" className="mt-4" onClick={clearFilters}>
                    Clear Filters
                  </Button>
                </div>
              )}
          </div>

          {/* Load More */}
          {!isLoading && filteredProducts.length > 0 && filteredProducts.length >= 12 && (
            <div className="flex justify-center mt-8">
              <Button variant="outline" size="lg">
                Load More Products
                <ChevronDown className="h-4 w-4 ml-2" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default function ProductsPage() {
  return (
    <Suspense fallback={
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
          {Array.from({ length: 12 }).map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      </div>
    }>
      <ProductsPageContent />
    </Suspense>
  )
}
