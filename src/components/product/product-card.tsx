"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Heart, ShoppingCart, Eye, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { useCartStore } from "@/lib/store/cart-store"
import { useWishlistStore } from "@/lib/store/wishlist-store"
import { formatPrice, calculateDiscount } from "@/lib/utils"
import type { Product } from "@/types"
import { cn } from "@/lib/utils"

interface ProductCardProps {
  product: Product
  variant?: "default" | "horizontal" | "compact"
  showQuickView?: boolean
  className?: string
}

export function ProductCard({
  product,
  variant = "default",
  showQuickView = true,
  className,
}: ProductCardProps) {
  const [isHovered, setIsHovered] = React.useState(false)
  const [imageLoaded, setImageLoaded] = React.useState(false)
  const [isAddingToCart, setIsAddingToCart] = React.useState(false)

  const addToCart = useCartStore((state) => state.addItem)
  const { toggleItem, isInWishlist } = useWishlistStore()

  const isWishlisted = isInWishlist(product.id)
  const primaryImage = product.images?.[0]?.url || "/placeholder-product.jpg"
  const hasDiscount = product.compareAtPrice && product.compareAtPrice > product.price
  const discountPercent = hasDiscount
    ? calculateDiscount(product.compareAtPrice!, product.price)
    : 0

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsAddingToCart(true)
    addToCart(product)
    // Simulate animation delay
    await new Promise((resolve) => setTimeout(resolve, 500))
    setIsAddingToCart(false)
  }

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    toggleItem(product)
  }

  if (variant === "horizontal") {
    return (
      <Card className={cn("flex gap-4 p-4", className)}>
        <div className="relative w-32 h-32 shrink-0 rounded-lg overflow-hidden bg-slate-100">
          <Image
            src={primaryImage}
            alt={product.name}
            fill
            className="object-cover"
          />
        </div>
        <div className="flex-1 min-w-0">
          <Link href={`/products/${product.slug}`}>
            <h3 className="font-medium line-clamp-2 hover:text-orange-500 transition-colors">
              {product.name}
            </h3>
          </Link>
          <div className="flex items-center gap-1 mt-1">
            <div className="flex items-center gap-0.5 px-1.5 py-0.5 bg-green-600 text-white rounded text-xs font-medium">
              <span>{product.averageRating?.toFixed(1) || "4.0"}</span>
              <Star className="h-3 w-3 fill-current" />
            </div>
            <span className="text-xs text-muted-foreground">
              ({product.reviewCount || 0})
            </span>
          </div>
          <div className="flex items-center gap-2 mt-2">
            <span className="font-bold">{formatPrice(product.price)}</span>
            {hasDiscount && (
              <>
                <span className="text-sm text-muted-foreground line-through">
                  {formatPrice(product.compareAtPrice!)}
                </span>
                <span className="text-sm text-green-600 font-medium">
                  {discountPercent}% off
                </span>
              </>
            )}
          </div>
        </div>
      </Card>
    )
  }

  return (
    <motion.div
      className={cn("group", className)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="overflow-hidden h-full flex flex-col">
        {/* Image Container */}
        <Link href={`/products/${product.slug}`} className="relative aspect-square block">
          <div className="absolute inset-0 bg-slate-100">
            {!imageLoaded && (
              <div className="absolute inset-0 animate-shimmer" />
            )}
            <Image
              src={primaryImage}
              alt={product.name}
              fill
              className={cn(
                "object-cover transition-transform duration-500",
                isHovered && "scale-105",
                !imageLoaded && "opacity-0"
              )}
              onLoad={() => setImageLoaded(true)}
              sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
            />
          </div>

          {/* Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1 z-10">
            {hasDiscount && (
              <Badge variant="discount" className="text-xs">
                {discountPercent}% OFF
              </Badge>
            )}
            {product.isFeatured && (
              <Badge variant="bestseller" className="text-xs">
                Bestseller
              </Badge>
            )}
            {product.stock <= product.lowStockThreshold && product.stock > 0 && (
              <Badge variant="warning" className="text-xs">
                Low Stock
              </Badge>
            )}
          </div>

          {/* Quick Actions */}
          <motion.div
            className="absolute top-2 right-2 flex flex-col gap-2 z-10"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : 10 }}
            transition={{ duration: 0.2 }}
          >
            <Button
              size="iconSm"
              variant={isWishlisted ? "destructive" : "secondary"}
              className="rounded-full shadow-lg"
              onClick={handleToggleWishlist}
            >
              <Heart
                className={cn("h-4 w-4", isWishlisted && "fill-current")}
              />
            </Button>
            {showQuickView && (
              <Button
                size="iconSm"
                variant="secondary"
                className="rounded-full shadow-lg"
                onClick={(e) => {
                  e.preventDefault()
                  // TODO: Open quick view modal
                }}
              >
                <Eye className="h-4 w-4" />
              </Button>
            )}
          </motion.div>

          {/* Add to Cart Button */}
          <motion.div
            className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 to-transparent"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 10 }}
            transition={{ duration: 0.2 }}
          >
            <Button
              className={cn(
                "w-full gap-2 bg-white text-slate-900 hover:bg-orange-500 hover:text-white",
                isAddingToCart && "animate-cart-bounce"
              )}
              onClick={handleAddToCart}
              disabled={product.stock === 0}
            >
              <ShoppingCart className="h-4 w-4" />
              {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
            </Button>
          </motion.div>
        </Link>

        {/* Product Info */}
        <div className="p-4 flex-1 flex flex-col">
          {/* Brand */}
          {product.brand && (
            <span className="text-xs text-muted-foreground uppercase tracking-wide">
              {product.brand.name}
            </span>
          )}

          {/* Title */}
          <Link href={`/products/${product.slug}`}>
            <h3 className="font-medium line-clamp-2 mt-1 hover:text-orange-500 transition-colors">
              {product.name}
            </h3>
          </Link>

          {/* Rating */}
          <div className="flex items-center gap-1 mt-2">
            <div className="flex items-center">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={cn(
                    "h-3.5 w-3.5",
                    star <= Math.round(product.averageRating || 4)
                      ? "text-yellow-400 fill-yellow-400"
                      : "text-slate-200"
                  )}
                />
              ))}
            </div>
            <span className="text-xs text-muted-foreground">
              ({product.reviewCount || 0})
            </span>
          </div>

          {/* Price */}
          <div className="mt-auto pt-3">
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-bold">{formatPrice(product.price)}</span>
              {hasDiscount && (
                <span className="text-sm text-muted-foreground line-through">
                  {formatPrice(product.compareAtPrice!)}
                </span>
              )}
            </div>
            {hasDiscount && (
              <span className="text-sm text-green-600 font-medium">
                Save {formatPrice(product.compareAtPrice! - product.price)}
              </span>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  )
}

// Skeleton loader for product card
export function ProductCardSkeleton() {
  return (
    <Card className="overflow-hidden">
      <div className="aspect-square bg-slate-100 animate-shimmer" />
      <div className="p-4 space-y-3">
        <div className="h-3 bg-slate-100 rounded animate-shimmer w-1/3" />
        <div className="h-4 bg-slate-100 rounded animate-shimmer" />
        <div className="h-4 bg-slate-100 rounded animate-shimmer w-2/3" />
        <div className="flex items-center gap-2">
          <div className="h-3 w-16 bg-slate-100 rounded animate-shimmer" />
        </div>
        <div className="h-6 bg-slate-100 rounded animate-shimmer w-1/2" />
      </div>
    </Card>
  )
}
