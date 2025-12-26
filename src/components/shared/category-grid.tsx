"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface Category {
  id: string
  name: string
  slug: string
  image: string
  productCount?: number
}

interface CategoryGridProps {
  categories: Category[]
  title?: string
  className?: string
}

export function CategoryGrid({
  categories,
  title = "Shop by Category",
  className,
}: CategoryGridProps) {
  return (
    <section className={cn("py-8", className)}>
      {title && (
        <h2 className="text-2xl font-bold mb-6">{title}</h2>
      )}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {categories.map((category, index) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
          >
            <Link
              href={`/products?category=${category.slug}`}
              className="group block text-center"
            >
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-slate-100 to-slate-50 mb-3 transition-transform duration-300 group-hover:scale-105 group-hover:shadow-lg">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover p-4 transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <h3 className="font-medium text-sm group-hover:text-orange-500 transition-colors">
                {category.name}
              </h3>
              {category.productCount !== undefined && (
                <p className="text-xs text-muted-foreground">
                  {category.productCount} Products
                </p>
              )}
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
