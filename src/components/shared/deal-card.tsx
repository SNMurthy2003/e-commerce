"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Clock } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { formatPrice, calculateDiscount } from "@/lib/utils"
import { cn } from "@/lib/utils"

interface Deal {
  id: string
  title: string
  description?: string
  image: string
  originalPrice: number
  salePrice: number
  endTime: Date
  link: string
  soldCount?: number
  totalStock?: number
}

interface DealCardProps {
  deal: Deal
  className?: string
}

export function DealCard({ deal, className }: DealCardProps) {
  const [timeLeft, setTimeLeft] = React.useState({
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  React.useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = new Date(deal.endTime).getTime() - new Date().getTime()
      if (difference > 0) {
        setTimeLeft({
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        })
      }
    }

    calculateTimeLeft()
    const timer = setInterval(calculateTimeLeft, 1000)
    return () => clearInterval(timer)
  }, [deal.endTime])

  const discount = calculateDiscount(deal.originalPrice, deal.salePrice)
  const soldPercent = deal.soldCount && deal.totalStock
    ? Math.round((deal.soldCount / deal.totalStock) * 100)
    : 0

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className={cn("group", className)}
    >
      <Card className="overflow-hidden h-full">
        <Link href={deal.link}>
          {/* Image */}
          <div className="relative aspect-square bg-slate-100">
            <Image
              src={deal.image}
              alt={deal.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <Badge
              variant="discount"
              className="absolute top-3 left-3 text-sm font-bold"
            >
              {discount}% OFF
            </Badge>
          </div>

          {/* Content */}
          <div className="p-4">
            <h3 className="font-medium line-clamp-2 mb-2 group-hover:text-orange-500 transition-colors">
              {deal.title}
            </h3>

            {/* Price */}
            <div className="flex items-baseline gap-2 mb-3">
              <span className="text-xl font-bold text-orange-500">
                {formatPrice(deal.salePrice)}
              </span>
              <span className="text-sm text-muted-foreground line-through">
                {formatPrice(deal.originalPrice)}
              </span>
            </div>

            {/* Timer */}
            <div className="flex items-center gap-2 mb-3">
              <Clock className="h-4 w-4 text-orange-500" />
              <div className="flex items-center gap-1 text-sm font-medium">
                <span className="bg-slate-900 text-white px-2 py-1 rounded">
                  {String(timeLeft.hours).padStart(2, "0")}
                </span>
                <span>:</span>
                <span className="bg-slate-900 text-white px-2 py-1 rounded">
                  {String(timeLeft.minutes).padStart(2, "0")}
                </span>
                <span>:</span>
                <span className="bg-slate-900 text-white px-2 py-1 rounded">
                  {String(timeLeft.seconds).padStart(2, "0")}
                </span>
              </div>
            </div>

            {/* Stock Progress */}
            {deal.totalStock && (
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">
                    {deal.soldCount} sold
                  </span>
                  <span className="text-orange-500 font-medium">
                    {soldPercent}% claimed
                  </span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-orange-500 to-pink-500"
                    initial={{ width: 0 }}
                    animate={{ width: `${soldPercent}%` }}
                    transition={{ duration: 1, delay: 0.2 }}
                  />
                </div>
              </div>
            )}
          </div>
        </Link>
      </Card>
    </motion.div>
  )
}

interface DealsGridProps {
  title: string
  subtitle?: string
  deals: Deal[]
  className?: string
}

export function DealsGrid({ title, subtitle, deals, className }: DealsGridProps) {
  return (
    <section className={cn("py-8", className)}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <span className="text-3xl">🔥</span>
            {title}
          </h2>
          {subtitle && (
            <p className="text-muted-foreground mt-1">{subtitle}</p>
          )}
        </div>
        <Button variant="link" asChild className="text-orange-500">
          <Link href="/deals">View All Deals</Link>
        </Button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {deals.map((deal, index) => (
          <motion.div
            key={deal.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
          >
            <DealCard deal={deal} />
          </motion.div>
        ))}
      </div>
    </section>
  )
}
