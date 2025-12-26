import Link from "next/link"

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen flex">
      {/* Left side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-orange-500 via-pink-500 to-purple-600 p-12 flex-col justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center">
            <span className="text-white font-bold text-xl">S</span>
          </div>
          <span className="text-xl font-bold text-white">ShopVerse</span>
        </Link>

        <div className="space-y-6">
          <h1 className="text-4xl font-bold text-white leading-tight">
            Discover Amazing Products at Unbeatable Prices
          </h1>
          <p className="text-white/80 text-lg">
            Join millions of happy customers shopping on ShopVerse.
            Get exclusive deals, fast delivery, and secure payments.
          </p>
          <div className="flex items-center gap-8 text-white/90">
            <div>
              <p className="text-3xl font-bold">10M+</p>
              <p className="text-sm">Happy Customers</p>
            </div>
            <div>
              <p className="text-3xl font-bold">50K+</p>
              <p className="text-sm">Products</p>
            </div>
            <div>
              <p className="text-3xl font-bold">99%</p>
              <p className="text-sm">Satisfaction</p>
            </div>
          </div>
        </div>

        <p className="text-white/60 text-sm">
          © {new Date().getFullYear()} ShopVerse. All rights reserved.
        </p>
      </div>

      {/* Right side - Auth Form */}
      <div className="flex-1 flex items-center justify-center p-6 bg-slate-50">
        <div className="w-full max-w-md">{children}</div>
      </div>
    </div>
  )
}
