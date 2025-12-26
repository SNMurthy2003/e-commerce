"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import {
  ChevronRight,
  MapPin,
  CreditCard,
  Truck,
  Shield,
  Check,
  Plus,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { useCartStore } from "@/lib/store/cart-store"
import { formatPrice, cn } from "@/lib/utils"

const mockAddresses = [
  {
    id: "1",
    type: "HOME",
    name: "John Doe",
    phone: "9876543210",
    street: "123, Green Valley Apartments, MG Road",
    city: "Mumbai",
    state: "Maharashtra",
    postalCode: "400001",
    country: "India",
    isDefault: true,
  },
  {
    id: "2",
    type: "WORK",
    name: "John Doe",
    phone: "9876543210",
    street: "Office 401, Tech Park, Andheri East",
    city: "Mumbai",
    state: "Maharashtra",
    postalCode: "400069",
    country: "India",
    isDefault: false,
  },
]

const paymentMethods = [
  { id: "upi", name: "UPI", icon: "💳", description: "Pay using any UPI app" },
  { id: "card", name: "Credit/Debit Card", icon: "💳", description: "Visa, Mastercard, RuPay" },
  { id: "netbanking", name: "Net Banking", icon: "🏦", description: "All major banks supported" },
  { id: "wallet", name: "Wallets", icon: "👛", description: "Paytm, PhonePe, Amazon Pay" },
  { id: "cod", name: "Cash on Delivery", icon: "💵", description: "Pay when you receive" },
]

export default function CheckoutPage() {
  const router = useRouter()
  const { items, getSubtotal, getDiscount, getTotal, clearCart, couponCode } = useCartStore()

  const [currentStep, setCurrentStep] = React.useState(1)
  const [selectedAddress, setSelectedAddress] = React.useState(mockAddresses[0])
  const [selectedPayment, setSelectedPayment] = React.useState<string | null>(null)
  const [isProcessing, setIsProcessing] = React.useState(false)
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

  const handlePlaceOrder = async () => {
    if (!selectedPayment) return

    setIsProcessing(true)

    // Simulate payment processing
    await new Promise((r) => setTimeout(r, 2000))

    // Clear cart and redirect to success page
    clearCart()
    router.push("/orders/success?order=SV" + Date.now().toString(36).toUpperCase())
  }

  if (items.length === 0) {
    router.push("/cart")
    return null
  }

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Breadcrumb */}
      <nav className="flex items-center text-sm text-muted-foreground mb-6">
        <Link href="/" className="hover:text-foreground">Home</Link>
        <ChevronRight className="h-4 w-4 mx-2" />
        <Link href="/cart" className="hover:text-foreground">Cart</Link>
        <ChevronRight className="h-4 w-4 mx-2" />
        <span className="text-foreground">Checkout</span>
      </nav>

      {/* Progress Steps */}
      <div className="flex items-center justify-center mb-8">
        {[
          { step: 1, label: "Address" },
          { step: 2, label: "Payment" },
          { step: 3, label: "Review" },
        ].map((s, index) => (
          <React.Fragment key={s.step}>
            <div
              className={cn(
                "flex items-center gap-2",
                currentStep >= s.step ? "text-orange-500" : "text-muted-foreground"
              )}
            >
              <div
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium",
                  currentStep > s.step
                    ? "bg-green-500 text-white"
                    : currentStep === s.step
                    ? "bg-orange-500 text-white"
                    : "bg-slate-200"
                )}
              >
                {currentStep > s.step ? <Check className="h-4 w-4" /> : s.step}
              </div>
              <span className="hidden sm:block font-medium">{s.label}</span>
            </div>
            {index < 2 && (
              <div
                className={cn(
                  "w-16 sm:w-24 h-1 mx-2 rounded-full",
                  currentStep > s.step ? "bg-green-500" : "bg-slate-200"
                )}
              />
            )}
          </React.Fragment>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Step 1: Address */}
          {currentStep === 1 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <Card className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold flex items-center gap-2">
                    <MapPin className="h-5 w-5" />
                    Delivery Address
                  </h2>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm" className="gap-1">
                        <Plus className="h-4 w-4" />
                        Add New
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Add New Address</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4 pt-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label>Full Name</Label>
                            <Input placeholder="Enter name" />
                          </div>
                          <div>
                            <Label>Phone Number</Label>
                            <Input placeholder="10-digit number" />
                          </div>
                        </div>
                        <div>
                          <Label>Address</Label>
                          <Input placeholder="House no., Street, Area" />
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                          <div>
                            <Label>City</Label>
                            <Input placeholder="City" />
                          </div>
                          <div>
                            <Label>State</Label>
                            <Input placeholder="State" />
                          </div>
                          <div>
                            <Label>Pincode</Label>
                            <Input placeholder="6-digit" />
                          </div>
                        </div>
                        <Button className="w-full">Save Address</Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>

                <div className="space-y-4">
                  {mockAddresses.map((address) => (
                    <div
                      key={address.id}
                      onClick={() => setSelectedAddress(address)}
                      className={cn(
                        "p-4 border rounded-xl cursor-pointer transition-all",
                        selectedAddress.id === address.id
                          ? "border-orange-500 bg-orange-50"
                          : "hover:border-slate-400"
                      )}
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant="secondary">{address.type}</Badge>
                            {address.isDefault && (
                              <Badge variant="outline">Default</Badge>
                            )}
                          </div>
                          <p className="font-medium">{address.name}</p>
                          <p className="text-sm text-muted-foreground mt-1">
                            {address.street}, {address.city}, {address.state} -{" "}
                            {address.postalCode}
                          </p>
                          <p className="text-sm text-muted-foreground mt-1">
                            Phone: {address.phone}
                          </p>
                        </div>
                        <div
                          className={cn(
                            "w-5 h-5 rounded-full border-2 flex items-center justify-center",
                            selectedAddress.id === address.id
                              ? "border-orange-500"
                              : "border-slate-300"
                          )}
                        >
                          {selectedAddress.id === address.id && (
                            <div className="w-3 h-3 rounded-full bg-orange-500" />
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <Button
                  className="w-full mt-6"
                  size="lg"
                  onClick={() => setCurrentStep(2)}
                >
                  Continue to Payment
                </Button>
              </Card>
            </motion.div>
          )}

          {/* Step 2: Payment */}
          {currentStep === 2 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <Card className="p-6">
                <h2 className="text-xl font-bold flex items-center gap-2 mb-6">
                  <CreditCard className="h-5 w-5" />
                  Payment Method
                </h2>

                <div className="space-y-3">
                  {paymentMethods.map((method) => (
                    <div
                      key={method.id}
                      onClick={() => setSelectedPayment(method.id)}
                      className={cn(
                        "p-4 border rounded-xl cursor-pointer transition-all",
                        selectedPayment === method.id
                          ? "border-orange-500 bg-orange-50"
                          : "hover:border-slate-400"
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{method.icon}</span>
                          <div>
                            <p className="font-medium">{method.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {method.description}
                            </p>
                          </div>
                        </div>
                        <div
                          className={cn(
                            "w-5 h-5 rounded-full border-2 flex items-center justify-center",
                            selectedPayment === method.id
                              ? "border-orange-500"
                              : "border-slate-300"
                          )}
                        >
                          {selectedPayment === method.id && (
                            <div className="w-3 h-3 rounded-full bg-orange-500" />
                          )}
                        </div>
                      </div>

                      {/* Card Details Form */}
                      {selectedPayment === "card" && method.id === "card" && (
                        <div className="mt-4 pt-4 border-t space-y-4">
                          <div>
                            <Label>Card Number</Label>
                            <Input placeholder="1234 5678 9012 3456" />
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <Label>Expiry Date</Label>
                              <Input placeholder="MM/YY" />
                            </div>
                            <div>
                              <Label>CVV</Label>
                              <Input placeholder="123" type="password" />
                            </div>
                          </div>
                          <div>
                            <Label>Name on Card</Label>
                            <Input placeholder="JOHN DOE" />
                          </div>
                        </div>
                      )}

                      {/* UPI Form */}
                      {selectedPayment === "upi" && method.id === "upi" && (
                        <div className="mt-4 pt-4 border-t">
                          <Label>UPI ID</Label>
                          <Input placeholder="yourname@upi" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="flex gap-4 mt-6">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => setCurrentStep(1)}
                  >
                    Back
                  </Button>
                  <Button
                    className="flex-1"
                    size="lg"
                    onClick={() => setCurrentStep(3)}
                    disabled={!selectedPayment}
                  >
                    Review Order
                  </Button>
                </div>
              </Card>
            </motion.div>
          )}

          {/* Step 3: Review */}
          {currentStep === 3 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <Card className="p-6">
                <h2 className="text-xl font-bold mb-6">Review Your Order</h2>

                {/* Delivery Address Summary */}
                <div className="p-4 bg-slate-50 rounded-xl mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      Delivery Address
                    </h3>
                    <Button variant="link" size="sm" onClick={() => setCurrentStep(1)}>
                      Change
                    </Button>
                  </div>
                  <p className="text-sm">{selectedAddress.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {selectedAddress.street}, {selectedAddress.city},{" "}
                    {selectedAddress.state} - {selectedAddress.postalCode}
                  </p>
                </div>

                {/* Payment Method Summary */}
                <div className="p-4 bg-slate-50 rounded-xl mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium flex items-center gap-2">
                      <CreditCard className="h-4 w-4" />
                      Payment Method
                    </h3>
                    <Button variant="link" size="sm" onClick={() => setCurrentStep(2)}>
                      Change
                    </Button>
                  </div>
                  <p className="text-sm">
                    {paymentMethods.find((m) => m.id === selectedPayment)?.name}
                  </p>
                </div>

                {/* Order Items */}
                <h3 className="font-medium mb-4">
                  Order Items ({items.length})
                </h3>
                <div className="space-y-3 mb-6">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-3">
                      <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-slate-100 shrink-0">
                        <Image
                          src={item.product.images?.[0]?.url || "/placeholder.jpg"}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium line-clamp-1">{item.product.name}</p>
                        <p className="text-sm text-muted-foreground">
                          Qty: {item.quantity}
                        </p>
                      </div>
                      <p className="font-medium shrink-0">
                        {formatPrice(
                          (item.variant?.price || item.product.price) * item.quantity
                        )}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="flex gap-4">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => setCurrentStep(2)}
                  >
                    Back
                  </Button>
                  <Button
                    className="flex-1"
                    size="lg"
                    onClick={handlePlaceOrder}
                    disabled={isProcessing}
                  >
                    {isProcessing ? "Processing..." : `Pay ${formatPrice(total)}`}
                  </Button>
                </div>
              </Card>
            </motion.div>
          )}
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-1">
          <Card className="p-6 sticky top-24">
            <h2 className="text-lg font-bold mb-4">Order Summary</h2>

            {/* Items Preview */}
            <Accordion type="single" collapsible className="mb-4">
              <AccordionItem value="items" className="border-none">
                <AccordionTrigger className="hover:no-underline py-2">
                  <span className="text-sm">
                    {items.length} {items.length === 1 ? "Item" : "Items"}
                  </span>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-2">
                    {items.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center gap-2 text-sm"
                      >
                        <span className="flex-1 line-clamp-1">
                          {item.product.name}
                        </span>
                        <span className="text-muted-foreground">
                          x{item.quantity}
                        </span>
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            <Separator className="my-4" />

            {/* Price Breakdown */}
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-sm text-green-600">
                  <span>Coupon ({couponCode})</span>
                  <span>-{formatPrice(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Shipping</span>
                <span className={shipping === 0 ? "text-green-600" : ""}>
                  {shipping === 0 ? "FREE" : formatPrice(shipping)}
                </span>
              </div>
            </div>

            <Separator className="my-4" />

            <div className="flex justify-between items-center">
              <span className="text-lg font-bold">Total</span>
              <span className="text-xl font-bold">{formatPrice(total)}</span>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap items-center justify-center gap-4 mt-6 pt-4 border-t text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <Shield className="h-4 w-4" />
                Secure
              </div>
              <div className="flex items-center gap-1">
                <Truck className="h-4 w-4" />
                Fast Delivery
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
