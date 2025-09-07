"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import Link from "next/link"
import { ArrowLeft, Plus, Minus, Trash2, ShoppingCart } from "lucide-react"
import { useCart } from "@/hooks/use-cart"

export default function CartClient() {
  const { state, updateQuantity, removeItem, clearCart, getTotalItems, getTotalPrice } = useCart()

  if (state.items.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-red-50">
        {/* Header */}
        <header className="bg-white/90 backdrop-blur-sm border-b border-orange-200">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center gap-4">
              <Link href="/menu">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  العودة للمنيو
                </Button>
              </Link>
              <h1 className="text-2xl font-bold text-gray-900">سلة التسوق</h1>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-16 text-center">
          <div className="max-w-md mx-auto">
            <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingCart className="w-12 h-12 text-gray-400" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">سلة التسوق فارغة</h2>
            <p className="text-gray-600 mb-8">لم تقم بإضافة أي أطباق بعد. تصفح منيونا واختر ما يناسبك!</p>
            <Link href="/menu">
              <Button className="bg-orange-500 hover:bg-orange-600">تصفح المنيو</Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const deliveryFee = 15
  const taxRate = 0.15
  const subtotal = getTotalPrice()
  const tax = subtotal * taxRate
  const total = subtotal + tax + deliveryFee

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-red-50">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-sm border-b border-orange-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/menu">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  العودة للمنيو
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">سلة التسوق</h1>
                <p className="text-sm text-gray-600">{getTotalItems()} عنصر في السلة</p>
              </div>
            </div>
            <Button
              variant="outline"
              onClick={clearCart}
              className="text-red-600 hover:text-red-700 hover:bg-red-50 bg-transparent"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              إفراغ السلة
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {state.items.map((item) => (
                <Card key={item.id} className="overflow-hidden">
                  <CardContent className="p-4">
                    <div className="flex gap-4">
                      <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                        <img
                          src={item.image || "/placeholder.svg"}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-lg text-gray-900 mb-1">{item.name}</h3>
                        <p className="text-sm text-gray-600 mb-2">{item.nameEn}</p>
                        <Badge variant="outline" className="text-xs">
                          {item.category}
                        </Badge>
                      </div>

                      <div className="flex flex-col items-end gap-3">
                        <div className="text-right">
                          <div className="text-lg font-bold text-orange-600">
                            {(item.price * item.quantity).toFixed(2)} ريال
                          </div>
                          <div className="text-sm text-gray-500">
                            {item.price} ريال × {item.quantity}
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-8 h-8 p-0"
                          >
                            <Minus className="w-3 h-3" />
                          </Button>
                          <span className="font-medium min-w-[30px] text-center">{item.quantity}</span>
                          <Button
                            size="sm"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-8 h-8 p-0 bg-orange-500 hover:bg-orange-600"
                          >
                            <Plus className="w-3 h-3" />
                          </Button>
                        </div>

                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => removeItem(item.id)}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50 p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="text-xl">ملخص الطلب</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>المجموع الفرعي</span>
                    <span>{subtotal.toFixed(2)} ريال</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>رسوم التوصيل</span>
                    <span>{deliveryFee.toFixed(2)} ريال</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>الضريبة ({(taxRate * 100).toFixed(0)}%)</span>
                    <span>{tax.toFixed(2)} ريال</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-bold text-lg">
                    <span>المجموع الكلي</span>
                    <span className="text-orange-600">{total.toFixed(2)} ريال</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-xs text-gray-600">* الأسعار تشمل ضريبة القيمة المضافة</p>
                  <p className="text-xs text-gray-600">* وقت التحضير المتوقع: 25-35 دقيقة</p>
                </div>

                <Link href="/checkout" className="block">
                  <Button className="w-full bg-orange-500 hover:bg-orange-600 text-lg py-6">متابعة للدفع</Button>
                </Link>

                <Link href="/menu" className="block">
                  <Button variant="outline" className="w-full bg-transparent">
                    إضافة المزيد من الأطباق
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
