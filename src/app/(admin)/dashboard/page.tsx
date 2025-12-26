"use client"

import * as React from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  DollarSign,
  ShoppingCart,
  Users,
  Package,
  TrendingUp,
  TrendingDown,
  ArrowRight,
  Eye,
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { formatPrice, formatNumber } from "@/lib/utils"

// Mock data
const stats = [
  {
    title: "Total Revenue",
    value: 2456789,
    change: 12.5,
    icon: DollarSign,
    format: "currency",
  },
  {
    title: "Orders",
    value: 1234,
    change: 8.2,
    icon: ShoppingCart,
    format: "number",
  },
  {
    title: "Customers",
    value: 45678,
    change: 15.3,
    icon: Users,
    format: "number",
  },
  {
    title: "Products",
    value: 567,
    change: -2.4,
    icon: Package,
    format: "number",
  },
]

const recentOrders = [
  {
    id: "SV4X8K2L9",
    customer: "Rahul Sharma",
    email: "rahul@example.com",
    amount: 15999,
    status: "DELIVERED",
    date: "2024-01-15",
  },
  {
    id: "SV3M7N5P2",
    customer: "Priya Patel",
    email: "priya@example.com",
    amount: 8499,
    status: "SHIPPED",
    date: "2024-01-15",
  },
  {
    id: "SV9Q1R6T8",
    customer: "Amit Kumar",
    email: "amit@example.com",
    amount: 24999,
    status: "PROCESSING",
    date: "2024-01-14",
  },
  {
    id: "SV2W4Y7Z3",
    customer: "Sneha Gupta",
    email: "sneha@example.com",
    amount: 5999,
    status: "PENDING",
    date: "2024-01-14",
  },
  {
    id: "SV6A9C1E4",
    customer: "Vikram Singh",
    email: "vikram@example.com",
    amount: 12499,
    status: "DELIVERED",
    date: "2024-01-13",
  },
]

const topProducts = [
  {
    id: "1",
    name: "iPhone 15 Pro Max",
    sales: 245,
    revenue: 39151755,
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=100&h=100&fit=crop",
  },
  {
    id: "2",
    name: "Samsung Galaxy S24 Ultra",
    sales: 189,
    revenue: 25514811,
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=100&h=100&fit=crop",
  },
  {
    id: "3",
    name: "Sony WH-1000XM5",
    sales: 312,
    revenue: 9356880,
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=100&h=100&fit=crop",
  },
  {
    id: "4",
    name: "MacBook Pro 14-inch",
    sales: 87,
    revenue: 17391300,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=100&h=100&fit=crop",
  },
]

const statusColors: Record<string, string> = {
  PENDING: "bg-yellow-100 text-yellow-800",
  PROCESSING: "bg-blue-100 text-blue-800",
  SHIPPED: "bg-purple-100 text-purple-800",
  DELIVERED: "bg-green-100 text-green-800",
  CANCELLED: "bg-red-100 text-red-800",
}

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back! Here&apos;s what&apos;s happening with your store.
          </p>
        </div>
        <Button>
          Download Report
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="p-2 rounded-lg bg-orange-100">
                    <stat.icon className="h-5 w-5 text-orange-600" />
                  </div>
                  <div
                    className={`flex items-center gap-1 text-sm font-medium ${
                      stat.change >= 0 ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {stat.change >= 0 ? (
                      <TrendingUp className="h-4 w-4" />
                    ) : (
                      <TrendingDown className="h-4 w-4" />
                    )}
                    {Math.abs(stat.change)}%
                  </div>
                </div>
                <div className="mt-4">
                  <p className="text-2xl font-bold">
                    {stat.format === "currency"
                      ? formatPrice(stat.value)
                      : formatNumber(stat.value)}
                  </p>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Orders */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Orders</CardTitle>
              <CardDescription>Latest orders from your store</CardDescription>
            </div>
            <Link href="/dashboard/orders">
              <Button variant="ghost" size="sm" className="gap-1">
                View All
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentOrders.map((order) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback>
                        {order.customer.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{order.customer}</p>
                      <p className="text-sm text-muted-foreground">
                        #{order.id}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{formatPrice(order.amount)}</p>
                    <Badge
                      className={`${statusColors[order.status]} border-0 text-xs`}
                    >
                      {order.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Products */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Top Products</CardTitle>
              <CardDescription>Best selling this month</CardDescription>
            </div>
            <Link href="/dashboard/products">
              <Button variant="ghost" size="sm" className="gap-1">
                View All
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topProducts.map((product, index) => (
                <div
                  key={product.id}
                  className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  <span className="text-sm font-medium text-muted-foreground w-6">
                    #{index + 1}
                  </span>
                  <div
                    className="w-12 h-12 rounded-lg bg-slate-100 bg-cover bg-center"
                    style={{ backgroundImage: `url(${product.image})` }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{product.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {product.sales} sales
                    </p>
                  </div>
                  <p className="font-medium text-sm">
                    {formatPrice(product.revenue)}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Link href="/dashboard/products/new">
          <Card className="hover:border-orange-500 transition-colors cursor-pointer">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="p-3 rounded-lg bg-orange-100">
                <Package className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <p className="font-medium">Add Product</p>
                <p className="text-sm text-muted-foreground">
                  Create new listing
                </p>
              </div>
            </CardContent>
          </Card>
        </Link>
        <Link href="/dashboard/orders">
          <Card className="hover:border-orange-500 transition-colors cursor-pointer">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="p-3 rounded-lg bg-blue-100">
                <ShoppingCart className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="font-medium">View Orders</p>
                <p className="text-sm text-muted-foreground">
                  Manage orders
                </p>
              </div>
            </CardContent>
          </Card>
        </Link>
        <Link href="/dashboard/coupons">
          <Card className="hover:border-orange-500 transition-colors cursor-pointer">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="p-3 rounded-lg bg-green-100">
                <Eye className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="font-medium">Create Coupon</p>
                <p className="text-sm text-muted-foreground">
                  Add discount codes
                </p>
              </div>
            </CardContent>
          </Card>
        </Link>
        <Link href="/dashboard/analytics">
          <Card className="hover:border-orange-500 transition-colors cursor-pointer">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="p-3 rounded-lg bg-purple-100">
                <TrendingUp className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <p className="font-medium">Analytics</p>
                <p className="text-sm text-muted-foreground">
                  View insights
                </p>
              </div>
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  )
}
