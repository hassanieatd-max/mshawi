"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { createClient } from "@/lib/supabase/client"
import { Search, Eye, RefreshCw } from "lucide-react"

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
  created_at: string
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
  }
}

export default function OrdersManagement() {
  const [orders, setOrders] = useState<Order[]>([])
  const [filteredOrders, setFilteredOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)

  useEffect(() => {
    fetchOrders()
  }, [])

  useEffect(() => {
    filterOrders()
  }, [orders, searchQuery, statusFilter])

  const fetchOrders = async () => {
    setLoading(true)
    const supabase = createClient()

    const { data, error } = await supabase
      .from("orders")
      .select(`
        *,
        order_items (
          *,
          menu_items (
            name,
            name_ar
          )
        )
      `)
      .order("created_at", { ascending: false })

    if (error) {
      console.error("Error fetching orders:", error)
    } else {
      setOrders(data || [])
    }
    setLoading(false)
  }

  const filterOrders = () => {
    let filtered = orders

    if (searchQuery) {
      filtered = filtered.filter(
        (order) =>
          order.order_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
          order.customer_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          order.customer_phone.includes(searchQuery),
      )
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter((order) => order.status === statusFilter)
    }

    setFilteredOrders(filtered)
  }

  const updateOrderStatus = async (orderId: string, newStatus: string) => {
    const supabase = createClient()

    const { error } = await supabase.from("orders").update({ status: newStatus }).eq("id", orderId)

    if (error) {
      console.error("Error updating order status:", error)
      alert("حدث خطأ في تحديث حالة الطلب")
    } else {
      fetchOrders()
      alert("تم تحديث حالة الطلب بنجاح")
    }
  }

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      pending: { label: "في الانتظار", className: "bg-yellow-100 text-yellow-800" },
      confirmed: { label: "مؤكد", className: "bg-blue-100 text-blue-800" },
      preparing: { label: "قيد التحضير", className: "bg-orange-100 text-orange-800" },
      ready: { label: "جاهز", className: "bg-green-100 text-green-800" },
      delivered: { label: "تم التوصيل", className: "bg-gray-100 text-gray-800" },
      cancelled: { label: "ملغي", className: "bg-red-100 text-red-800" },
    }

    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.pending

    return <Badge className={config.className}>{config.label}</Badge>
  }

  const getServiceTypeText = (serviceType: string) => {
    switch (serviceType) {
      case "delivery":
        return "توصيل"
      case "pickup_branch":
        return "استلام فرع"
      case "pickup_car":
        return "استلام سيارة"
      default:
        return serviceType
    }
  }

  if (loading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-center">
            <RefreshCw className="w-6 h-6 animate-spin mr-2" />
            جاري تحميل الطلبات...
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>إدارة الطلبات</CardTitle>
        </CardHeader>
        <CardContent>
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="البحث برقم الطلب أو اسم العميل..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pr-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">جميع الحالات</SelectItem>
                <SelectItem value="pending">في الانتظار</SelectItem>
                <SelectItem value="confirmed">مؤكد</SelectItem>
                <SelectItem value="preparing">قيد التحضير</SelectItem>
                <SelectItem value="ready">جاهز</SelectItem>
                <SelectItem value="delivered">تم التوصيل</SelectItem>
                <SelectItem value="cancelled">ملغي</SelectItem>
              </SelectContent>
            </Select>
            <Button onClick={fetchOrders} variant="outline">
              <RefreshCw className="w-4 h-4 mr-2" />
              تحديث
            </Button>
          </div>

          {/* Orders Table */}
          <div className="border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>رقم الطلب</TableHead>
                  <TableHead>العميل</TableHead>
                  <TableHead>نوع الخدمة</TableHead>
                  <TableHead>المبلغ</TableHead>
                  <TableHead>الحالة</TableHead>
                  <TableHead>التاريخ</TableHead>
                  <TableHead>الإجراءات</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredOrders.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell className="font-medium">{order.order_number}</TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{order.customer_name}</div>
                        <div className="text-sm text-gray-600">{order.customer_phone}</div>
                      </div>
                    </TableCell>
                    <TableCell>{getServiceTypeText(order.service_type)}</TableCell>
                    <TableCell className="font-medium">{order.total_amount.toFixed(2)} ريال</TableCell>
                    <TableCell>{getStatusBadge(order.status)}</TableCell>
                    <TableCell>{new Date(order.created_at).toLocaleDateString("ar-SA")}</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button size="sm" variant="outline" onClick={() => setSelectedOrder(order)}>
                              <Eye className="w-4 h-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl">
                            <DialogHeader>
                              <DialogTitle>تفاصيل الطلب {order.order_number}</DialogTitle>
                            </DialogHeader>
                            {selectedOrder && (
                              <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <label className="text-sm font-medium text-gray-600">اسم العميل</label>
                                    <p>{selectedOrder.customer_name}</p>
                                  </div>
                                  <div>
                                    <label className="text-sm font-medium text-gray-600">رقم الهاتف</label>
                                    <p>{selectedOrder.customer_phone}</p>
                                  </div>
                                  <div>
                                    <label className="text-sm font-medium text-gray-600">نوع الخدمة</label>
                                    <p>{getServiceTypeText(selectedOrder.service_type)}</p>
                                  </div>
                                  <div>
                                    <label className="text-sm font-medium text-gray-600">طريقة الدفع</label>
                                    <p>{selectedOrder.payment_method === "cash" ? "نقدي" : "إلكتروني"}</p>
                                  </div>
                                </div>

                                {selectedOrder.delivery_address && (
                                  <div>
                                    <label className="text-sm font-medium text-gray-600">عنوان التوصيل</label>
                                    <p>{selectedOrder.delivery_address}</p>
                                  </div>
                                )}

                                <div>
                                  <label className="text-sm font-medium text-gray-600">الأطباق المطلوبة</label>
                                  <div className="mt-2 space-y-2">
                                    {selectedOrder.order_items?.map((item) => (
                                      <div
                                        key={item.id}
                                        className="flex justify-between items-center p-2 bg-gray-50 rounded"
                                      >
                                        <div>
                                          <span className="font-medium">{item.menu_items.name_ar}</span>
                                          <span className="text-sm text-gray-600 mr-2">× {item.quantity}</span>
                                        </div>
                                        <span className="font-medium">{item.total_price.toFixed(2)} ريال</span>
                                      </div>
                                    ))}
                                  </div>
                                </div>

                                <div className="flex justify-between items-center pt-4 border-t">
                                  <span className="font-bold">المجموع الكلي:</span>
                                  <span className="font-bold text-orange-600">
                                    {selectedOrder.total_amount.toFixed(2)} ريال
                                  </span>
                                </div>
                              </div>
                            )}
                          </DialogContent>
                        </Dialog>

                        <Select
                          value={order.status}
                          onValueChange={(newStatus) => updateOrderStatus(order.id, newStatus)}
                        >
                          <SelectTrigger className="w-32">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pending">في الانتظار</SelectItem>
                            <SelectItem value="confirmed">مؤكد</SelectItem>
                            <SelectItem value="preparing">قيد التحضير</SelectItem>
                            <SelectItem value="ready">جاهز</SelectItem>
                            <SelectItem value="delivered">تم التوصيل</SelectItem>
                            <SelectItem value="cancelled">ملغي</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {filteredOrders.length === 0 && (
            <div className="text-center py-8 text-gray-500">لا توجد طلبات تطابق معايير البحث</div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
