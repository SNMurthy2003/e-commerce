import Link from "next/link"
import Image from "next/image"
import {
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Mail,
  Phone,
  MapPin,
  CreditCard,
  Truck,
  Shield,
  RotateCcw,
  Headphones,
  Award,
  ChevronRight,
  Smartphone,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"

const footerLinks = {
  getToKnowUs: [
    { name: "About ShopVerse", href: "/about" },
    { name: "Careers", href: "/careers" },
    { name: "Press Releases", href: "/press" },
    { name: "ShopVerse Science", href: "/science" },
    { name: "Corporate Information", href: "/corporate" },
  ],
  connectWithUs: [
    { name: "Facebook", href: "https://facebook.com", icon: Facebook },
    { name: "Twitter", href: "https://twitter.com", icon: Twitter },
    { name: "Instagram", href: "https://instagram.com", icon: Instagram },
    { name: "YouTube", href: "https://youtube.com", icon: Youtube },
  ],
  makeMoneyWithUs: [
    { name: "Sell on ShopVerse", href: "/sell" },
    { name: "Sell under ShopVerse Accelerator", href: "/accelerator" },
    { name: "Protect and Build Your Brand", href: "/brand" },
    { name: "ShopVerse Global Selling", href: "/global-selling" },
    { name: "Become an Affiliate", href: "/affiliate" },
    { name: "Fulfilment by ShopVerse", href: "/fulfilment" },
    { name: "Advertise Your Products", href: "/advertise" },
  ],
  letUsHelpYou: [
    { name: "Your Account", href: "/account" },
    { name: "Returns Centre", href: "/returns" },
    { name: "100% Purchase Protection", href: "/protection" },
    { name: "ShopVerse App Download", href: "/app" },
    { name: "Help", href: "/help" },
  ],
  shopByCategory: [
    { name: "Mobiles", href: "/products?category=electronics" },
    { name: "Computers", href: "/products?category=electronics" },
    { name: "Televisions", href: "/products?category=electronics" },
    { name: "Fashion", href: "/products?category=fashion" },
    { name: "Home & Kitchen", href: "/products?category=home-living" },
    { name: "Beauty", href: "/products?category=beauty" },
    { name: "Sports & Fitness", href: "/products?category=sports" },
    { name: "Toys & Games", href: "/products?category=toys" },
  ],
  consumerPolicy: [
    { name: "Cancellation & Returns", href: "/cancellation" },
    { name: "Terms of Use", href: "/terms" },
    { name: "Security", href: "/security" },
    { name: "Privacy", href: "/privacy" },
    { name: "Sitemap", href: "/sitemap" },
    { name: "Grievance Redressal", href: "/grievance" },
    { name: "EPR Compliance", href: "/epr" },
  ],
}

const paymentMethods = [
  { name: "Visa", image: "/payments/visa.svg" },
  { name: "Mastercard", image: "/payments/mastercard.svg" },
  { name: "PayPal", image: "/payments/paypal.svg" },
  { name: "UPI", image: "/payments/upi.svg" },
  { name: "Net Banking", image: "/payments/netbanking.svg" },
  { name: "EMI", image: "/payments/emi.svg" },
  { name: "COD", image: "/payments/cod.svg" },
]

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-auto">
      {/* Features Banner */}
      <div className="bg-slate-800">
        <div className="container mx-auto px-4 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex items-center gap-4">
              <div className="p-4 rounded-2xl bg-gradient-to-br from-orange-500/20 to-orange-500/5 border border-orange-500/20">
                <Truck className="h-8 w-8 text-orange-500" />
              </div>
              <div>
                <p className="font-semibold text-white text-lg">Free Shipping</p>
                <p className="text-sm text-slate-400">On orders over Rs.499</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-4 rounded-2xl bg-gradient-to-br from-orange-500/20 to-orange-500/5 border border-orange-500/20">
                <RotateCcw className="h-8 w-8 text-orange-500" />
              </div>
              <div>
                <p className="font-semibold text-white text-lg">Easy Returns</p>
                <p className="text-sm text-slate-400">30 days return policy</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-4 rounded-2xl bg-gradient-to-br from-orange-500/20 to-orange-500/5 border border-orange-500/20">
                <Shield className="h-8 w-8 text-orange-500" />
              </div>
              <div>
                <p className="font-semibold text-white text-lg">Secure Payment</p>
                <p className="text-sm text-slate-400">100% secure checkout</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-4 rounded-2xl bg-gradient-to-br from-orange-500/20 to-orange-500/5 border border-orange-500/20">
                <Headphones className="h-8 w-8 text-orange-500" />
              </div>
              <div>
                <p className="font-semibold text-white text-lg">24/7 Support</p>
                <p className="text-sm text-slate-400">Dedicated support team</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="bg-gradient-to-r from-orange-600 to-pink-600">
        <div className="container mx-auto px-4 py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold text-white mb-2">
                Subscribe to our Newsletter
              </h3>
              <p className="text-orange-100">
                Get the latest deals, exclusive offers & updates delivered to your inbox
              </p>
            </div>
            <div className="flex w-full md:w-auto gap-3">
              <Input
                type="email"
                placeholder="Enter your email address"
                className="bg-white/10 border-white/20 text-white placeholder:text-white/60 min-w-[300px] h-12"
              />
              <Button className="bg-white text-orange-600 hover:bg-orange-100 h-12 px-8 font-semibold">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10">
          {/* Get to Know Us */}
          <div>
            <h4 className="font-bold text-white text-base mb-5 uppercase tracking-wide">
              Get to Know Us
            </h4>
            <ul className="space-y-3">
              {footerLinks.getToKnowUs.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-orange-500 transition-colors flex items-center gap-1 group"
                  >
                    <ChevronRight className="h-3 w-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Make Money with Us */}
          <div>
            <h4 className="font-bold text-white text-base mb-5 uppercase tracking-wide">
              Make Money with Us
            </h4>
            <ul className="space-y-3">
              {footerLinks.makeMoneyWithUs.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-orange-500 transition-colors flex items-center gap-1 group"
                  >
                    <ChevronRight className="h-3 w-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Let Us Help You */}
          <div>
            <h4 className="font-bold text-white text-base mb-5 uppercase tracking-wide">
              Let Us Help You
            </h4>
            <ul className="space-y-3">
              {footerLinks.letUsHelpYou.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-orange-500 transition-colors flex items-center gap-1 group"
                  >
                    <ChevronRight className="h-3 w-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Consumer Policy */}
          <div>
            <h4 className="font-bold text-white text-base mb-5 uppercase tracking-wide">
              Consumer Policy
            </h4>
            <ul className="space-y-3">
              {footerLinks.consumerPolicy.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-orange-500 transition-colors flex items-center gap-1 group"
                  >
                    <ChevronRight className="h-3 w-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Shop by Category */}
          <div>
            <h4 className="font-bold text-white text-base mb-5 uppercase tracking-wide">
              Shop by Category
            </h4>
            <ul className="space-y-3">
              {footerLinks.shopByCategory.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-orange-500 transition-colors flex items-center gap-1 group"
                  >
                    <ChevronRight className="h-3 w-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="font-bold text-white text-base mb-5 uppercase tracking-wide">
              Contact Us
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-orange-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-white font-medium">Customer Support</p>
                  <p className="text-sm">+91 1800-123-4567</p>
                  <p className="text-xs text-slate-400">24/7 Available</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-orange-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-white font-medium">Email Us</p>
                  <p className="text-sm">support@shopverse.com</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-orange-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-white font-medium">Head Office</p>
                  <p className="text-sm">Mumbai, Maharashtra</p>
                  <p className="text-sm">India - 400001</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-6">
              <p className="text-sm text-white font-medium mb-3">Connect with Us</p>
              <div className="flex items-center gap-2">
                {footerLinks.connectWithUs.map((social) => (
                  <Link
                    key={social.name}
                    href={social.href}
                    className="p-2.5 rounded-full bg-slate-800 hover:bg-orange-500 transition-colors group"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <social.icon className="h-5 w-5 text-slate-400 group-hover:text-white transition-colors" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Separator className="bg-slate-800" />

      {/* App Download & Payment Section */}
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand Info */}
          <div>
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center shadow-lg shadow-orange-500/20">
                <span className="text-white font-bold text-2xl">S</span>
              </div>
              <span className="text-2xl font-bold text-white">ShopVerse</span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Your one-stop destination for all your shopping needs.
              Quality products, great prices, and exceptional service
              since 2024. Shop with confidence!
            </p>
          </div>

          {/* Download App */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className="font-bold text-white text-base mb-4 flex items-center gap-2">
              <Smartphone className="h-5 w-5 text-orange-500" />
              Download Our App
            </h4>
            <div className="flex gap-3">
              <Link href="/app" className="block">
                <div className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 transition-colors px-4 py-2.5 rounded-lg border border-slate-700">
                  <div className="text-left">
                    <p className="text-[10px] text-slate-400 uppercase">Get it on</p>
                    <p className="text-sm font-semibold text-white">Google Play</p>
                  </div>
                </div>
              </Link>
              <Link href="/app" className="block">
                <div className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 transition-colors px-4 py-2.5 rounded-lg border border-slate-700">
                  <div className="text-left">
                    <p className="text-[10px] text-slate-400 uppercase">Download on</p>
                    <p className="text-sm font-semibold text-white">App Store</p>
                  </div>
                </div>
              </Link>
            </div>
          </div>

          {/* Payment Methods */}
          <div>
            <h4 className="font-bold text-white text-base mb-4 flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-orange-500" />
              We Accept
            </h4>
            <div className="flex flex-wrap gap-2">
              {paymentMethods.map((method) => (
                <div
                  key={method.name}
                  className="px-3 py-2 bg-slate-800 rounded-lg border border-slate-700 text-sm text-slate-300 font-medium hover:border-orange-500/50 transition-colors"
                >
                  {method.name}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Separator className="bg-slate-800" />

      {/* Trust Badges */}
      <div className="bg-slate-800/50">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-wrap items-center justify-center gap-8">
            <div className="flex items-center gap-2 text-sm">
              <Award className="h-5 w-5 text-orange-500" />
              <span className="text-slate-400">100% Original Products</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Shield className="h-5 w-5 text-orange-500" />
              <span className="text-slate-400">Secure Payments</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Truck className="h-5 w-5 text-orange-500" />
              <span className="text-slate-400">Free Delivery on Rs.499+</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <RotateCcw className="h-5 w-5 text-orange-500" />
              <span className="text-slate-400">Easy 30 Days Returns</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-slate-950">
        <div className="container mx-auto px-4 py-5">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <p className="text-sm text-slate-500">
              © {new Date().getFullYear()} ShopVerse. All rights reserved. | Made with love in India
            </p>

            {/* Legal Links */}
            <div className="flex items-center gap-6">
              <Link href="/privacy" className="text-sm text-slate-500 hover:text-orange-500 transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-sm text-slate-500 hover:text-orange-500 transition-colors">
                Terms of Service
              </Link>
              <Link href="/cookies" className="text-sm text-slate-500 hover:text-orange-500 transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
