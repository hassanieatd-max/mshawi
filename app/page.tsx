import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Truck, Store, Car, Calendar, Clock, Star, Phone, MapPin, Search } from "lucide-react"

export default function HomePage() {
  const serviceOptions = [
    {
      id: "delivery",
      title: "توصيل للمنزل",
      titleEn: "Home Delivery",
      description: "نوصل لك الطعم الأصيل حتى باب بيتك",
      descriptionEn: "We deliver authentic taste to your doorstep",
      icon: Truck,
      color: "bg-orange-500",
      hoverColor: "hover:bg-orange-600",
      estimatedTime: "30-45 دقيقة",
      minOrder: "الحد الأدنى: 50 ريال",
      href: "/menu?service=delivery",
    },
    {
      id: "pickup_branch",
      title: "استلام من الفرع",
      titleEn: "Branch Pickup",
      description: "احجز طلبك واستلمه من الفرع",
      descriptionEn: "Order and pickup from our branch",
      icon: Store,
      color: "bg-red-500",
      hoverColor: "hover:bg-red-600",
      estimatedTime: "15-25 دقيقة",
      minOrder: "بدون حد أدنى",
      href: "/menu?service=pickup_branch",
    },
    {
      id: "pickup_car",
      title: "استلام من السيارة",
      titleEn: "Car Pickup Service",
      description: "خدمة سريعة بدون النزول من السيارة",
      descriptionEn: "Quick service without leaving your car",
      icon: Car,
      color: "bg-amber-500",
      hoverColor: "hover:bg-amber-600",
      estimatedTime: "10-15 دقيقة",
      minOrder: "بدون حد أدنى",
      href: "/menu?service=pickup_car",
    },
    {
      id: "dine_in",
      title: "حجز طاولة",
      titleEn: "Table Reservation",
      description: "استمتع بتجربة طعام مميزة في المطعم",
      descriptionEn: "Enjoy a premium dining experience",
      icon: Calendar,
      color: "bg-rose-500",
      hoverColor: "hover:bg-rose-600",
      estimatedTime: "حسب التوفر",
      minOrder: "حجز مسبق مطلوب",
      href: "/reservations",
    },
  ]

  const featuredItems = [
    {
      name: "مشكل مشاوي",
      nameEn: "Mixed Grill Platter",
      price: "85 ريال",
      image: "/mixed-grill-platter-with-lamb-beef-chicken.jpg",
    },
    {
      name: "دجاج مشوي كامل",
      nameEn: "Whole Grilled Chicken",
      price: "65 ريال",
      image: "/whole-grilled-chicken-with-spices.jpg",
    },
    {
      name: "سلمون مشوي",
      nameEn: "Grilled Salmon",
      price: "80 ريال",
      image: "/grilled-salmon-herbs-lemon.png",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-red-50">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-sm border-b border-orange-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">م</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">مشاوينا</h1>
                <p className="text-sm text-gray-600">Mashawina Restaurant</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/track-order">
                <Button variant="outline" size="sm">
                  <Search className="w-4 h-4 mr-2" />
                  تتبع الطلب
                </Button>
              </Link>
              <Link href="/auth/login">
                <Button variant="outline" size="sm">
                  تسجيل الدخول
                </Button>
              </Link>
              <Link href="/menu">
                <Button size="sm" className="bg-orange-500 hover:bg-orange-600">
                  المنيو
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <Badge className="mb-6 bg-orange-100 text-orange-800 hover:bg-orange-200">
              <Star className="w-4 h-4 mr-2" />
              أفضل مطعم مشاوي في المدينة
            </Badge>
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 text-balance">
              طعم الشواء الأصيل
              <span className="block text-orange-600">في مشاوينا</span>
            </h2>
            <p className="text-xl text-gray-700 mb-8 text-pretty max-w-2xl mx-auto">
              نقدم لك أشهى المأكولات المشوية بأعلى جودة وأفضل الأسعار. اختر طريقة الخدمة المناسبة لك واستمتع بتجربة طعام
              لا تُنسى
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/menu">
                <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-lg px-8">
                  اطلب الآن
                </Button>
              </Link>
              <Link href="/track-order">
                <Button variant="outline" size="lg" className="text-lg px-8 bg-transparent">
                  <Search className="w-5 h-5 mr-2" />
                  تتبع طلبك
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Service Options */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">اختر طريقة الخدمة المناسبة لك</h3>
            <p className="text-gray-600 text-lg">نوفر لك عدة خيارات للاستمتاع بطعامنا الشهي</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {serviceOptions.map((option) => {
              const IconComponent = option.icon
              return (
                <Link key={option.id} href={option.href}>
                  <Card
                    className={`h-full transition-all duration-300 hover:scale-105 hover:shadow-xl border-2 hover:border-orange-300 cursor-pointer group`}
                  >
                    <CardHeader className="text-center pb-4">
                      <div
                        className={`w-16 h-16 ${option.color} ${option.hoverColor} rounded-full flex items-center justify-center mx-auto mb-4 transition-colors group-hover:scale-110`}
                      >
                        <IconComponent className="w-8 h-8 text-white" />
                      </div>
                      <CardTitle className="text-xl font-bold text-gray-900 mb-2">{option.title}</CardTitle>
                      <p className="text-sm text-gray-500 font-medium">{option.titleEn}</p>
                    </CardHeader>
                    <CardContent className="text-center">
                      <CardDescription className="text-gray-700 mb-4 text-base">{option.description}</CardDescription>
                      <div className="space-y-2">
                        <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
                          <Clock className="w-4 h-4" />
                          <span>{option.estimatedTime}</span>
                        </div>
                        <div className="text-sm font-medium text-orange-600">{option.minOrder}</div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Featured Items */}
      <section className="py-16 px-4 bg-white/50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">الأطباق المميزة</h3>
            <p className="text-gray-600 text-lg">تذوق أشهى أطباقنا المشوية بإتقان</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredItems.map((item, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video relative overflow-hidden">
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform hover:scale-105"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-orange-500 text-white">مميز</Badge>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h4 className="text-xl font-bold text-gray-900 mb-2">{item.name}</h4>
                  <p className="text-gray-600 mb-4">{item.nameEn}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-orange-600">{item.price}</span>
                    <Button size="sm" className="bg-orange-500 hover:bg-orange-600">
                      أضف للسلة
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16 px-4 bg-gray-900 text-white">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center">
              <Phone className="w-8 h-8 text-orange-500 mb-4" />
              <h4 className="text-xl font-bold mb-2">اتصل بنا</h4>
              <p className="text-gray-300">920001234</p>
              <p className="text-gray-300">للطلبات والاستفسارات</p>
            </div>
            <div className="flex flex-col items-center">
              <MapPin className="w-8 h-8 text-orange-500 mb-4" />
              <h4 className="text-xl font-bold mb-2">موقعنا</h4>
              <p className="text-gray-300">شارع الملك فهد</p>
              <p className="text-gray-300">الرياض، المملكة العربية السعودية</p>
            </div>
            <div className="flex flex-col items-center">
              <Clock className="w-8 h-8 text-orange-500 mb-4" />
              <h4 className="text-xl font-bold mb-2">ساعات العمل</h4>
              <p className="text-gray-300">يومياً من 11:00 ص</p>
              <p className="text-gray-300">حتى 12:00 م</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 px-4">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold">م</span>
            </div>
            <span className="text-xl font-bold">مشاوينا</span>
          </div>
          <p className="text-gray-400">© 2024 مشاوينا. جميع الحقوق محفوظة.</p>
        </div>
      </footer>
    </div>
  )
}
