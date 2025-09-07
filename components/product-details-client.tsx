"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { useCart } from "@/hooks/use-cart"
import { ArrowRight, Clock, Flame, Users, Minus, Plus } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

interface MenuItem {
  id: string
  name: string
  name_ar: string
  description: string
  description_ar: string
  price: number
  image_url: string
  is_available: boolean
  preparation_time: number
  ingredients: string[]
  allergens: string[]
  calories: number
  spice_level: number
  category: {
    name: string
    name_ar: string
  }
}

interface ProductDetailsClientProps {
  menuItem: MenuItem
}

export default function ProductDetailsClient({ menuItem }: ProductDetailsClientProps) {
  const [quantity, setQuantity] = useState(1)
  const { addItem } = useCart()

  const handleAddToCart = () => {
    addItem({
      id: menuItem.id,
      name: menuItem.name_ar,
      price: menuItem.price,
      image: menuItem.image_url,
      quantity: quantity,
    })
  }

  const spiceLevelText = ["غير حار", "خفيف", "متوسط", "حار", "حار جداً", "نار 🔥"]

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Link href="/menu" className="inline-flex items-center text-orange-600 hover:text-orange-700 mb-6">
          <ArrowRight className="w-4 h-4 ml-2" />
          العودة للمنيو
        </Link>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Product Image */}
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden bg-white shadow-lg">
              <Image
                src={menuItem.image_url || "/placeholder.svg?height=500&width=500"}
                alt={menuItem.name_ar}
                width={500}
                height={500}
                className="w-full h-full object-cover"
              />
            </div>
            {!menuItem.is_available && (
              <div className="absolute inset-0 bg-black/50 rounded-2xl flex items-center justify-center">
                <Badge variant="destructive" className="text-lg px-4 py-2">
                  غير متوفر حالياً
                </Badge>
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              <Badge className="mb-2 bg-orange-100 text-orange-800">{menuItem.category.name_ar}</Badge>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{menuItem.name_ar}</h1>
              <p className="text-gray-600 text-lg leading-relaxed">{menuItem.description_ar}</p>
            </div>

            {/* Price */}
            <div className="text-3xl font-bold text-orange-600">{menuItem.price} جنيه</div>

            {/* Product Info */}
            <div className="grid grid-cols-2 gap-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <Clock className="w-6 h-6 text-orange-600 mx-auto mb-2" />
                  <div className="text-sm text-gray-600">وقت التحضير</div>
                  <div className="font-semibold">{menuItem.preparation_time} دقيقة</div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4 text-center">
                  <Flame className="w-6 h-6 text-red-600 mx-auto mb-2" />
                  <div className="text-sm text-gray-600">مستوى الحرارة</div>
                  <div className="font-semibold">{spiceLevelText[menuItem.spice_level]}</div>
                </CardContent>
              </Card>

              {menuItem.calories && (
                <Card>
                  <CardContent className="p-4 text-center">
                    <Users className="w-6 h-6 text-green-600 mx-auto mb-2" />
                    <div className="text-sm text-gray-600">السعرات الحرارية</div>
                    <div className="font-semibold">{menuItem.calories} سعرة</div>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Ingredients */}
            {menuItem.ingredients && menuItem.ingredients.length > 0 && (
              <div>
                <h3 className="font-semibold text-lg mb-3">المكونات</h3>
                <div className="flex flex-wrap gap-2">
                  {menuItem.ingredients.map((ingredient, index) => (
                    <Badge key={index} variant="outline" className="text-sm">
                      {ingredient}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Allergens */}
            {menuItem.allergens && menuItem.allergens.length > 0 && (
              <div>
                <h3 className="font-semibold text-lg mb-3 text-red-600">مسببات الحساسية</h3>
                <div className="flex flex-wrap gap-2">
                  {menuItem.allergens.map((allergen, index) => (
                    <Badge key={index} variant="destructive" className="text-sm">
                      {allergen}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            <Separator />

            {/* Quantity and Add to Cart */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-semibold">الكمية:</span>
                <div className="flex items-center gap-3">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                  >
                    <Minus className="w-4 h-4" />
                  </Button>
                  <span className="font-semibold text-lg w-8 text-center">{quantity}</span>
                  <Button variant="outline" size="sm" onClick={() => setQuantity(quantity + 1)}>
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <Button
                onClick={handleAddToCart}
                disabled={!menuItem.is_available}
                className="w-full bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-lg py-6"
              >
                {menuItem.is_available
                  ? `إضافة للسلة - ${(menuItem.price * quantity).toFixed(2)} جنيه`
                  : "غير متوفر حالياً"}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
