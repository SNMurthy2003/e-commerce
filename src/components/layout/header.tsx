"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import {
  Search,
  ShoppingCart,
  Heart,
  User,
  Menu,
  X,
  ChevronDown,
  MapPin,
  Package,
  LogOut,
  Settings,
  Bell,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useCartStore } from "@/lib/store/cart-store"
import { useWishlistStore } from "@/lib/store/wishlist-store"
import { cn } from "@/lib/utils"

const categories = [
  {
    name: "Electronics",
    slug: "electronics",
    subcategories: [
      { name: "Mobiles", slug: "mobiles" },
      { name: "Laptops", slug: "laptops" },
      { name: "Tablets", slug: "tablets" },
      { name: "Cameras", slug: "cameras" },
      { name: "Audio", slug: "audio" },
      { name: "Accessories", slug: "accessories" },
    ],
  },
  {
    name: "Fashion",
    slug: "fashion",
    subcategories: [
      { name: "Men", slug: "men" },
      { name: "Women", slug: "women" },
      { name: "Kids", slug: "kids" },
      { name: "Footwear", slug: "footwear" },
      { name: "Watches", slug: "watches" },
      { name: "Bags", slug: "bags" },
    ],
  },
  {
    name: "Home & Living",
    slug: "home-living",
    subcategories: [
      { name: "Furniture", slug: "furniture" },
      { name: "Decor", slug: "decor" },
      { name: "Kitchen", slug: "kitchen" },
      { name: "Bedding", slug: "bedding" },
      { name: "Lighting", slug: "lighting" },
    ],
  },
  {
    name: "Beauty",
    slug: "beauty",
    subcategories: [
      { name: "Makeup", slug: "makeup" },
      { name: "Skincare", slug: "skincare" },
      { name: "Haircare", slug: "haircare" },
      { name: "Fragrances", slug: "fragrances" },
    ],
  },
  {
    name: "Sports",
    slug: "sports",
    subcategories: [
      { name: "Fitness", slug: "fitness" },
      { name: "Outdoor", slug: "outdoor" },
      { name: "Team Sports", slug: "team-sports" },
      { name: "Sportswear", slug: "sportswear" },
    ],
  },
]

export function Header() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = React.useState("")
  const [isScrolled, setIsScrolled] = React.useState(false)
  const [activeCategory, setActiveCategory] = React.useState<string | null>(null)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false)

  const cartItemCount = useCartStore((state) => state.getItemCount())
  const wishlistCount = useWishlistStore((state) => state.getItemCount())

  // Mock user state - replace with actual auth
  const isLoggedIn = false
  const user = null

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchQuery.trim())}`)
    }
  }

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        isScrolled ? "bg-white/95 backdrop-blur-md shadow-md" : "bg-white"
      )}
    >
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white py-1.5 text-xs">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              Deliver to Mumbai 400001
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/seller" className="hover:text-orange-400 transition-colors">
              Become a Seller
            </Link>
            <Link href="/help" className="hover:text-orange-400 transition-colors">
              Help Center
            </Link>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Left Section - Mobile Menu & Logo */}
          <div className="flex items-center gap-3">
            {/* Mobile Menu Button */}
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-80">
                <SheetHeader>
                  <SheetTitle>Menu</SheetTitle>
                </SheetHeader>
                <nav className="mt-6 space-y-2">
                  {categories.map((category) => (
                    <div key={category.slug}>
                      <Link
                        href={`/products?category=${category.slug}`}
                        className="block px-4 py-2 font-medium hover:bg-accent rounded-lg"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {category.name}
                      </Link>
                      <div className="pl-4 space-y-1">
                        {category.subcategories.map((sub) => (
                          <Link
                            key={sub.slug}
                            href={`/products?category=${category.slug}&subcategory=${sub.slug}`}
                            className="block px-4 py-1.5 text-sm text-muted-foreground hover:text-foreground"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                  <div className="border-t pt-2 mt-2">
                    <Link
                      href="/products?deals=true"
                      className="block px-4 py-2 font-medium text-orange-500 hover:bg-accent rounded-lg"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Today&apos;s Deals
                    </Link>
                    <Link
                      href="/products?new=true"
                      className="block px-4 py-2 font-medium text-green-600 hover:bg-accent rounded-lg"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      New Arrivals
                    </Link>
                  </div>
                </nav>
              </SheetContent>
            </Sheet>

            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 shrink-0">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center shadow-lg shadow-orange-500/20">
                <span className="text-white font-bold text-xl">S</span>
              </div>
              <span className="hidden sm:block text-xl font-bold bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
                ShopVerse
              </span>
            </Link>
          </div>

          {/* Center Section - Search Bar */}
          <form onSubmit={handleSearch} className="flex-1 max-w-xl lg:max-w-2xl mx-4">
            <div className="relative">
              <Input
                type="search"
                placeholder="Search for products, brands and more..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-12 pl-5 pr-14 rounded-full border-2 border-slate-200 focus:border-orange-500 bg-slate-50 focus:bg-white transition-all text-sm"
              />
              <Button
                type="submit"
                size="icon"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-orange-500 hover:bg-orange-600"
              >
                <Search className="h-4 w-4" />
              </Button>
            </div>
          </form>

          {/* Right Section - Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Wishlist */}
            <Link href="/wishlist">
              <Button variant="ghost" size="icon" className="relative">
                <Heart className="h-5 w-5" />
                {wishlistCount > 0 && (
                  <Badge
                    variant="destructive"
                    className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center text-[10px]"
                  >
                    {wishlistCount}
                  </Badge>
                )}
              </Button>
            </Link>

            {/* Cart */}
            <Link href="/cart">
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
                {cartItemCount > 0 && (
                  <Badge
                    className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center text-[10px] bg-orange-500"
                  >
                    {cartItemCount}
                  </Badge>
                )}
              </Button>
            </Link>

            {/* User Menu */}
            {isLoggedIn ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="gap-2">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src="/placeholder-avatar.jpg" />
                      <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                    <span className="hidden md:block">John</span>
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/profile" className="cursor-pointer">
                      <User className="mr-2 h-4 w-4" />
                      Profile
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/orders" className="cursor-pointer">
                      <Package className="mr-2 h-4 w-4" />
                      Orders
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/wishlist" className="cursor-pointer">
                      <Heart className="mr-2 h-4 w-4" />
                      Wishlist
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/notifications" className="cursor-pointer">
                      <Bell className="mr-2 h-4 w-4" />
                      Notifications
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/profile/settings" className="cursor-pointer">
                      <Settings className="mr-2 h-4 w-4" />
                      Settings
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-destructive cursor-pointer">
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link href="/login">
                <Button variant="outline" className="gap-2">
                  <User className="h-4 w-4" />
                  <span className="hidden sm:block">Login</span>
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Categories Navigation */}
      <nav className="hidden lg:block border-t bg-slate-50">
        <div className="container mx-auto px-4">
          <ul className="flex items-center justify-center gap-1">
            {categories.map((category) => (
              <li
                key={category.slug}
                className="relative"
                onMouseEnter={() => setActiveCategory(category.slug)}
                onMouseLeave={() => setActiveCategory(null)}
              >
                <Link
                  href={`/products?category=${category.slug}`}
                  className={cn(
                    "flex items-center gap-1 px-4 py-3 text-sm font-medium transition-colors hover:text-orange-500",
                    activeCategory === category.slug && "text-orange-500"
                  )}
                >
                  {category.name}
                  <ChevronDown className="h-3 w-3" />
                </Link>

                {/* Mega Menu */}
                <AnimatePresence>
                  {activeCategory === category.slug && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 w-64 bg-white border rounded-xl shadow-xl p-4"
                    >
                      <div className="grid gap-1">
                        {category.subcategories.map((sub) => (
                          <Link
                            key={sub.slug}
                            href={`/products?category=${category.slug}&subcategory=${sub.slug}`}
                            className="block px-3 py-2 rounded-lg text-sm hover:bg-slate-50 hover:text-orange-500 transition-colors"
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            ))}
            <li>
              <Link
                href="/products?deals=true"
                className="flex items-center gap-1 px-4 py-3 text-sm font-medium text-orange-500 hover:text-orange-600"
              >
                Today&apos;s Deals
              </Link>
            </li>
            <li>
              <Link
                href="/products?new=true"
                className="flex items-center gap-1 px-4 py-3 text-sm font-medium text-green-600 hover:text-green-700"
              >
                New Arrivals
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  )
}
