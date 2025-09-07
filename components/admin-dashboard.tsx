"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"
import {
  ShoppingBag,
  DollarSign,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  LogOut,
  Settings,
  MenuIcon,
} from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import OrdersManagement from "@/components/orders-management"
import MenuManagement from "@/components/menu-management"

interface Order {
  id: string
  order_number: string
  status: string
  total_amount: number
  service_type: string
  customer_name: string
  created_at: string
}

interface AdminDashboardProps {
  orders: Order[]
  todayOrders: Order[]
  menuItemsCount: number
  categoriesCount: number
}

export default function AdminDashboard({ orders, todayOrders, menuItemsCount, categoriesCount }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState("dashboard")
  const router = useRouter()

  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push("/")
  }

  // Calculate statistics
  const totalRevenue = orders.reduce((sum, order) => sum + order.total_amount, 0)
  const todayRevenue = todayOrders.reduce((sum, order) => sum + order.total_amount, 0)
  const pendingOrders = orders.filter((order) => order.status === "pending").length
  const completedOrders = orders.filter((order) => order.status === "delivered").length

  // Prepare chart data
  const statusData = [
    { name: "في الانتظار", value: orders.filter((o) => o.status === "pending").length, color: "#f59e0b" },
    { name: "قيد التحضير", value: orders.filter((o) => o.status === "preparing").length, color: "#3b82f6" },
    { name: "جاهز", value: orders.filter((o) => o.status === "ready").length, color: "#10b981" },
    { name: "تم التوصيل", value: orders.filter((o) => o.status === "delivered").length, color: "#6b7280" },
    { name: "ملغي", value: orders.filter((o) => o.status === "cancelled").length, color: "#ef4444" },
  ]

  const recentOrders = orders.slice(0, 5)

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      pending: { label: "في الانتظار", variant: "secondary" as const, icon: Clock },
      confirmed: { label: "مؤكد", variant: "default" as const, icon: CheckCircle },
      preparing: { label: "قيد التحضير", variant: "default" as const, icon: AlertCircle },
      ready: { label: "جاهز", variant: "default" as const, icon: CheckCircle },
      delivered: { label: "تم التوصيل", variant: "default" as const, icon: CheckCircle },
      cancelled: { label: "ملغي", variant: "destructive" as const, icon: XCircle },
    }

    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.pending
    const Icon = config.icon

    return (
      <Badge variant={config.variant} className="flex items-center gap-1">
        <Icon className="w-3 h-3" />
        {config.label}
      </Badge>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">م</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">لوحة تحكم مشاوينا</h1>
                <p className="text-sm text-gray-600">إدارة المطعم والطلبات</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm">
                <Settings className="w-4 h-4 mr-2" />
                الإعدادات
              </Button>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                تسجيل الخروج
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="p-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="dashboard">لوحة التحكم</TabsTrigger>
            <TabsTrigger value="orders">إدارة الطلبات</TabsTrigger>
            <TabsTrigger value="menu">إدارة المنيو</TabsTrigger>
            <TabsTrigger value="reports">التقارير</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            {/* Statistics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">إجمالي الطلبات</p>
                      <p className="text-2xl font-bold text-gray-900">{orders.length}</p>
                    </div>
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <ShoppingBag className="w-6 h-6 text-blue-600" />
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">طلبات اليوم: {todayOrders.length}</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">إجمالي المبيعات</p>
                      <p className="text-2xl font-bold text-gray-900">{totalRevenue.toFixed(2)} ريال</p>
                    </div>
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                      <DollarSign className="w-6 h-6 text-green-600" />
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">اليوم: {todayRevenue.toFixed(2)} ريال</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">أطباق المنيو</p>
                      <p className="text-2xl font-bold text-gray-900">{menuItemsCount}</p>
                    </div>
                    <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                      <MenuIcon className="w-6 h-6 text-orange-600" />
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">فئات: {categoriesCount}</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">طلبات معلقة</p>
                      <p className="text-2xl font-bold text-gray-900">{pendingOrders}</p>
                    </div>
                    <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                      <Clock className="w-6 h-6 text-yellow-600" />
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">مكتملة: {completedOrders}</p>
                </CardContent>
              </Card>
            </div>

            {/* Charts and Recent Orders */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Orders */}
              <Card>
                <CardHeader>
                  <CardTitle>أحدث الطلبات</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentOrders.map((order) => (
                      <div key={order.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium">{order.order_number}</span>
                            {getStatusBadge(order.status)}
                          </div>
                          <p className="text-sm text-gray-600">{order.customer_name}</p>
                          <p className="text-xs text-gray-500">{new Date(order.created_at).toLocaleString("ar-SA")}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-orange-600">{order.total_amount.toFixed(2)} ريال</p>
                          <p className="text-xs text-gray-500">
                            {order.service_type === "delivery"
                              ? "توصيل"
                              : order.service_type === "pickup_branch"
                                ? "استلام فرع"
                                : "استلام سيارة"}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Order Status Chart */}
              <Card>
                <CardHeader>
                  <CardTitle>توزيع حالات الطلبات</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={statusData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={100}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {statusData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="grid grid-cols-2 gap-2 mt-4">
                    {statusData.map((item) => (
                      <div key={item.name} className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                        <span className="text-xs text-gray-600">
                          {item.name}: {item.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="orders">
            <OrdersManagement />
          </TabsContent>

          <TabsContent value="menu">
            <MenuManagement />
          </TabsContent>

          <TabsContent value="reports">
            <Card>
              <CardHeader>
                <CardTitle>التقارير والإحصائيات</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">قريباً... تقارير مفصلة عن المبيعات والأداء</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
