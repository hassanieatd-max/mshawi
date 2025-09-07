"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Link from "next/link"
import { Search, Plus, Minus, ShoppingCart, Clock, Flame, Eye } from "lucide-react"
import { useCart } from "@/hooks/use-cart"

interface Category {
  id: string
  name: string
  name_ar: string
  description?: string
  image_url?: string
  is_active: boolean
  sort_order: number
}

interface MenuItem {
  id: string
  category_id: string
  name: string
  name_ar: string
  description?: string
  description_ar?: string
  price: number
  image_url?: string
  is_available: boolean
  is_featured: boolean
  preparation_time: number
  ingredients?: string[]
  allergens?: string[]
  calories?: number
  spice_level: number
  categories?: {
    id: string
    name: string
    name_ar: string
  }
}

interface MenuClientProps {
  categories: Category[]
  menuItems: MenuItem[]
  initialService?: string
  initialCategory?: string
}

export default function MenuClient({ categories, menuItems, initialService, initialCategory }: MenuClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || "all")
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState<"name" | "price" | "featured">("featured")
  const [priceRange, setPriceRange] = useState<"all" | "low" | "medium" | "high">("all")
  const [spiceLevel, setSpiceLevel] = useState<"all" | "0" | "1" | "2" | "3" | "4" | "5">("all")

  const { addItem, getItemQuantity, updateQuantity, getTotalItems } = useCart()

  const filteredAndSortedItems = useMemo(() => {
    const filtered = menuItems.filter((item) => {
      // Category filter
      if (selectedCategory !== "all" && item.category_id !== selectedCategory) {
        return false
      }

      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase()
        return (
          item.name.toLowerCase().includes(query) ||
          item.name_ar.toLowerCase().includes(query) ||
          item.description?.toLowerCase().includes(query) ||
          item.description_ar?.toLowerCase().includes(query)
        )
      }

      // Price range filter
      if (priceRange !== "all") {
        const price = item.price
        switch (priceRange) {
          case "low":
            if (price > 30) return false
            break
          case "medium":
            if (price <= 30 || price > 60) return false
            break
          case "high":
            if (price <= 60) return false
            break
        }
      }

      // Spice level filter
      if (spiceLevel !== "all" && item.spice_level.toString() !== spiceLevel) {
        return false
      }

      return true
    })

    // Sort items
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.name_ar.localeCompare(b.name_ar)
        case "price":
          return a.price - b.price
        case "featured":
          if (a.is_featured && !b.is_featured) return -1
          if (!a.is_featured && b.is_featured) return 1
          return a.name_ar.localeCompare(b.name_ar)
        default:
          return 0
      }
    })

    return filtered
  }, [menuItems, selectedCategory, searchQuery, sortBy, priceRange, spiceLevel])

  const handleAddToCart = (item: MenuItem) => {
    addItem({
      id: item.id,
      name: item.name_ar,
      nameEn: item.name,
      price: item.price,
      image: item.image_url || "/placeholder.svg",
      category: item.categories?.name_ar || "غير محدد",
    })
  }

  const handleUpdateQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity === 0) {
      updateQuantity(itemId, 0)
    } else {
      updateQuantity(itemId, newQuantity)
    }
  }

  const getSpiceLevelDisplay = (level: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Flame key={i} className={`w-3 h-3 ${i < level ? "text-red-500 fill-current" : "text-gray-300"}`} />
    ))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-red-50">
      {/* Page Title */}
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">منيو مشاوينا</h1>
          {initialService && (
            <p className="text-lg text-gray-600">
              {initialService === "delivery" && "خدمة التوصيل"}
              {initialService === "pickup_branch" && "استلام من الفرع"}
              {initialService === "pickup_car" && "استلام من السيارة"}
            </p>
          )}
          <div className="flex justify-center items-center gap-4 mt-4">
            <Link href="/cart">
              <Button className="relative bg-orange-500 hover:bg-orange-600">
                <ShoppingCart className="w-4 h-4 mr-2" />
                السلة
                {getTotalItems() > 0 && (
                  <Badge className="absolute -top-2 -right-2 bg-red-500 text-white min-w-[20px] h-5 rounded-full text-xs">
                    {getTotalItems()}
                  </Badge>
                )}
              </Button>
            </Link>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="ابحث في المنيو..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pr-10"
              />
            </div>
            <div className="flex gap-2">
              <Select value={sortBy} onValueChange={(value: "name" | "price" | "featured") => setSortBy(value)}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="featured">المميز أولاً</SelectItem>
                  <SelectItem value="name">الاسم</SelectItem>
                  <SelectItem value="price">السعر</SelectItem>
                </SelectContent>
              </Select>
              <Select
                value={priceRange}
                onValueChange={(value: "all" | "low" | "medium" | "high") => setPriceRange(value)}
              >
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">كل الأسعار</SelectItem>
                  <SelectItem value="low">أقل من 30 جنيه</SelectItem>
                  <SelectItem value="medium">30-60 جنيه</SelectItem>
                  <SelectItem value="high">أكثر من 60 جنيه</SelectItem>
                </SelectContent>
              </Select>
              <Select
                value={spiceLevel}
                onValueChange={(value: "all" | "0" | "1" | "2" | "3" | "4" | "5") => setSpiceLevel(value)}
              >
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">كل المستويات</SelectItem>
                  <SelectItem value="0">بدون حار</SelectItem>
                  <SelectItem value="1">خفيف</SelectItem>
                  <SelectItem value="2">متوسط</SelectItem>
                  <SelectItem value="3">حار</SelectItem>
                  <SelectItem value="4">حار جداً</SelectItem>
                  <SelectItem value="5">حار للغاية</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Category Filters */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2">
            <Button
              variant={selectedCategory === "all" ? "default" : "outline"}
              onClick={() => setSelectedCategory("all")}
              className={selectedCategory === "all" ? "bg-orange-500 hover:bg-orange-600" : ""}
            >
              جميع الفئات
            </Button>
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                onClick={() => setSelectedCategory(category.id)}
                className={selectedCategory === category.id ? "bg-orange-500 hover:bg-orange-600" : ""}
              >
                {category.name_ar}
              </Button>
            ))}
          </div>
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredAndSortedItems.map((item) => {
            const quantity = getItemQuantity(item.id)
            return (
              <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-all duration-300 group">
                <Link href={`/menu/${item.id}`} className="block">
                  <div className="relative aspect-video overflow-hidden cursor-pointer">
                    <img
                      src={item.image_url || "/placeholder.svg"}
                      alt={item.name_ar}
                      className="w-full h-full object-cover transition-transform group-hover:scale-105"
                    />
                    <div className="absolute top-2 right-2 flex flex-col gap-1">
                      {item.is_featured && <Badge className="bg-orange-500 text-white">مميز</Badge>}
                      {item.spice_level > 0 && (
                        <div className="bg-white/90 rounded-full px-2 py-1 flex items-center gap-1">
                          {getSpiceLevelDisplay(item.spice_level)}
                        </div>
                      )}
                    </div>
                    <div className="absolute bottom-2 left-2">
                      <div className="bg-white/90 rounded-full px-2 py-1 flex items-center gap-1 text-xs">
                        <Clock className="w-3 h-3" />
                        <span>{item.preparation_time} دقيقة</span>
                      </div>
                    </div>
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="bg-white rounded-full p-3 shadow-lg">
                          <Eye className="w-6 h-6 text-orange-600" />
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>

                <CardContent className="p-4">
                  <div className="mb-3">
                    <Link href={`/menu/${item.id}`} className="hover:text-orange-600 transition-colors">
                      <h3 className="font-bold text-lg text-gray-900 mb-1 text-balance cursor-pointer">
                        {item.name_ar}
                      </h3>
                    </Link>
                    <p className="text-sm text-gray-600 mb-2">{item.name}</p>
                    <p className="text-sm text-gray-700 text-pretty line-clamp-2">
                      {item.description_ar || item.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-2xl font-bold text-orange-600">{item.price} جنيه</span>
                      {item.calories && <span className="text-xs text-gray-500">{item.calories} سعرة</span>}
                    </div>

                    <div className="flex items-center gap-2" onClick={(e) => e.preventDefault()}>
                      {quantity > 0 ? (
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={(e) => {
                              e.stopPropagation()
                              handleUpdateQuantity(item.id, quantity - 1)
                            }}
                            className="w-8 h-8 p-0"
                          >
                            <Minus className="w-3 h-3" />
                          </Button>
                          <span className="font-medium min-w-[20px] text-center">{quantity}</span>
                          <Button
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation()
                              handleUpdateQuantity(item.id, quantity + 1)
                            }}
                            className="w-8 h-8 p-0 bg-orange-500 hover:bg-orange-600"
                          >
                            <Plus className="w-3 h-3" />
                          </Button>
                        </div>
                      ) : (
                        <Button
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation()
                            handleAddToCart(item)
                          }}
                          className="bg-orange-500 hover:bg-orange-600"
                        >
                          <Plus className="w-4 h-4 mr-1" />
                          أضف
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {filteredAndSortedItems.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-500 text-lg mb-4">لا توجد أطباق تطابق البحث</div>
            <Button
              onClick={() => {
                setSearchQuery("")
                setSelectedCategory("all")
                setPriceRange("all")
                setSpiceLevel("all")
              }}
              variant="outline"
            >
              إعادة تعيين الفلاتر
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
