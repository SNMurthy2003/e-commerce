"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface Banner {
  id: string
  title: string
  subtitle?: string
  image: string
  mobileImage?: string
  link?: string
  ctaText?: string
  textColor?: "light" | "dark"
}

interface HeroBannerProps {
  banners: Banner[]
  autoPlayInterval?: number
  className?: string
}

export function HeroBanner({
  banners,
  autoPlayInterval = 5000,
  className,
}: HeroBannerProps) {
  const [currentIndex, setCurrentIndex] = React.useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = React.useState(true)

  const goToNext = React.useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % banners.length)
  }, [banners.length])

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + banners.length) % banners.length)
  }

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
    setIsAutoPlaying(false)
    setTimeout(() => setIsAutoPlaying(true), 10000)
  }

  React.useEffect(() => {
    if (!isAutoPlaying || banners.length <= 1) return
    const interval = setInterval(goToNext, autoPlayInterval)
    return () => clearInterval(interval)
  }, [isAutoPlaying, autoPlayInterval, goToNext, banners.length])

  const currentBanner = banners[currentIndex]
  const textColorClass =
    currentBanner.textColor === "dark" ? "text-slate-900" : "text-white"

  return (
    <div
      className={cn("relative overflow-hidden rounded-2xl", className)}
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      {/* Slides */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.5 }}
          className="relative aspect-[21/9] md:aspect-[21/7]"
        >
          <Image
            src={currentBanner.image}
            alt={currentBanner.title}
            fill
            priority
            className="object-cover hidden md:block"
          />
          <Image
            src={currentBanner.mobileImage || currentBanner.image}
            alt={currentBanner.title}
            fill
            priority
            className="object-cover md:hidden"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />

          {/* Content */}
          <div className="absolute inset-0 flex items-center">
            <div className="container mx-auto px-4 md:px-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className={cn("max-w-lg", textColorClass)}
              >
                <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-2 md:mb-4">
                  {currentBanner.title}
                </h2>
                {currentBanner.subtitle && (
                  <p className="text-sm md:text-lg opacity-90 mb-4 md:mb-6">
                    {currentBanner.subtitle}
                  </p>
                )}
                {currentBanner.link && (
                  <Link href={currentBanner.link}>
                    <Button
                      size="lg"
                      className="bg-orange-500 hover:bg-orange-600 text-white"
                    >
                      {currentBanner.ctaText || "Shop Now"}
                    </Button>
                  </Link>
                )}
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
      {banners.length > 1 && (
        <>
          <Button
            variant="ghost"
            size="icon"
            className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 backdrop-blur-sm text-white rounded-full h-10 w-10"
            onClick={goToPrev}
          >
            <ChevronLeft className="h-6 w-6" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 backdrop-blur-sm text-white rounded-full h-10 w-10"
            onClick={goToNext}
          >
            <ChevronRight className="h-6 w-6" />
          </Button>
        </>
      )}

      {/* Dots */}
      {banners.length > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
          {banners.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={cn(
                "w-2 h-2 rounded-full transition-all",
                index === currentIndex
                  ? "bg-white w-6"
                  : "bg-white/50 hover:bg-white/75"
              )}
            />
          ))}
        </div>
      )}
    </div>
  )
}
