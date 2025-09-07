import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Phone, Mail, MapPin, Clock, MessageSquare } from "lucide-react"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-orange-600 to-red-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">تواصل معنا</h1>
          <p className="text-xl max-w-3xl mx-auto leading-relaxed">
            نحن هنا لخدمتك في أي وقت. تواصل معنا للحجز أو الاستفسار
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-orange-600">
                  <Phone className="h-5 w-5" />
                  الهاتف
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-gray-900 mb-2">01122093323</p>
                <p className="text-gray-600">متاح 24/7 للطلبات والحجوزات</p>
                <a
                  href="tel:+201122093323"
                  className="inline-block mt-4 bg-orange-600 text-white px-6 py-2 rounded-lg hover:bg-orange-700 transition-colors"
                >
                  اتصل الآن
                </a>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-orange-600">
                  <Mail className="h-5 w-5" />
                  البريد الإلكتروني
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xl font-bold text-gray-900 mb-2">info@mashawina.com</p>
                <p className="text-gray-600">للاستفسارات والاقتراحات</p>
                <a
                  href="mailto:info@mashawina.com"
                  className="inline-block mt-4 bg-orange-600 text-white px-6 py-2 rounded-lg hover:bg-orange-700 transition-colors"
                >
                  أرسل إيميل
                </a>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-orange-600">
                  <MapPin className="h-5 w-5" />
                  العنوان
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xl font-bold text-gray-900 mb-2">القاهرة، مصر</p>
                <p className="text-gray-600 mb-4">شارع الهرم، الجيزة</p>
                <div className="bg-gray-100 p-4 rounded-lg">
                  <p className="text-sm text-gray-600">📍 موقعنا سهل الوصول بالمواصلات العامة والسيارات الخاصة</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-orange-600">
                  <Clock className="h-5 w-5" />
                  ساعات العمل
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="font-medium">السبت - الخميس:</span>
                    <span>12:00 ظ - 2:00 ص</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">الجمعة:</span>
                    <span>2:00 ظ - 2:00 ص</span>
                  </div>
                </div>
                <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-sm text-green-700">✅ مفتوح الآن - نستقبل طلباتكم</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Services and FAQ */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-orange-600">
                  <MessageSquare className="h-5 w-5" />
                  خدماتنا
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="border-l-4 border-orange-500 pl-4">
                  <h3 className="font-bold text-lg">🚚 خدمة التوصيل</h3>
                  <p className="text-gray-600">توصيل سريع لجميع أنحاء القاهرة والجيزة</p>
                </div>
                <div className="border-l-4 border-orange-500 pl-4">
                  <h3 className="font-bold text-lg">🏪 الاستلام من الفرع</h3>
                  <p className="text-gray-600">احجز واستلم طلبك جاهزاً</p>
                </div>
                <div className="border-l-4 border-orange-500 pl-4">
                  <h3 className="font-bold text-lg">🚗 خدمة السيارة</h3>
                  <p className="text-gray-600">استلم طلبك دون النزول من السيارة</p>
                </div>
                <div className="border-l-4 border-orange-500 pl-4">
                  <h3 className="font-bold text-lg">🪑 حجز الطاولات</h3>
                  <p className="text-gray-600">احجز طاولتك مسبقاً لضمان المكان</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-orange-600">أسئلة شائعة</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-bold mb-2">كم يستغرق التوصيل؟</h4>
                  <p className="text-gray-600 text-sm">عادة 30-45 دقيقة حسب المنطقة والازدحام</p>
                </div>
                <div>
                  <h4 className="font-bold mb-2">هل يمكن الدفع عند الاستلام؟</h4>
                  <p className="text-gray-600 text-sm">نعم، نقبل الدفع نقداً أو بالكارت عند التسليم</p>
                </div>
                <div>
                  <h4 className="font-bold mb-2">هل تقدمون وجبات نباتية؟</h4>
                  <p className="text-gray-600 text-sm">نعم، لدينا خيارات متنوعة من السلطات والمقبلات النباتية</p>
                </div>
                <div>
                  <h4 className="font-bold mb-2">كيف يمكنني تتبع طلبي؟</h4>
                  <p className="text-gray-600 text-sm">يمكنك تتبع طلبك من خلال رقم الطلب في صفحة "تتبع الطلب"</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-orange-600 to-red-600 text-white">
              <CardHeader>
                <CardTitle>طلب سريع</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-4">للطلب السريع أو الاستفسارات العاجلة، اتصل بنا مباشرة</p>
                <a
                  href="tel:+201122093323"
                  className="bg-white text-orange-600 px-6 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors inline-block"
                >
                  📞 01122093323
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
