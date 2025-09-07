"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { ArrowLeft, CreditCard, Banknote, MapPin, User, Clock, Smartphone, Building, Zap } from "lucide-react"
import { useCart } from "@/hooks/use-cart"
import { createBrowserClient } from "@supabase/ssr"
import { useRouter } from "next/navigation"

interface OrderForm {
  customerName: string
  customerPhone: string
  customerEmail: string
  serviceType: "delivery" | "pickup_branch" | "pickup_car"
  paymentMethod: "cash" | "bank_transfer" | "vodafone_cash" | "etisalat_cash" | "instapay" | "bank_card"
  deliveryAddress: string
  notes: string
}

export default function CheckoutClient() {
  const { state, clearCart, getTotalItems, getTotalPrice } = useCart()
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState<OrderForm>({
    customerName: "",
    customerPhone: "",
    customerEmail: "",
    serviceType: "delivery",
    paymentMethod: "cash",
    deliveryAddress: "",
    notes: "",
  })

  if (state.items.length === 0) {
    router.push("/cart")
    return null
  }

  const deliveryFee = formData.serviceType === "delivery" ? 15 : 0
  const taxRate = 0.15
  const subtotal = getTotalPrice()
  const tax = subtotal * taxRate
  const total = subtotal + tax + deliveryFee

  const handleInputChange = (field: keyof OrderForm, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const generateOrderNumber = () => {
    const date = new Date()
    const dateStr = date.toISOString().slice(0, 10).replace(/-/g, "")
    const timeStr = Date.now().toString().slice(-4)
    return `MSH${dateStr}${timeStr}`
  }

  const handleSubmitOrder = async () => {
    if (!formData.customerName || !formData.customerPhone) {
      alert("يرجى ملء جميع الحقول المطلوبة")
      return
    }

    if (formData.serviceType === "delivery" && !formData.deliveryAddress) {
      alert("يرجى إدخال عنوان التوصيل")
      return
    }

    setIsLoading(true)

    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      )

      const {
        data: { session },
      } = await supabase.auth.getSession()

      const orderNumber = generateOrderNumber()

      // Create order
      const { data: orderData, error: orderError } = await supabase
        .from("orders")
        .insert({
          user_id: session?.user?.id || null, // Allow guest orders
          order_number: orderNumber,
          service_type: formData.serviceType,
          total_amount: total,
          payment_method: formData.paymentMethod === "cash" ? "cash" : "online",
          payment_status: formData.paymentMethod === "cash" ? "pending" : "pending",
          delivery_address: formData.deliveryAddress || null,
          customer_name: formData.customerName,
          customer_phone: formData.customerPhone,
          notes: formData.notes || null,
          status: "pending",
        })
        .select()
        .single()

      if (orderError) {
        console.error("Error creating order:", orderError)
        alert("حدث خطأ في إنشاء الطلب. يرجى المحاولة مرة أخرى.")
        return
      }

      // Create order items
      const orderItems = state.items.map((item) => ({
        order_id: orderData.id,
        menu_item_id: item.id,
        quantity: item.quantity,
        unit_price: item.price,
        total_price: item.price * item.quantity,
      }))

      const { error: itemsError } = await supabase.from("order_items").insert(orderItems)

      if (itemsError) {
        console.error("Error creating order items:", itemsError)
        alert("حدث خطأ في حفظ تفاصيل الطلب. يرجى المحاولة مرة أخرى.")
        return
      }

      // Clear cart and redirect
      clearCart()
      router.push(`/order-confirmation/${orderData.id}`)
    } catch (error) {
      console.error("Error submitting order:", error)
      alert("حدث خطأ غير متوقع. يرجى المحاولة مرة أخرى.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-red-50">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-sm border-b border-orange-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Link href="/cart">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                العودة للسلة
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">إتمام الطلب</h1>
              <p className="text-sm text-gray-600">الخطوة الأخيرة لتأكيد طلبك</p>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Order Form */}
          <div className="space-y-6">
            {/* Customer Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="w-5 h-5" />
                  معلومات العميل
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="customerName">الاسم الكامل *</Label>
                  <Input
                    id="customerName"
                    value={formData.customerName}
                    onChange={(e) => handleInputChange("customerName", e.target.value)}
                    placeholder="أدخل اسمك الكامل"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="customerPhone">رقم الهاتف *</Label>
                  <Input
                    id="customerPhone"
                    value={formData.customerPhone}
                    onChange={(e) => handleInputChange("customerPhone", e.target.value)}
                    placeholder="01xxxxxxxxx"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="customerEmail">البريد الإلكتروني (اختياري)</Label>
                  <Input
                    id="customerEmail"
                    type="email"
                    value={formData.customerEmail}
                    onChange={(e) => handleInputChange("customerEmail", e.target.value)}
                    placeholder="example@email.com"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Service Type */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  نوع الخدمة
                </CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup
                  value={formData.serviceType}
                  onValueChange={(value: "delivery" | "pickup_branch" | "pickup_car") =>
                    handleInputChange("serviceType", value)
                  }
                  className="space-y-3"
                >
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <RadioGroupItem value="delivery" id="delivery" />
                    <Label htmlFor="delivery" className="flex-1 cursor-pointer">
                      <div className="flex justify-between items-center">
                        <span>توصيل للمنزل</span>
                        <Badge variant="outline">+15 جنيه</Badge>
                      </div>
                      <p className="text-sm text-gray-600">30-45 دقيقة</p>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <RadioGroupItem value="pickup_branch" id="pickup_branch" />
                    <Label htmlFor="pickup_branch" className="flex-1 cursor-pointer">
                      <div className="flex justify-between items-center">
                        <span>استلام من الفرع</span>
                        <Badge variant="outline">مجاني</Badge>
                      </div>
                      <p className="text-sm text-gray-600">15-25 دقيقة</p>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <RadioGroupItem value="pickup_car" id="pickup_car" />
                    <Label htmlFor="pickup_car" className="flex-1 cursor-pointer">
                      <div className="flex justify-between items-center">
                        <span>استلام من السيارة</span>
                        <Badge variant="outline">مجاني</Badge>
                      </div>
                      <p className="text-sm text-gray-600">10-15 دقيقة</p>
                    </Label>
                  </div>
                </RadioGroup>

                {formData.serviceType === "delivery" && (
                  <div className="mt-4">
                    <Label htmlFor="deliveryAddress">عنوان التوصيل *</Label>
                    <Textarea
                      id="deliveryAddress"
                      value={formData.deliveryAddress}
                      onChange={(e) => handleInputChange("deliveryAddress", e.target.value)}
                      placeholder="أدخل عنوان التوصيل بالتفصيل..."
                      rows={3}
                      required
                    />
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Payment Method */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5" />
                  طريقة الدفع
                </CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup
                  value={formData.paymentMethod}
                  onValueChange={(
                    value: "cash" | "bank_transfer" | "vodafone_cash" | "etisalat_cash" | "instapay" | "bank_card",
                  ) => handleInputChange("paymentMethod", value)}
                  className="space-y-3"
                >
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <RadioGroupItem value="cash" id="cash" />
                    <Label htmlFor="cash" className="flex items-center gap-2 cursor-pointer">
                      <Banknote className="w-4 h-4" />
                      الدفع نقداً عند الاستلام
                    </Label>
                  </div>

                  <div className="flex items-center space-x-2 space-x-reverse">
                    <RadioGroupItem value="vodafone_cash" id="vodafone_cash" />
                    <Label htmlFor="vodafone_cash" className="flex items-center gap-2 cursor-pointer">
                      <Smartphone className="w-4 h-4 text-red-600" />
                      فودافون كاش
                    </Label>
                  </div>

                  <div className="flex items-center space-x-2 space-x-reverse">
                    <RadioGroupItem value="etisalat_cash" id="etisalat_cash" />
                    <Label htmlFor="etisalat_cash" className="flex items-center gap-2 cursor-pointer">
                      <Smartphone className="w-4 h-4 text-orange-600" />
                      اتصالات كاش
                    </Label>
                  </div>

                  <div className="flex items-center space-x-2 space-x-reverse">
                    <RadioGroupItem value="instapay" id="instapay" />
                    <Label htmlFor="instapay" className="flex items-center gap-2 cursor-pointer">
                      <Zap className="w-4 h-4 text-blue-600" />
                      إنستاباي
                    </Label>
                  </div>

                  <div className="flex items-center space-x-2 space-x-reverse">
                    <RadioGroupItem value="bank_card" id="bank_card" />
                    <Label htmlFor="bank_card" className="flex items-center gap-2 cursor-pointer">
                      <CreditCard className="w-4 h-4 text-green-600" />
                      بطاقة بنكية (فيزا/ماستركارد)
                    </Label>
                  </div>

                  <div className="flex items-center space-x-2 space-x-reverse">
                    <RadioGroupItem value="bank_transfer" id="bank_transfer" />
                    <Label htmlFor="bank_transfer" className="flex items-center gap-2 cursor-pointer">
                      <Building className="w-4 h-4 text-blue-800" />
                      حوالة بنكية
                    </Label>
                  </div>
                </RadioGroup>

                {formData.paymentMethod !== "cash" && (
                  <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                    <p className="text-sm text-blue-800">
                      {formData.paymentMethod === "vodafone_cash" &&
                        "سيتم إرسال رابط الدفع عبر فودافون كاش بعد تأكيد الطلب"}
                      {formData.paymentMethod === "etisalat_cash" &&
                        "سيتم إرسال رابط الدفع عبر اتصالات كاش بعد تأكيد الطلب"}
                      {formData.paymentMethod === "instapay" && "سيتم إرسال رابط الدفع عبر إنستاباي بعد تأكيد الطلب"}
                      {formData.paymentMethod === "bank_card" && "سيتم توجيهك لصفحة الدفع الآمنة بعد تأكيد الطلب"}
                      {formData.paymentMethod === "bank_transfer" && "سيتم إرسال تفاصيل الحساب البنكي بعد تأكيد الطلب"}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Notes */}
            <Card>
              <CardHeader>
                <CardTitle>ملاحظات إضافية</CardTitle>
              </CardHeader>
              <CardContent>
                <Textarea
                  value={formData.notes}
                  onChange={(e) => handleInputChange("notes", e.target.value)}
                  placeholder="أي ملاحظات خاصة بالطلب..."
                  rows={3}
                />
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div>
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>ملخص الطلب</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Order Items */}
                <div className="space-y-3">
                  {state.items.map((item) => (
                    <div key={item.id} className="flex justify-between items-center text-sm">
                      <div className="flex-1">
                        <div className="font-medium">{item.name}</div>
                        <div className="text-gray-600">
                          {item.price} جنيه × {item.quantity}
                        </div>
                      </div>
                      <div className="font-medium">{(item.price * item.quantity).toFixed(2)} جنيه</div>
                    </div>
                  ))}
                </div>

                <Separator />

                {/* Pricing Breakdown */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>المجموع الفرعي</span>
                    <span>{subtotal.toFixed(2)} جنيه</span>
                  </div>
                  {deliveryFee > 0 && (
                    <div className="flex justify-between text-sm">
                      <span>رسوم التوصيل</span>
                      <span>{deliveryFee.toFixed(2)} جنيه</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm">
                    <span>الضريبة ({(taxRate * 100).toFixed(0)}%)</span>
                    <span>{tax.toFixed(2)} جنيه</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-bold text-lg">
                    <span>المجموع الكلي</span>
                    <span className="text-orange-600">{total.toFixed(2)} جنيه</span>
                  </div>
                </div>

                {/* Estimated Time */}
                <div className="bg-orange-50 p-3 rounded-lg">
                  <div className="flex items-center gap-2 text-sm text-orange-800">
                    <Clock className="w-4 h-4" />
                    <span>
                      وقت التحضير المتوقع:{" "}
                      {formData.serviceType === "delivery"
                        ? "30-45 دقيقة"
                        : formData.serviceType === "pickup_branch"
                          ? "15-25 دقيقة"
                          : "10-15 دقيقة"}
                    </span>
                  </div>
                </div>

                <Button
                  onClick={handleSubmitOrder}
                  disabled={isLoading}
                  className="w-full bg-orange-500 hover:bg-orange-600 text-lg py-6"
                >
                  {isLoading ? "جاري تأكيد الطلب..." : "تأكيد الطلب"}
                </Button>

                <p className="text-xs text-gray-600 text-center">
                  بالضغط على "تأكيد الطلب" فإنك توافق على شروط وأحكام الخدمة
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
