"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { useParams } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import {
  Heart,
  ShoppingCart,
  Share2,
  Truck,
  Shield,
  RotateCcw,
  Star,
  ChevronRight,
  Minus,
  Plus,
  Check,
  MapPin,
  X,
  ChevronLeft,
  ZoomIn,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ProductCarousel } from "@/components/shared/product-carousel"
import { useCartStore } from "@/lib/store/cart-store"
import { useWishlistStore } from "@/lib/store/wishlist-store"
import { formatPrice, calculateDiscount, formatDate, cn } from "@/lib/utils"
import type { Product, Review } from "@/types"

// Comprehensive mock products database
const allProducts: (Product & { reviews: Review[] })[] = [
  {
    id: "1",
    name: "Apple iPhone 15 Pro Max 256GB - Natural Titanium",
    slug: "apple-iphone-15-pro-max-256gb",
    description: `The iPhone 15 Pro Max is Apple's most powerful smartphone ever, featuring the groundbreaking A17 Pro chip designed for transformative gaming experiences. The titanium design is both strong and light, while the new Action Button puts your favorite features at your fingertips.

Key Features:
• A17 Pro chip with 6-core GPU for console-level gaming
• 48MP main camera with 5x optical zoom
• Titanium design - lighter and more durable
• Action Button for instant access to your favorite features
• USB-C with USB 3 speeds for faster transfers
• Up to 29 hours of video playback
• Ceramic Shield front - tougher than any smartphone glass`,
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
    status: "ACTIVE",
    isActive: true,
    isFeatured: true,
    metaTitle: null,
    metaDescription: null,
    viewCount: 15000,
    soldCount: 850,
    createdAt: new Date(),
    updatedAt: new Date(),
    images: [
      { id: "1", productId: "1", url: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800&h=800&fit=crop", alt: "iPhone 15 Pro Max Front", sortOrder: 0, isPrimary: true },
      { id: "2", productId: "1", url: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=800&h=800&fit=crop", alt: "iPhone 15 Pro Max Side", sortOrder: 1, isPrimary: false },
      { id: "3", productId: "1", url: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=800&h=800&fit=crop", alt: "iPhone 15 Pro Max Back", sortOrder: 2, isPrimary: false },
      { id: "4", productId: "1", url: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=800&h=800&fit=crop", alt: "iPhone 15 Pro Max Camera", sortOrder: 3, isPrimary: false },
    ],
    variants: [
      { id: "v1", productId: "1", name: "Natural Titanium", sku: "IP15PM-256-NT", price: 159900, stock: 20, isActive: true, color: "Natural Titanium", size: "256GB", material: null },
      { id: "v2", productId: "1", name: "Blue Titanium", sku: "IP15PM-256-BT", price: 159900, stock: 15, isActive: true, color: "Blue Titanium", size: "256GB", material: null },
      { id: "v3", productId: "1", name: "White Titanium", sku: "IP15PM-256-WT", price: 159900, stock: 10, isActive: true, color: "White Titanium", size: "256GB", material: null },
      { id: "v4", productId: "1", name: "Black Titanium", sku: "IP15PM-256-BLT", price: 159900, stock: 5, isActive: true, color: "Black Titanium", size: "256GB", material: null },
    ],
    brand: { id: "apple", name: "Apple", slug: "apple", logo: null, description: null, isActive: true },
    category: { id: "electronics", name: "Electronics", slug: "electronics", description: null, image: null, icon: null, parentId: null, isActive: true, sortOrder: 0 },
    averageRating: 4.8,
    reviewCount: 2450,
    reviews: [
      { id: "r1", userId: "u1", productId: "1", rating: 5, title: "Best iPhone Ever!", comment: "The titanium design is amazing. It feels premium but lighter than expected. The camera improvements are incredible, especially the 5x zoom.", images: [], isVerified: true, isApproved: true, helpful: 245, createdAt: new Date("2024-01-15"), user: { id: "u1", name: "Rahul Sharma", avatar: null } },
      { id: "r2", userId: "u2", productId: "1", rating: 5, title: "Worth every rupee", comment: "Coming from iPhone 13 Pro, this is a massive upgrade. The Action Button is surprisingly useful, and USB-C finally makes sense.", images: [], isVerified: true, isApproved: true, helpful: 189, createdAt: new Date("2024-01-10"), user: { id: "u2", name: "Priya Patel", avatar: null } },
    ],
  },
  {
    id: "2",
    name: "Samsung Galaxy S24 Ultra 512GB - Titanium Black",
    slug: "samsung-galaxy-s24-ultra-512gb",
    description: "Galaxy AI is here with the most powerful Galaxy. Circle to Search, Chat Assist, and more AI features built in. 200MP camera for stunning photos.",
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
    status: "ACTIVE",
    isActive: true,
    isFeatured: true,
    metaTitle: null,
    metaDescription: null,
    viewCount: 12000,
    soldCount: 650,
    createdAt: new Date(),
    updatedAt: new Date(),
    images: [
      { id: "2a", productId: "2", url: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800&h=800&fit=crop", alt: "Samsung S24 Ultra Front", sortOrder: 0, isPrimary: true },
      { id: "2b", productId: "2", url: "https://images.unsplash.com/photo-1610945264803-c22b62d2a7b3?w=800&h=800&fit=crop", alt: "Samsung S24 Ultra Back", sortOrder: 1, isPrimary: false },
    ],
    brand: { id: "samsung", name: "Samsung", slug: "samsung", logo: null, description: null, isActive: true },
    category: { id: "electronics", name: "Electronics", slug: "electronics", description: null, image: null, icon: null, parentId: null, isActive: true, sortOrder: 0 },
    averageRating: 4.7,
    reviewCount: 1850,
    reviews: [
      { id: "r4", userId: "u4", productId: "2", rating: 5, title: "Galaxy AI is incredible!", comment: "The AI features are game-changing. Circle to Search is so intuitive!", images: [], isVerified: true, isApproved: true, helpful: 156, createdAt: new Date("2024-02-01"), user: { id: "u4", name: "Vikram Singh", avatar: null } },
    ],
  },
  {
    id: "3",
    name: "Sony WH-1000XM5 Wireless Noise Cancelling Headphones",
    slug: "sony-wh-1000xm5-headphones",
    description: "Industry-leading noise cancellation with Auto NC Optimizer. Crystal clear hands-free calling with 8 microphones and advanced audio signal processing.",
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
    status: "ACTIVE",
    isActive: true,
    isFeatured: true,
    metaTitle: null,
    metaDescription: null,
    viewCount: 8500,
    soldCount: 1200,
    createdAt: new Date(),
    updatedAt: new Date(),
    images: [
      { id: "3a", productId: "3", url: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=800&h=800&fit=crop", alt: "Sony WH-1000XM5", sortOrder: 0, isPrimary: true },
      { id: "3b", productId: "3", url: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800&h=800&fit=crop", alt: "Sony Headphones Side", sortOrder: 1, isPrimary: false },
    ],
    brand: { id: "sony", name: "Sony", slug: "sony", logo: null, description: null, isActive: true },
    category: { id: "electronics", name: "Electronics", slug: "electronics", description: null, image: null, icon: null, parentId: null, isActive: true, sortOrder: 0 },
    averageRating: 4.9,
    reviewCount: 3200,
    reviews: [
      { id: "r5", userId: "u5", productId: "3", rating: 5, title: "Best ANC Headphones!", comment: "The noise cancellation is unmatched. Perfect for flights and office work.", images: [], isVerified: true, isApproved: true, helpful: 320, createdAt: new Date("2024-01-20"), user: { id: "u5", name: "Ananya Reddy", avatar: null } },
    ],
  },
  {
    id: "4",
    name: "MacBook Pro 14-inch M3 Pro - Space Black",
    slug: "macbook-pro-14-m3-pro",
    description: "Supercharged by M3 Pro for demanding workflows. Up to 18-core GPU for graphics-intensive tasks. The most advanced display ever in a Mac notebook.",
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
    status: "ACTIVE",
    isActive: true,
    isFeatured: false,
    metaTitle: null,
    metaDescription: null,
    viewCount: 6500,
    soldCount: 280,
    createdAt: new Date(),
    updatedAt: new Date(),
    images: [
      { id: "4a", productId: "4", url: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&h=800&fit=crop", alt: "MacBook Pro 14", sortOrder: 0, isPrimary: true },
      { id: "4b", productId: "4", url: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=800&h=800&fit=crop", alt: "MacBook Pro Keyboard", sortOrder: 1, isPrimary: false },
    ],
    brand: { id: "apple", name: "Apple", slug: "apple", logo: null, description: null, isActive: true },
    category: { id: "electronics", name: "Electronics", slug: "electronics", description: null, image: null, icon: null, parentId: null, isActive: true, sortOrder: 0 },
    averageRating: 4.9,
    reviewCount: 890,
    reviews: [
      { id: "r6", userId: "u6", productId: "4", rating: 5, title: "Power machine!", comment: "The M3 Pro is incredibly fast. Video editing and 3D rendering are buttery smooth.", images: [], isVerified: true, isApproved: true, helpful: 145, createdAt: new Date("2024-02-10"), user: { id: "u6", name: "Karthik Nair", avatar: null } },
    ],
  },
  {
    id: "5",
    name: "Nike Air Jordan 1 Retro High OG - Chicago",
    slug: "nike-air-jordan-1-retro-chicago",
    description: "The iconic colorway that started it all. Premium leather upper with encapsulated Nike Air cushioning for comfort.",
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
    status: "ACTIVE",
    isActive: true,
    isFeatured: true,
    metaTitle: null,
    metaDescription: null,
    viewCount: 9800,
    soldCount: 420,
    createdAt: new Date(),
    updatedAt: new Date(),
    images: [
      { id: "5a", productId: "5", url: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=800&h=800&fit=crop", alt: "Air Jordan 1 Chicago", sortOrder: 0, isPrimary: true },
      { id: "5b", productId: "5", url: "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=800&h=800&fit=crop", alt: "Air Jordan 1 Side", sortOrder: 1, isPrimary: false },
    ],
    brand: { id: "nike", name: "Nike", slug: "nike", logo: null, description: null, isActive: true },
    category: { id: "fashion", name: "Fashion", slug: "fashion", description: null, image: null, icon: null, parentId: null, isActive: true, sortOrder: 0 },
    averageRating: 4.8,
    reviewCount: 1560,
    reviews: [
      { id: "r7", userId: "u7", productId: "5", rating: 5, title: "Classic never dies!", comment: "The Chicago colorway is timeless. Quality is top-notch.", images: [], isVerified: true, isApproved: true, helpful: 234, createdAt: new Date("2024-01-25"), user: { id: "u7", name: "Rohan Mehta", avatar: null } },
    ],
  },
  {
    id: "6",
    name: "Dyson V15 Detect Absolute Vacuum Cleaner",
    slug: "dyson-v15-detect-absolute",
    description: "Reveals hidden dust with laser detection. Piezo sensor measures and counts microscopic particles. Powerful Dyson Hyperdymium motor.",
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
    status: "ACTIVE",
    isActive: true,
    isFeatured: false,
    metaTitle: null,
    metaDescription: null,
    viewCount: 5400,
    soldCount: 180,
    createdAt: new Date(),
    updatedAt: new Date(),
    images: [
      { id: "6a", productId: "6", url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=800&fit=crop", alt: "Dyson V15 Detect", sortOrder: 0, isPrimary: true },
    ],
    brand: { id: "dyson", name: "Dyson", slug: "dyson", logo: null, description: null, isActive: true },
    category: { id: "home-living", name: "Home & Living", slug: "home-living", description: null, image: null, icon: null, parentId: null, isActive: true, sortOrder: 0 },
    averageRating: 4.7,
    reviewCount: 680,
    reviews: [
      { id: "r8", userId: "u8", productId: "6", rating: 5, title: "Laser is amazing!", comment: "You can actually see the dust being detected. Mind-blowing tech!", images: [], isVerified: true, isApproved: true, helpful: 89, createdAt: new Date("2024-02-05"), user: { id: "u8", name: "Sneha Gupta", avatar: null } },
    ],
  },
  {
    id: "7",
    name: "Apple Watch Series 9 GPS 45mm",
    slug: "apple-watch-series-9-gps-45mm",
    description: "More powerful than ever. S9 chip enables magical new ways to use your Apple Watch. Double Tap gesture for one-handed control.",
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
    status: "ACTIVE",
    isActive: true,
    isFeatured: false,
    metaTitle: null,
    metaDescription: null,
    viewCount: 3200,
    soldCount: 150,
    createdAt: new Date(),
    updatedAt: new Date(),
    images: [
      { id: "7a", productId: "7", url: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=800&h=800&fit=crop", alt: "Apple Watch Series 9", sortOrder: 0, isPrimary: true },
    ],
    brand: { id: "apple", name: "Apple", slug: "apple", logo: null, description: null, isActive: true },
    category: { id: "electronics", name: "Electronics", slug: "electronics", description: null, image: null, icon: null, parentId: null, isActive: true, sortOrder: 0 },
    averageRating: 4.6,
    reviewCount: 320,
    reviews: [],
  },
  {
    id: "8",
    name: "Levi's 501 Original Fit Jeans - Dark Wash",
    slug: "levis-501-original-fit-jeans-dark-wash",
    description: "The iconic original. Straightforward and timeless. Button fly, straight leg.",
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
    status: "ACTIVE",
    isActive: true,
    isFeatured: false,
    metaTitle: null,
    metaDescription: null,
    viewCount: 4500,
    soldCount: 380,
    createdAt: new Date(),
    updatedAt: new Date(),
    images: [
      { id: "8a", productId: "8", url: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&h=800&fit=crop", alt: "Levi's 501 Jeans", sortOrder: 0, isPrimary: true },
    ],
    brand: { id: "levis", name: "Levi's", slug: "levis", logo: null, description: null, isActive: true },
    category: { id: "fashion", name: "Fashion", slug: "fashion", description: null, image: null, icon: null, parentId: null, isActive: true, sortOrder: 0 },
    averageRating: 4.5,
    reviewCount: 890,
    reviews: [],
  },
  {
    id: "9",
    name: "Samsung 65 inch Crystal 4K UHD Smart TV",
    slug: "samsung-65-crystal-4k-uhd-smart-tv",
    description: "Crystal clear, colorful picture in stunning 4K. Crystal Processor 4K optimizes content for vivid color expression.",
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
    status: "ACTIVE",
    isActive: true,
    isFeatured: false,
    metaTitle: null,
    metaDescription: null,
    viewCount: 7800,
    soldCount: 220,
    createdAt: new Date(),
    updatedAt: new Date(),
    images: [
      { id: "9a", productId: "9", url: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800&h=800&fit=crop", alt: "Samsung 65 inch TV", sortOrder: 0, isPrimary: true },
    ],
    brand: { id: "samsung", name: "Samsung", slug: "samsung", logo: null, description: null, isActive: true },
    category: { id: "electronics", name: "Electronics", slug: "electronics", description: null, image: null, icon: null, parentId: null, isActive: true, sortOrder: 0 },
    averageRating: 4.6,
    reviewCount: 560,
    reviews: [],
  },
  {
    id: "10",
    name: "The North Face Thermoball Eco Jacket",
    slug: "north-face-thermoball-eco-jacket",
    description: "Sustainable warmth with recycled materials. ThermoBall Eco insulation made with recycled content.",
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
    status: "ACTIVE",
    isActive: true,
    isFeatured: false,
    metaTitle: null,
    metaDescription: null,
    viewCount: 2900,
    soldCount: 120,
    createdAt: new Date(),
    updatedAt: new Date(),
    images: [
      { id: "10a", productId: "10", url: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&h=800&fit=crop", alt: "North Face Jacket", sortOrder: 0, isPrimary: true },
    ],
    brand: { id: "thenorthface", name: "The North Face", slug: "the-north-face", logo: null, description: null, isActive: true },
    category: { id: "fashion", name: "Fashion", slug: "fashion", description: null, image: null, icon: null, parentId: null, isActive: true, sortOrder: 0 },
    averageRating: 4.7,
    reviewCount: 340,
    reviews: [],
  },
  {
    id: "11",
    name: "Kindle Paperwhite 11th Gen - 6.8 inch",
    slug: "kindle-paperwhite-11th-gen",
    description: "Our thinnest, lightest Kindle Paperwhite yet with 6.8 inch display and adjustable warm light.",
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
    status: "ACTIVE",
    isActive: true,
    isFeatured: false,
    metaTitle: null,
    metaDescription: null,
    viewCount: 5600,
    soldCount: 450,
    createdAt: new Date(),
    updatedAt: new Date(),
    images: [
      { id: "11a", productId: "11", url: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800&h=800&fit=crop", alt: "Kindle Paperwhite", sortOrder: 0, isPrimary: true },
    ],
    brand: { id: "amazon", name: "Amazon", slug: "amazon", logo: null, description: null, isActive: true },
    category: { id: "electronics", name: "Electronics", slug: "electronics", description: null, image: null, icon: null, parentId: null, isActive: true, sortOrder: 0 },
    averageRating: 4.8,
    reviewCount: 1240,
    reviews: [],
  },
  {
    id: "12",
    name: "Nintendo Switch OLED Model - White",
    slug: "nintendo-switch-oled-white",
    description: "7-inch OLED screen with vibrant colors. Wide adjustable stand for tabletop play.",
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
    status: "ACTIVE",
    isActive: true,
    isFeatured: false,
    metaTitle: null,
    metaDescription: null,
    viewCount: 8900,
    soldCount: 280,
    createdAt: new Date(),
    updatedAt: new Date(),
    images: [
      { id: "12a", productId: "12", url: "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=800&h=800&fit=crop", alt: "Nintendo Switch OLED", sortOrder: 0, isPrimary: true },
    ],
    brand: { id: "nintendo", name: "Nintendo", slug: "nintendo", logo: null, description: null, isActive: true },
    category: { id: "electronics", name: "Electronics", slug: "electronics", description: null, image: null, icon: null, parentId: null, isActive: true, sortOrder: 0 },
    averageRating: 4.9,
    reviewCount: 890,
    reviews: [],
  },
  // Flash Deals Products
  {
    id: "d1",
    name: "boAt Rockerz 450 Bluetooth Headphones",
    slug: "boat-rockerz-450",
    description: "Premium wireless headphones with powerful bass and up to 15 hours of playback. Soft cushioned ear pads for comfort.",
    shortDescription: "40mm drivers, 15hr battery",
    sku: "SKU-BOAT-R450",
    price: 999,
    compareAtPrice: 2990,
    costPrice: 600,
    categoryId: "electronics",
    brandId: "boat",
    stock: 150,
    lowStockThreshold: 20,
    trackInventory: true,
    status: "ACTIVE",
    isActive: true,
    isFeatured: false,
    metaTitle: null,
    metaDescription: null,
    viewCount: 12000,
    soldCount: 1850,
    createdAt: new Date(),
    updatedAt: new Date(),
    images: [
      { id: "d1a", productId: "d1", url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop", alt: "boAt Rockerz 450", sortOrder: 0, isPrimary: true },
    ],
    brand: { id: "boat", name: "boAt", slug: "boat", logo: null, description: null, isActive: true },
    category: { id: "electronics", name: "Electronics", slug: "electronics", description: null, image: null, icon: null, parentId: null, isActive: true, sortOrder: 0 },
    averageRating: 4.2,
    reviewCount: 5600,
    reviews: [],
  },
  {
    id: "d2",
    name: "Noise ColorFit Pro 4 Smartwatch",
    slug: "noise-colorfit-pro-4",
    description: "1.72 inch AMOLED display with always-on feature. 100+ sports modes and SpO2 monitoring.",
    shortDescription: "AMOLED Display, 100+ Sports Modes",
    sku: "SKU-NOISE-CFP4",
    price: 2499,
    compareAtPrice: 5999,
    costPrice: 1500,
    categoryId: "electronics",
    brandId: "noise",
    stock: 80,
    lowStockThreshold: 15,
    trackInventory: true,
    status: "ACTIVE",
    isActive: true,
    isFeatured: false,
    metaTitle: null,
    metaDescription: null,
    viewCount: 8500,
    soldCount: 920,
    createdAt: new Date(),
    updatedAt: new Date(),
    images: [
      { id: "d2a", productId: "d2", url: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800&h=800&fit=crop", alt: "Noise ColorFit Pro 4", sortOrder: 0, isPrimary: true },
    ],
    brand: { id: "noise", name: "Noise", slug: "noise", logo: null, description: null, isActive: true },
    category: { id: "electronics", name: "Electronics", slug: "electronics", description: null, image: null, icon: null, parentId: null, isActive: true, sortOrder: 0 },
    averageRating: 4.3,
    reviewCount: 3200,
    reviews: [],
  },
  {
    id: "d3",
    name: "JBL Flip 6 Portable Bluetooth Speaker",
    slug: "jbl-flip-6",
    description: "Powerful JBL Original Pro Sound with punchy bass. IP67 waterproof and dustproof for worry-free listening.",
    shortDescription: "12hr playtime, IP67 Waterproof",
    sku: "SKU-JBL-FLIP6",
    price: 8999,
    compareAtPrice: 14999,
    costPrice: 6500,
    categoryId: "electronics",
    brandId: "jbl",
    stock: 50,
    lowStockThreshold: 10,
    trackInventory: true,
    status: "ACTIVE",
    isActive: true,
    isFeatured: false,
    metaTitle: null,
    metaDescription: null,
    viewCount: 6800,
    soldCount: 450,
    createdAt: new Date(),
    updatedAt: new Date(),
    images: [
      { id: "d3a", productId: "d3", url: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&h=800&fit=crop", alt: "JBL Flip 6", sortOrder: 0, isPrimary: true },
    ],
    brand: { id: "jbl", name: "JBL", slug: "jbl", logo: null, description: null, isActive: true },
    category: { id: "electronics", name: "Electronics", slug: "electronics", description: null, image: null, icon: null, parentId: null, isActive: true, sortOrder: 0 },
    averageRating: 4.6,
    reviewCount: 1890,
    reviews: [],
  },
]

// Function to find product by slug
const findProductBySlug = (slug: string) => {
  return allProducts.find(p => p.slug === slug) || allProducts[0]
}

// Get related products (same category, different product)
const getRelatedProducts = (product: Product) => {
  return allProducts
    .filter(p => p.categoryId === product.categoryId && p.id !== product.id)
    .slice(0, 6)
}

const storageOptions = ["128GB", "256GB", "512GB", "1TB"]

// Dynamic color options based on product variants
const getColorOptions = (product: Product & { reviews: Review[] }) => {
  if (!product.variants || product.variants.length === 0) {
    return [{ name: "Default", color: "#6B7280", variantId: "default" }]
  }
  return product.variants.map(v => ({
    name: v.color || v.name,
    color: v.color === "Natural Titanium" ? "#B8B4A8" :
           v.color === "Blue Titanium" ? "#4A5C6A" :
           v.color === "White Titanium" ? "#F5F5F0" :
           v.color === "Black Titanium" ? "#3C3C3C" :
           v.color === "Black" ? "#1F2937" :
           v.color === "White" ? "#F9FAFB" :
           v.color === "Blue" ? "#3B82F6" :
           v.color === "Red" ? "#EF4444" :
           "#6B7280",
    variantId: v.id,
  }))
}

export default function ProductDetailPage() {
  const params = useParams()
  const slug = params.slug as string

  // Find product by slug
  const product = findProductBySlug(slug)
  const colorOptions = getColorOptions(product)
  const relatedProducts = getRelatedProducts(product)

  const [selectedImage, setSelectedImage] = React.useState(0)
  const [selectedColor, setSelectedColor] = React.useState(colorOptions[0])
  const [selectedStorage, setSelectedStorage] = React.useState("256GB")
  const [quantity, setQuantity] = React.useState(1)
  const [pincode, setPincode] = React.useState("")
  const [deliveryInfo, setDeliveryInfo] = React.useState<string | null>(null)
  const [isAddingToCart, setIsAddingToCart] = React.useState(false)
  const [isLightboxOpen, setIsLightboxOpen] = React.useState(false)

  const addToCart = useCartStore((state) => state.addItem)
  const openCart = useCartStore((state) => state.openCart)
  const { toggleItem, isInWishlist } = useWishlistStore()
  const isWishlisted = isInWishlist(product.id)
  const hasDiscount = product.compareAtPrice && product.compareAtPrice > product.price
  const discountPercent = hasDiscount
    ? calculateDiscount(product.compareAtPrice!, product.price)
    : 0

  const handleAddToCart = async () => {
    setIsAddingToCart(true)
    const variant = product.variants?.find((v) => v.id === selectedColor.variantId)
    addToCart(product, variant, quantity)
    await new Promise((r) => setTimeout(r, 500))
    setIsAddingToCart(false)
    openCart()
  }

  const handleBuyNow = () => {
    handleAddToCart()
    // Redirect to checkout
  }

  const checkDelivery = () => {
    if (pincode.length === 6) {
      setDeliveryInfo("Delivery by Jan 3, 2025 | Free Delivery")
    }
  }

  // Lightbox navigation
  const goToNextImage = () => {
    if (product.images) {
      setSelectedImage((prev) => (prev + 1) % product.images!.length)
    }
  }

  const goToPrevImage = () => {
    if (product.images) {
      setSelectedImage((prev) => (prev - 1 + product.images!.length) % product.images!.length)
    }
  }

  // Keyboard navigation for lightbox
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isLightboxOpen) return

      switch (e.key) {
        case "Escape":
          setIsLightboxOpen(false)
          break
        case "ArrowRight":
          goToNextImage()
          break
        case "ArrowLeft":
          goToPrevImage()
          break
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isLightboxOpen])

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Breadcrumb */}
      <nav className="flex items-center text-sm text-muted-foreground mb-6">
        <Link href="/" className="hover:text-foreground">Home</Link>
        <ChevronRight className="h-4 w-4 mx-2" />
        <Link href={`/category/${product.category?.slug}`} className="hover:text-foreground">
          {product.category?.name}
        </Link>
        <ChevronRight className="h-4 w-4 mx-2" />
        <span className="text-foreground line-clamp-1">{product.name}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Image Gallery */}
        <div className="space-y-4">
          {/* Main Image */}
          <div
            className="relative aspect-square rounded-2xl overflow-hidden bg-slate-100 cursor-zoom-in group"
            onClick={() => setIsLightboxOpen(true)}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedImage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="absolute inset-0"
              >
                <Image
                  src={product.images?.[selectedImage]?.url || "/placeholder.jpg"}
                  alt={product.images?.[selectedImage]?.alt || product.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  priority
                />
              </motion.div>
            </AnimatePresence>

            {/* Zoom indicator */}
            <div className="absolute bottom-4 right-4 bg-black/50 text-white px-3 py-1.5 rounded-lg text-sm flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
              <ZoomIn className="h-4 w-4" />
              Click to zoom
            </div>

            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              {hasDiscount && (
                <Badge variant="discount" className="text-sm font-bold">
                  {discountPercent}% OFF
                </Badge>
              )}
              {product.isFeatured && (
                <Badge variant="bestseller" className="text-sm">
                  Bestseller
                </Badge>
              )}
            </div>

            {/* Actions */}
            <div className="absolute top-4 right-4 flex flex-col gap-2">
              <Button
                size="icon"
                variant={isWishlisted ? "destructive" : "secondary"}
                className="rounded-full shadow-lg"
                onClick={() => toggleItem(product)}
              >
                <Heart className={cn("h-5 w-5", isWishlisted && "fill-current")} />
              </Button>
              <Button size="icon" variant="secondary" className="rounded-full shadow-lg">
                <Share2 className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Thumbnails */}
          <div className="flex gap-3 overflow-x-auto pb-2">
            {product.images?.map((image, index) => (
              <button
                key={image.id}
                onClick={() => setSelectedImage(index)}
                className={cn(
                  "relative w-20 h-20 rounded-lg overflow-hidden shrink-0 border-2 transition-all",
                  selectedImage === index
                    ? "border-orange-500"
                    : "border-transparent hover:border-slate-300"
                )}
              >
                <Image
                  src={image.url}
                  alt={image.alt || ""}
                  fill
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          {/* Brand */}
          <Link
            href={`/brand/${product.brand?.slug}`}
            className="text-sm font-medium text-orange-500 hover:underline"
          >
            {product.brand?.name}
          </Link>

          {/* Title */}
          <h1 className="text-2xl lg:text-3xl font-bold">{product.name}</h1>

          {/* Rating */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 px-2 py-1 bg-green-600 text-white rounded-lg text-sm font-medium">
              <span>{product.averageRating?.toFixed(1)}</span>
              <Star className="h-3.5 w-3.5 fill-current" />
            </div>
            <span className="text-muted-foreground">
              {product.reviewCount?.toLocaleString()} Ratings & Reviews
            </span>
          </div>

          {/* Price */}
          <div className="space-y-1">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-bold">{formatPrice(product.price)}</span>
              {hasDiscount && (
                <>
                  <span className="text-xl text-muted-foreground line-through">
                    {formatPrice(product.compareAtPrice!)}
                  </span>
                  <Badge variant="success" className="text-sm">
                    {discountPercent}% off
                  </Badge>
                </>
              )}
            </div>
            <p className="text-sm text-muted-foreground">Inclusive of all taxes</p>
          </div>

          <Separator />

          {/* Color Selection */}
          <div>
            <h3 className="font-medium mb-3">
              Color: <span className="font-normal">{selectedColor.name}</span>
            </h3>
            <div className="flex gap-3">
              {colorOptions.map((option) => (
                <button
                  key={option.variantId}
                  onClick={() => setSelectedColor(option)}
                  className={cn(
                    "w-10 h-10 rounded-full border-2 transition-all relative",
                    selectedColor.variantId === option.variantId
                      ? "border-orange-500 scale-110"
                      : "border-slate-200 hover:border-slate-400"
                  )}
                  style={{ backgroundColor: option.color }}
                  title={option.name}
                >
                  {selectedColor.variantId === option.variantId && (
                    <Check className="absolute inset-0 m-auto h-4 w-4 text-white drop-shadow" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Storage Selection */}
          <div>
            <h3 className="font-medium mb-3">Storage</h3>
            <div className="flex flex-wrap gap-3">
              {storageOptions.map((storage) => (
                <button
                  key={storage}
                  onClick={() => setSelectedStorage(storage)}
                  className={cn(
                    "px-4 py-2 rounded-lg border-2 text-sm font-medium transition-all",
                    selectedStorage === storage
                      ? "border-orange-500 bg-orange-50 text-orange-600"
                      : "border-slate-200 hover:border-slate-400"
                  )}
                >
                  {storage}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div>
            <h3 className="font-medium mb-3">Quantity</h3>
            <div className="flex items-center gap-3">
              <div className="flex items-center border rounded-lg">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setQuantity(Math.min(10, quantity + 1))}
                  disabled={quantity >= 10}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <span className="text-sm text-muted-foreground">
                {product.stock} items left
              </span>
            </div>
          </div>

          {/* Delivery Check */}
          <Card className="p-4">
            <div className="flex items-center gap-2 mb-3">
              <MapPin className="h-5 w-5 text-muted-foreground" />
              <span className="font-medium">Check Delivery</span>
            </div>
            <div className="flex gap-2">
              <Input
                placeholder="Enter Pincode"
                value={pincode}
                onChange={(e) => setPincode(e.target.value.slice(0, 6))}
                className="w-40"
              />
              <Button variant="outline" onClick={checkDelivery}>
                Check
              </Button>
            </div>
            {deliveryInfo && (
              <p className="mt-2 text-sm text-green-600 flex items-center gap-1">
                <Truck className="h-4 w-4" />
                {deliveryInfo}
              </p>
            )}
          </Card>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <Button
              size="lg"
              className={cn(
                "flex-1 gap-2",
                isAddingToCart && "animate-cart-bounce"
              )}
              onClick={handleAddToCart}
            >
              <ShoppingCart className="h-5 w-5" />
              Add to Cart
            </Button>
            <Button
              size="lg"
              variant="amazon"
              className="flex-1"
              onClick={handleBuyNow}
            >
              Buy Now
            </Button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-3 rounded-lg bg-slate-50">
              <Truck className="h-6 w-6 mx-auto mb-1 text-orange-500" />
              <p className="text-xs font-medium">Free Delivery</p>
            </div>
            <div className="text-center p-3 rounded-lg bg-slate-50">
              <RotateCcw className="h-6 w-6 mx-auto mb-1 text-orange-500" />
              <p className="text-xs font-medium">7 Day Return</p>
            </div>
            <div className="text-center p-3 rounded-lg bg-slate-50">
              <Shield className="h-6 w-6 mx-auto mb-1 text-orange-500" />
              <p className="text-xs font-medium">1 Year Warranty</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Section */}
      <div className="mt-12">
        <Tabs defaultValue="description" className="w-full">
          <TabsList className="w-full justify-start border-b rounded-none h-auto p-0 bg-transparent">
            <TabsTrigger
              value="description"
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-orange-500 data-[state=active]:bg-transparent"
            >
              Description
            </TabsTrigger>
            <TabsTrigger
              value="specifications"
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-orange-500 data-[state=active]:bg-transparent"
            >
              Specifications
            </TabsTrigger>
            <TabsTrigger
              value="reviews"
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-orange-500 data-[state=active]:bg-transparent"
            >
              Reviews ({product.reviewCount})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="description" className="mt-6">
            <div className="prose max-w-none">
              <p className="whitespace-pre-line">{product.description}</p>
            </div>
          </TabsContent>

          <TabsContent value="specifications" className="mt-6">
            <div className="grid md:grid-cols-2 gap-4">
              {[
                { label: "Brand", value: "Apple" },
                { label: "Model", value: "iPhone 15 Pro Max" },
                { label: "Display", value: '6.7" Super Retina XDR' },
                { label: "Processor", value: "A17 Pro" },
                { label: "RAM", value: "8GB" },
                { label: "Storage", value: selectedStorage },
                { label: "Camera", value: "48MP + 12MP + 12MP" },
                { label: "Battery", value: "4441 mAh" },
                { label: "OS", value: "iOS 17" },
                { label: "Network", value: "5G" },
              ].map((spec) => (
                <div
                  key={spec.label}
                  className="flex border-b py-3"
                >
                  <span className="w-40 text-muted-foreground">{spec.label}</span>
                  <span className="font-medium">{spec.value}</span>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="reviews" className="mt-6">
            {/* Rating Summary */}
            <div className="flex flex-col md:flex-row gap-8 mb-8">
              <div className="text-center p-6 bg-slate-50 rounded-xl">
                <div className="text-5xl font-bold mb-2">{product.averageRating}</div>
                <div className="flex justify-center mb-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={cn(
                        "h-5 w-5",
                        star <= Math.round(product.averageRating || 0)
                          ? "text-yellow-400 fill-yellow-400"
                          : "text-slate-200"
                      )}
                    />
                  ))}
                </div>
                <p className="text-muted-foreground">
                  {product.reviewCount?.toLocaleString()} reviews
                </p>
              </div>

              <div className="flex-1 space-y-2">
                {[5, 4, 3, 2, 1].map((rating) => {
                  const percentage = rating === 5 ? 72 : rating === 4 ? 18 : rating === 3 ? 6 : rating === 2 ? 2 : 2
                  return (
                    <div key={rating} className="flex items-center gap-3">
                      <span className="w-8 text-sm">{rating} ★</span>
                      <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-green-500 rounded-full"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                      <span className="w-12 text-sm text-muted-foreground">
                        {percentage}%
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Reviews List */}
            <div className="space-y-6">
              {product.reviews.map((review) => (
                <Card key={review.id} className="p-6">
                  <div className="flex items-start gap-4">
                    <Avatar>
                      <AvatarImage src={review.user?.avatar || ""} />
                      <AvatarFallback>
                        {review.user?.name?.charAt(0) || "U"}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium">{review.user?.name}</span>
                        {review.isVerified && (
                          <Badge variant="success" className="text-xs">
                            Verified Purchase
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-2 mb-2">
                        <div className="flex">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={cn(
                                "h-4 w-4",
                                star <= review.rating
                                  ? "text-yellow-400 fill-yellow-400"
                                  : "text-slate-200"
                              )}
                            />
                          ))}
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {formatDate(review.createdAt)}
                        </span>
                      </div>
                      {review.title && (
                        <h4 className="font-medium mb-1">{review.title}</h4>
                      )}
                      <p className="text-muted-foreground">{review.comment}</p>
                      <div className="flex items-center gap-4 mt-3">
                        <button className="text-sm text-muted-foreground hover:text-foreground">
                          Helpful ({review.helpful})
                        </button>
                        <button className="text-sm text-muted-foreground hover:text-foreground">
                          Report
                        </button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Related Products */}
      <ProductCarousel
        title="Similar Products"
        subtitle="You might also like"
        products={[...relatedProducts, ...relatedProducts, ...relatedProducts]}
        className="mt-12"
      />

      {/* Image Lightbox Modal */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
            onClick={() => setIsLightboxOpen(false)}
          >
            {/* Close Button */}
            <Button
              size="icon"
              variant="ghost"
              className="absolute top-4 right-4 text-white hover:bg-white/20 z-10"
              onClick={() => setIsLightboxOpen(false)}
            >
              <X className="h-6 w-6" />
            </Button>

            {/* Image Counter */}
            <div className="absolute top-4 left-4 text-white/80 text-sm">
              {selectedImage + 1} / {product.images?.length || 0}
            </div>

            {/* Previous Button */}
            <Button
              size="icon"
              variant="ghost"
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20 h-12 w-12"
              onClick={(e) => {
                e.stopPropagation()
                goToPrevImage()
              }}
            >
              <ChevronLeft className="h-8 w-8" />
            </Button>

            {/* Main Image */}
            <motion.div
              key={selectedImage}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-4xl aspect-square mx-16"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={product.images?.[selectedImage]?.url || "/placeholder.jpg"}
                alt={product.images?.[selectedImage]?.alt || product.name}
                fill
                className="object-contain"
                priority
              />
            </motion.div>

            {/* Next Button */}
            <Button
              size="icon"
              variant="ghost"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20 h-12 w-12"
              onClick={(e) => {
                e.stopPropagation()
                goToNextImage()
              }}
            >
              <ChevronRight className="h-8 w-8" />
            </Button>

            {/* Thumbnails */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
              {product.images?.map((image, index) => (
                <button
                  key={image.id}
                  onClick={(e) => {
                    e.stopPropagation()
                    setSelectedImage(index)
                  }}
                  className={cn(
                    "relative w-16 h-16 rounded-lg overflow-hidden border-2 transition-all",
                    selectedImage === index
                      ? "border-white opacity-100"
                      : "border-transparent opacity-50 hover:opacity-75"
                  )}
                >
                  <Image
                    src={image.url}
                    alt={image.alt || ""}
                    fill
                    className="object-cover"
                  />
                </button>
              ))}
            </div>

            {/* Keyboard hints */}
            <div className="absolute bottom-6 right-6 text-white/50 text-xs hidden sm:block">
              Use ← → to navigate • ESC to close
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
