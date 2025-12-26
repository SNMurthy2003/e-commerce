"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import {
  Trash2,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  ChevronRight,
  Shield,
  Truck,
  ArrowRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { useCartStore } from "@/lib/store/cart-store"
import { formatPrice } from "@/lib/utils"

export default function CartPage() {
  const {
    items,
    updateQuantity,
    removeItem,
    getSubtotal,
    getDiscount,
    getTotal,
    couponCode,
    applyCoupon,
    removeCoupon,
  } = useCartStore()

  const [couponInput, setCouponInput] = React.useState("")
  const [couponError, setCouponError] = React.useState("")
  const [couponLoading, setCouponLoading] = React.useState(false)
  const [isHydrated, setIsHydrated] = React.useState(false)

  // Handle hydration
  React.useEffect(() => {
    useCartStore.persist.rehydrate()
    setIsHydrated(true)
  }, [])

  const subtotal = getSubtotal()
  const discount = getDiscount()
  const shipping = subtotal > 499 ? 0 : 49
  const total = getTotal() + shipping

  // Show loading state during hydration
  if (!isHydrated) {
    return (
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500" />
        </div>
      </div>
    )
  }

  const handleApplyCoupon = async () => {
    if (!couponInput.trim()) return

    setCouponLoading(true)
    setCouponError("")

    // Simulate API call
    await new Promise((r) => setTimeout(r, 1000))

    // Mock coupon validation
    if (couponInput.toUpperCase() === "SAVE10") {
      applyCoupon("SAVE10", subtotal * 0.1)
      setCouponInput("")
    } else if (couponInput.toUpperCase() === "FLAT500") {
      applyCoupon("FLAT500", 500)
      setCouponInput("")
    } else {
      setCouponError("Invalid coupon code")
    }

    setCouponLoading(false)
  }

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-md mx-auto text-center">
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-slate-100 flex items-center justify-center">
            <ShoppingBag className="h-12 w-12 text-slate-400" />
          </div>
          <h1 className="text-2xl font-bold mb-2">Your cart is empty</h1>
          <p className="text-muted-foreground mb-6">
            Looks like you haven&apos;t added anything to your cart yet.
          </p>
          <Link href="/products">
            <Button size="lg" className="gap-2">
              Continue Shopping
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Breadcrumb */}
      <nav className="flex items-center text-sm text-muted-foreground mb-6">
        <Link href="/" className="hover:text-foreground">Home</Link>
        <ChevronRight className="h-4 w-4 mx-2" />
        <span className="text-foreground">Shopping Cart</span>
      </nav>

      <h1 className="text-2xl font-bold mb-6">
        Shopping Cart ({items.length} {items.length === 1 ? "item" : "items"})
      </h1>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          <AnimatePresence>
            {items.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="p-4">
                  <div className="flex gap-4">
                    {/* Product Image */}
                    <Link
                      href={`/products/${item.product.slug}`}
                      className="relative w-24 h-24 md:w-32 md:h-32 rounded-lg overflow-hidden bg-slate-100 shrink-0"
                    >
                      <Image
                        src={item.product.images?.[0]?.url || "/placeholder.jpg"}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                      />
                    </Link>

                    {/* Product Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between gap-4">
                        <div>
                          <Link
                            href={`/products/${item.product.slug}`}
                            className="font-medium hover:text-orange-500 transition-colors line-clamp-2"
                          >
                            {item.product.name}
                          </Link>
                          {item.variant && (
                            <p className="text-sm text-muted-foreground mt-1">
                              {item.variant.color && `Color: ${item.variant.color}`}
                              {item.variant.size && ` | Size: ${item.variant.size}`}
                            </p>
                          )}
                          <p className="text-sm text-muted-foreground">
                            Seller: ShopVerse
                          </p>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="shrink-0 text-muted-foreground hover:text-destructive"
                          onClick={() => removeItem(item.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>

                      <div className="flex items-end justify-between mt-4">
                        {/* Quantity */}
                        <div className="flex items-center border rounded-lg">
                          <Button
                            variant="ghost"
                            size="iconSm"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="w-10 text-center text-sm font-medium">
                            {item.quantity}
                          </span>
                          <Button
                            variant="ghost"
                            size="iconSm"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            disabled={item.quantity >= 10}
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>

                        {/* Price */}
                        <div className="text-right">
                          <p className="font-bold">
                            {formatPrice(
                              (item.variant?.price || item.product.price) * item.quantity
                            )}
                          </p>
                          {item.product.compareAtPrice && (
                            <p className="text-sm text-muted-foreground line-through">
                              {formatPrice(item.product.compareAtPrice * item.quantity)}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Continue Shopping */}
          <div className="flex justify-between items-center pt-4">
            <Link href="/products">
              <Button variant="outline" className="gap-2">
                <ArrowRight className="h-4 w-4 rotate-180" />
                Continue Shopping
              </Button>
            </Link>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <Card className="p-6 sticky top-24">
            <h2 className="text-lg font-bold mb-4">Order Summary</h2>

            {/* Coupon Code */}
            <div className="mb-6">
              {couponCode ? (
                <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Tag className="h-4 w-4 text-green-600" />
                    <span className="font-medium text-green-600">{couponCode}</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-green-600 hover:text-green-700"
                    onClick={removeCoupon}
                  >
                    Remove
                  </Button>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <Input
                      placeholder="Enter coupon code"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                    />
                    <Button
                      variant="outline"
                      onClick={handleApplyCoupon}
                      disabled={couponLoading}
                    >
                      {couponLoading ? "..." : "Apply"}
                    </Button>
                  </div>
                  {couponError && (
                    <p className="text-sm text-destructive">{couponError}</p>
                  )}
                  <p className="text-xs text-muted-foreground">
                    Try: SAVE10, FLAT500
                  </p>
                </div>
              )}
            </div>

            <Separator className="my-4" />

            {/* Price Breakdown */}
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Coupon Discount</span>
                  <span>-{formatPrice(discount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span className={shipping === 0 ? "text-green-600" : ""}>
                  {shipping === 0 ? "FREE" : formatPrice(shipping)}
                </span>
              </div>
            </div>

            <Separator className="my-4" />

            <div className="flex justify-between items-center mb-6">
              <span className="text-lg font-bold">Total</span>
              <span className="text-xl font-bold">{formatPrice(total)}</span>
            </div>

            {/* Savings Badge */}
            {(discount > 0 || shipping === 0) && (
              <Badge variant="success" className="w-full justify-center py-2 mb-4">
                You&apos;re saving {formatPrice(discount + (subtotal > 499 ? 49 : 0))} on this order!
              </Badge>
            )}

            <Link href="/checkout">
              <Button className="w-full" size="lg">
                Proceed to Checkout
              </Button>
            </Link>

            {/* Trust Badges */}
            <div className="flex items-center justify-center gap-4 mt-6 pt-4 border-t">
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Shield className="h-4 w-4" />
                Secure Checkout
              </div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Truck className="h-4 w-4" />
                Free Shipping
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
