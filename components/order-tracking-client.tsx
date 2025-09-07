"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import Link from "next/link"
import {
  ArrowLeft,
  Search,
  Clock,
  CheckCircle,
  Package,
  Truck,
  MapPin,
  Phone,
  RefreshCw,
  AlertCircle,
} from "lucide-react"
import { createClient } from "@/lib/supabase/client"

interface Order {
  id: string
  order_number: string
  status: string
  total_amount: number
  service_type: string
  customer_name: string
  customer_phone: string
  delivery_address?: string
  payment_method: string
  payment_status: string
  created_at: string
  estimated_delivery_time?: string
  order_items?: OrderItem[]
}

interface OrderItem {
  id: string
  quantity: number
  unit_price: number
  total_price: number
  menu_items: {
    name_ar: string
    name: string
    image_url?: string
  }
}

export default function OrderTrackingClient() {
  const [searchQuery, setSearchQuery] = useState("")
  const [order, setOrder] = useState<Order | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [autoRefresh, setAutoRefresh] = useState(false)

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (autoRefresh && order) {
      interval = setInterval(() => {
        searchOrder(order.order_number, true)
      }, 30000) // Refresh every 30 seconds
    }
    return () => {
      if (interval) clearInterval(interval)
    }
  }, [autoRefresh, order])

  const searchOrder = async (query?: string, silent = false) => {
    const searchTerm = query || searchQuery
    if (!searchTerm.trim()) {
      setError("يرجى إدخال رقم الطلب أو رقم الهاتف")
      return
    }

    if (!silent) setLoading(true)
    setError(null)

    try {
      const supabase = createClient()

      // Search by order number or phone number
      let orderQuery = supabase.from("orders").select(`
          *,
          order_items (
            *,
            menu_items (
              name,
              name_ar,
              image_url
            )
          )
        `)

      // Check if search term looks like a phone number or order number
      if (searchTerm.startsWith("05") || searchTerm.startsWith("+966")) {
        orderQuery = orderQuery.eq("customer_phone", searchTerm)
      } else {
        orderQuery = orderQuery.eq("order_number", searchTerm.toUpperCase())
      }

      const { data, error: searchError } = await orderQuery.order("created_at", { ascending: false }).limit(1).single()

      if (searchError || !data) {
        setError("لم يتم العثور على الطلب. تأكد من رقم الطلب أو رقم الهاتف")
        setOrder(null)
        setAutoRefresh(false)
      } else {
        setOrder(data)
        setAutoRefresh(true)
        if (!silent) {
          setSearchQuery("")
        }
      }
    } catch (err) {
      console.error("Error searching order:", err)
      setError("حدث خطأ في البحث عن الطلب")
      setOrder(null)
      setAutoRefresh(false)
    } finally {
      if (!silent) setLoading(false)
    }
  }

  const getOrderSteps = (status: string, serviceType: string) => {
    const baseSteps = [
      {
        id: "pending",
        title: "تم استلام الطلب",
        description: "تم تأكيد طلبك وهو في انتظار المراجعة",
        icon: CheckCircle,
        completed: true,
      },
      {
        id: "confirmed",
        title: "تم تأكيد الطلب",
        description: "تم مراجعة طلبك وتأكيده",
        icon: CheckCircle,
        completed: ["confirmed", "preparing", "ready", "delivered"].includes(status),
      },
      {
        id: "preparing",
        title: "قيد التحضير",
        description: "يتم تحضير طلبك الآن في المطبخ",
        icon: Package,
        completed: ["preparing", "ready", "delivered"].includes(status),
      },
    ]

    if (serviceType === "delivery") {
      baseSteps.push(
        {
          id: "ready",
          title: "جاهز للتوصيل",
          description: "طلبك جاهز وسيتم توصيله قريباً",
          icon: Truck,
          completed: ["ready", "delivered"].includes(status),
        },
        {
          id: "delivered",
          title: "تم التوصيل",
          description: "تم توصيل طلبك بنجاح",
          icon: MapPin,
          completed: status === "delivered",
        },
      )
    } else {
      baseSteps.push({
        id: "ready",
        title: "جاهز للاستلام",
        description: serviceType === "pickup_car" ? "طلبك جاهز للاستلام من السيارة" : "طلبك جاهز للاستلام من الفرع",
        icon: MapPin,
        completed: ["ready", "delivered"].includes(status),
      })
    }

    return baseSteps
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "confirmed":
        return "bg-blue-100 text-blue-800"
      case "preparing":
        return "bg-orange-100 text-orange-800"
      case "ready":
        return "bg-green-100 text-green-800"
      case "delivered":
        return "bg-gray-100 text-gray-800"
      case "cancelled":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "pending":
        return "في الانتظار"
      case "confirmed":
        return "مؤكد"
      case "preparing":
        return "قيد التحضير"
      case "ready":
        return "جاهز"
      case "delivered":
        return "تم التوصيل"
      case "cancelled":
        return "ملغي"
      default:
        return status
    }
  }

  const getServiceTypeText = (serviceType: string) => {
    switch (serviceType) {
      case "delivery":
        return "توصيل للمنزل"
      case "pickup_branch":
        return "استلام من الفرع"
      case "pickup_car":
        return "استلام من السيارة"
      default:
        return serviceType
    }
  }

  const getEstimatedTime = (serviceType: string, status: string) => {
    if (status === "delivered") return "تم التوصيل"
    if (status === "cancelled") return "ملغي"

    switch (serviceType) {
      case "delivery":
        if (status === "ready") return "10-15 دقيقة"
        if (status === "preparing") return "20-30 دقيقة"
        return "30-45 دقيقة"
      case "pickup_branch":
        if (status === "ready") return "جاهز للاستلام"
        return "15-25 دقيقة"
      case "pickup_car":
        if (status === "ready") return "جاهز للاستلام"
        return "10-15 دقيقة"
      default:
        return "25-35 دقيقة"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-red-50">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-sm border-b border-orange-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                العودة للرئيسية
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">تتبع الطلب</h1>
              <p className="text-sm text-gray-600">تابع حالة طلبك لحظة بلحظة</p>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Search Form */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Search className="w-5 h-5" />
                البحث عن الطلب
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="search">رقم الطلب أو رقم الهاتف</Label>
                  <Input
                    id="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="مثال: MSH20241201001 أو 0512345678"
                    onKeyPress={(e) => e.key === "Enter" && searchOrder()}
                  />
                </div>
                <Button onClick={() => searchOrder()} disabled={loading} className="bg-orange-500 hover:bg-orange-600">
                  {loading ? (
                    <>
                      <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                      جاري البحث...
                    </>
                  ) : (
                    <>
                      <Search className="w-4 h-4 mr-2" />
                      البحث عن الطلب
                    </>
                  )}
                </Button>
              </div>

              {error && (
                <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-red-700">
                  <AlertCircle className="w-4 h-4" />
                  <span>{error}</span>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Order Details */}
          {order && (
            <div className="space-y-6">
              {/* Order Info */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>طلب رقم {order.order_number}</CardTitle>
                    <div className="flex items-center gap-2">
                      <Badge className={getStatusColor(order.status)}>{getStatusText(order.status)}</Badge>
                      {autoRefresh && (
                        <div className="flex items-center gap-1 text-xs text-gray-500">
                          <RefreshCw className="w-3 h-3 animate-spin" />
                          تحديث تلقائي
                        </div>
                      )}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="text-gray-600">اسم العميل</div>
                      <div className="font-medium">{order.customer_name}</div>
                    </div>
                    <div>
                      <div className="text-gray-600">رقم الهاتف</div>
                      <div className="font-medium">{order.customer_phone}</div>
                    </div>
                    <div>
                      <div className="text-gray-600">نوع الخدمة</div>
                      <div className="font-medium">{getServiceTypeText(order.service_type)}</div>
                    </div>
                    <div>
                      <div className="text-gray-600">المبلغ الإجمالي</div>
                      <div className="font-medium text-orange-600">{order.total_amount.toFixed(2)} ريال</div>
                    </div>
                  </div>

                  {order.delivery_address && (
                    <div className="mt-4">
                      <div className="text-gray-600 text-sm mb-1">عنوان التوصيل</div>
                      <div className="font-medium">{order.delivery_address}</div>
                    </div>
                  )}

                  <div className="mt-4 p-3 bg-orange-50 rounded-lg">
                    <div className="flex items-center gap-2 text-orange-800">
                      <Clock className="w-4 h-4" />
                      <span className="font-medium">
                        الوقت المتوقع: {getEstimatedTime(order.service_type, order.status)}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Order Progress */}
              <Card>
                <CardHeader>
                  <CardTitle>مراحل الطلب</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {getOrderSteps(order.status, order.service_type).map((step, index) => {
                      const Icon = step.icon
                      const isActive = step.id === order.status
                      const isCompleted = step.completed

                      return (
                        <div key={step.id} className="flex items-start gap-4">
                          <div className="relative">
                            <div
                              className={`w-10 h-10 rounded-full flex items-center justify-center ${
                                isCompleted
                                  ? "bg-green-500 text-white"
                                  : isActive
                                    ? "bg-orange-500 text-white"
                                    : "bg-gray-200 text-gray-500"
                              }`}
                            >
                              <Icon className="w-5 h-5" />
                            </div>
                            {index < getOrderSteps(order.status, order.service_type).length - 1 && (
                              <div
                                className={`absolute top-10 left-1/2 transform -translate-x-1/2 w-0.5 h-6 ${
                                  isCompleted ? "bg-green-500" : "bg-gray-200"
                                }`}
                              />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3
                              className={`font-medium ${
                                isCompleted ? "text-green-700" : isActive ? "text-orange-700" : "text-gray-500"
                              }`}
                            >
                              {step.title}
                            </h3>
                            <p className="text-sm text-gray-600 mt-1">{step.description}</p>
                            {isActive && (
                              <div className="mt-2">
                                <Badge className="bg-orange-100 text-orange-800">الحالة الحالية</Badge>
                              </div>
                            )}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Order Items */}
              <Card>
                <CardHeader>
                  <CardTitle>تفاصيل الطلب</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {order.order_items?.map((item) => (
                      <div key={item.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-200">
                          <img
                            src={item.menu_items.image_url || "/placeholder.svg"}
                            alt={item.menu_items.name_ar}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="font-medium">{item.menu_items.name_ar}</div>
                          <div className="text-sm text-gray-600">
                            {item.unit_price} ريال × {item.quantity}
                          </div>
                        </div>
                        <div className="font-medium">{item.total_price.toFixed(2)} ريال</div>
                      </div>
                    ))}
                  </div>

                  <Separator className="my-4" />

                  <div className="flex justify-between font-bold text-lg">
                    <span>المجموع الكلي</span>
                    <span className="text-orange-600">{order.total_amount.toFixed(2)} ريال</span>
                  </div>
                </CardContent>
              </Card>

              {/* Contact Info */}
              <Card>
                <CardContent className="p-6 text-center">
                  <h3 className="font-bold mb-4">هل تحتاج مساعدة؟</h3>
                  <div className="flex items-center justify-center gap-2 text-orange-600">
                    <Phone className="w-4 h-4" />
                    <span>اتصل بنا على: 920001234</span>
                  </div>
                  <p className="text-sm text-gray-600 mt-2">نحن هنا لمساعدتك في أي وقت</p>
                </CardContent>
              </Card>
            </div>
          )}

          {/* No Order Found */}
          {!order && !loading && (
            <Card>
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">ابحث عن طلبك</h3>
                <p className="text-gray-600 mb-6">أدخل رقم الطلب أو رقم الهاتف المسجل في الطلب لتتبع حالة طلبك</p>
                <div className="text-sm text-gray-500">
                  <p>• رقم الطلب يبدأ بـ MSH متبوعاً بأرقام</p>
                  <p>• رقم الهاتف يجب أن يكون نفس الرقم المسجل في الطلب</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
