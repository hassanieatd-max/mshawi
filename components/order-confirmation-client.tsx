"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import Link from "next/link"
import { CheckCircle, Clock, Phone, Home } from "lucide-react"

interface OrderItem {
  id: string
  quantity: number
  unit_price: number
  total_price: number
  menu_items: {
    name: string
    name_ar: string
    image_url?: string
  }
}

interface Order {
  id: string
  order_number: string
  service_type: string
  status: string
  total_amount: number
  payment_method: string
  payment_status: string
  delivery_address?: string
  customer_name: string
  customer_phone: string
  notes?: string
  created_at: string
  order_items: OrderItem[]
}

interface OrderConfirmationClientProps {
  order: Order
}

export default function OrderConfirmationClient({ order }: OrderConfirmationClientProps) {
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

  const getPaymentMethodText = (paymentMethod: string) => {
    switch (paymentMethod) {
      case "cash":
        return "الدفع نقداً"
      case "online":
        return "الدفع الإلكتروني"
      default:
        return paymentMethod
    }
  }

  const getEstimatedTime = (serviceType: string) => {
    switch (serviceType) {
      case "delivery":
        return "30-45 دقيقة"
      case "pickup_branch":
        return "15-25 دقيقة"
      case "pickup_car":
        return "10-15 دقيقة"
      default:
        return "25-35 دقيقة"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-red-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Success Message */}
          <Card className="mb-8">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">تم تأكيد طلبك بنجاح!</h1>
              <p className="text-gray-600 mb-6">شكراً لك على طلبك من مشاوينا</p>

              <div className="bg-orange-50 p-4 rounded-lg mb-6">
                <div className="text-sm text-gray-600 mb-1">رقم الطلب</div>
                <div className="text-xl font-bold text-orange-600">{order.order_number}</div>
              </div>

              <div className="flex items-center justify-center gap-2 text-orange-600 mb-4">
                <Clock className="w-5 h-5" />
                <span>وقت التحضير المتوقع: {getEstimatedTime(order.service_type)}</span>
              </div>

              <p className="text-sm text-gray-600">سنقوم بالاتصال بك على رقم {order.customer_phone} لتأكيد الطلب</p>
            </CardContent>
          </Card>

          {/* Order Details */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>تفاصيل الطلب</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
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
                  <div className="text-gray-600">طريقة الدفع</div>
                  <div className="font-medium">{getPaymentMethodText(order.payment_method)}</div>
                </div>
              </div>

              {order.delivery_address && (
                <div>
                  <div className="text-gray-600 text-sm mb-1">عنوان التوصيل</div>
                  <div className="font-medium">{order.delivery_address}</div>
                </div>
              )}

              {order.notes && (
                <div>
                  <div className="text-gray-600 text-sm mb-1">ملاحظات</div>
                  <div className="font-medium">{order.notes}</div>
                </div>
              )}

              <div className="flex items-center gap-2">
                <Badge
                  variant={order.status === "pending" ? "secondary" : "default"}
                  className="bg-orange-100 text-orange-800"
                >
                  {order.status === "pending" ? "في انتظار التأكيد" : order.status}
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Order Items */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>الأطباق المطلوبة</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {order.order_items.map((item) => (
                  <div key={item.id} className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100">
                        <img
                          src={item.menu_items.image_url || "/placeholder.svg"}
                          alt={item.menu_items.name_ar}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <div className="font-medium">{item.menu_items.name_ar}</div>
                        <div className="text-sm text-gray-600">
                          {item.unit_price} ريال × {item.quantity}
                        </div>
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

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/" className="flex-1">
              <Button variant="outline" className="w-full bg-transparent">
                <Home className="w-4 h-4 mr-2" />
                العودة للرئيسية
              </Button>
            </Link>
            <Link href="/menu" className="flex-1">
              <Button className="w-full bg-orange-500 hover:bg-orange-600">طلب المزيد</Button>
            </Link>
          </div>

          {/* Contact Info */}
          <Card className="mt-8">
            <CardContent className="p-6 text-center">
              <h3 className="font-bold mb-4">هل تحتاج مساعدة؟</h3>
              <div className="flex items-center justify-center gap-2 text-orange-600">
                <Phone className="w-4 h-4" />
                <span>اتصل بنا على: 920001234</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
