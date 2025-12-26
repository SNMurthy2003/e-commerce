"use client"

import * as React from "react"
import Link from "next/link"
import {
  Search,
  Filter,
  MoreHorizontal,
  Eye,
  Truck,
  XCircle,
  Download,
  Calendar,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { formatPrice, formatDate } from "@/lib/utils"

const orders = [
  {
    id: "SV4X8K2L9",
    customer: { name: "Rahul Sharma", email: "rahul@example.com" },
    items: 3,
    amount: 15999,
    paymentMethod: "UPI",
    paymentStatus: "PAID",
    status: "DELIVERED",
    date: "2024-01-15T10:30:00",
  },
  {
    id: "SV3M7N5P2",
    customer: { name: "Priya Patel", email: "priya@example.com" },
    items: 2,
    amount: 8499,
    paymentMethod: "CARD",
    paymentStatus: "PAID",
    status: "SHIPPED",
    date: "2024-01-15T09:15:00",
  },
  {
    id: "SV9Q1R6T8",
    customer: { name: "Amit Kumar", email: "amit@example.com" },
    items: 1,
    amount: 24999,
    paymentMethod: "NETBANKING",
    paymentStatus: "PAID",
    status: "PROCESSING",
    date: "2024-01-14T16:45:00",
  },
  {
    id: "SV2W4Y7Z3",
    customer: { name: "Sneha Gupta", email: "sneha@example.com" },
    items: 4,
    amount: 5999,
    paymentMethod: "COD",
    paymentStatus: "PENDING",
    status: "PENDING",
    date: "2024-01-14T14:20:00",
  },
  {
    id: "SV6A9C1E4",
    customer: { name: "Vikram Singh", email: "vikram@example.com" },
    items: 2,
    amount: 12499,
    paymentMethod: "UPI",
    paymentStatus: "PAID",
    status: "DELIVERED",
    date: "2024-01-13T11:00:00",
  },
  {
    id: "SV8B2D5F7",
    customer: { name: "Anita Desai", email: "anita@example.com" },
    items: 1,
    amount: 45999,
    paymentMethod: "EMI",
    paymentStatus: "PAID",
    status: "OUT_FOR_DELIVERY",
    date: "2024-01-13T09:30:00",
  },
]

const statusColors: Record<string, string> = {
  PENDING: "bg-yellow-100 text-yellow-800 border-yellow-200",
  CONFIRMED: "bg-blue-100 text-blue-800 border-blue-200",
  PROCESSING: "bg-indigo-100 text-indigo-800 border-indigo-200",
  SHIPPED: "bg-purple-100 text-purple-800 border-purple-200",
  OUT_FOR_DELIVERY: "bg-cyan-100 text-cyan-800 border-cyan-200",
  DELIVERED: "bg-green-100 text-green-800 border-green-200",
  CANCELLED: "bg-red-100 text-red-800 border-red-200",
  RETURNED: "bg-orange-100 text-orange-800 border-orange-200",
}

const paymentStatusColors: Record<string, string> = {
  PENDING: "bg-yellow-100 text-yellow-800",
  PAID: "bg-green-100 text-green-800",
  FAILED: "bg-red-100 text-red-800",
  REFUNDED: "bg-blue-100 text-blue-800",
}

export default function OrdersPage() {
  const [searchQuery, setSearchQuery] = React.useState("")
  const [statusFilter, setStatusFilter] = React.useState("all")
  const [activeTab, setActiveTab] = React.useState("all")

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || order.status === statusFilter
    const matchesTab =
      activeTab === "all" ||
      (activeTab === "pending" && ["PENDING", "CONFIRMED", "PROCESSING"].includes(order.status)) ||
      (activeTab === "shipping" && ["SHIPPED", "OUT_FOR_DELIVERY"].includes(order.status)) ||
      (activeTab === "completed" && order.status === "DELIVERED") ||
      (activeTab === "cancelled" && ["CANCELLED", "RETURNED"].includes(order.status))
    return matchesSearch && matchesStatus && matchesTab
  })

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Orders</h1>
          <p className="text-muted-foreground">
            Manage and track customer orders
          </p>
        </div>
        <Button variant="outline" className="gap-2">
          <Download className="h-4 w-4" />
          Export Orders
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4">
          <p className="text-sm text-muted-foreground">Total Orders</p>
          <p className="text-2xl font-bold">1,234</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-muted-foreground">Pending</p>
          <p className="text-2xl font-bold text-yellow-600">23</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-muted-foreground">In Transit</p>
          <p className="text-2xl font-bold text-blue-600">45</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-muted-foreground">Delivered</p>
          <p className="text-2xl font-bold text-green-600">1,156</p>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="all">All Orders</TabsTrigger>
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="shipping">Shipping</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
          <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-6">
          {/* Filters */}
          <Card className="mb-6">
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search orders or customers..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="PENDING">Pending</SelectItem>
                    <SelectItem value="PROCESSING">Processing</SelectItem>
                    <SelectItem value="SHIPPED">Shipped</SelectItem>
                    <SelectItem value="DELIVERED">Delivered</SelectItem>
                    <SelectItem value="CANCELLED">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" className="gap-2">
                  <Calendar className="h-4 w-4" />
                  Date Range
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Orders Table */}
          <Card>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b bg-slate-50">
                  <tr>
                    <th className="p-4 text-left font-medium text-sm">Order ID</th>
                    <th className="p-4 text-left font-medium text-sm">Customer</th>
                    <th className="p-4 text-left font-medium text-sm">Items</th>
                    <th className="p-4 text-left font-medium text-sm">Amount</th>
                    <th className="p-4 text-left font-medium text-sm">Payment</th>
                    <th className="p-4 text-left font-medium text-sm">Status</th>
                    <th className="p-4 text-left font-medium text-sm">Date</th>
                    <th className="p-4 text-right font-medium text-sm">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {filteredOrders.map((order) => (
                    <tr
                      key={order.id}
                      className="hover:bg-slate-50 transition-colors"
                    >
                      <td className="p-4">
                        <Link
                          href={`/dashboard/orders/${order.id}`}
                          className="font-medium text-orange-600 hover:underline"
                        >
                          #{order.id}
                        </Link>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback>
                              {order.customer.name.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium">{order.customer.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {order.customer.email}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">{order.items}</td>
                      <td className="p-4 font-medium">{formatPrice(order.amount)}</td>
                      <td className="p-4">
                        <div>
                          <p className="text-sm">{order.paymentMethod}</p>
                          <Badge
                            className={`${paymentStatusColors[order.paymentStatus]} border-0 text-xs mt-1`}
                          >
                            {order.paymentStatus}
                          </Badge>
                        </div>
                      </td>
                      <td className="p-4">
                        <Badge className={`${statusColors[order.status]} border`}>
                          {order.status.replace(/_/g, " ")}
                        </Badge>
                      </td>
                      <td className="p-4 text-sm text-muted-foreground">
                        {formatDate(order.date)}
                      </td>
                      <td className="p-4 text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Eye className="mr-2 h-4 w-4" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Truck className="mr-2 h-4 w-4" />
                              Update Status
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-destructive">
                              <XCircle className="mr-2 h-4 w-4" />
                              Cancel Order
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between p-4 border-t">
              <p className="text-sm text-muted-foreground">
                Showing {filteredOrders.length} of {orders.length} orders
              </p>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" disabled>
                  Previous
                </Button>
                <Button variant="outline" size="sm" disabled>
                  Next
                </Button>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
