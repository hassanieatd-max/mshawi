import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Award, Users, Clock, Heart } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-orange-600 to-red-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">من نحن</h1>
          <p className="text-xl max-w-3xl mx-auto leading-relaxed">
            مطعم مشاوينا - رحلة طعم لا تُنسى في عالم المشاوي الأصيلة
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">قصتنا</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                بدأت قصة مشاوينا من حلم بسيط: تقديم أشهى المشاوي بأعلى جودة وأطيب مذاق. منذ تأسيسنا، نحن ملتزمون بتقديم
                تجربة طعام استثنائية تجمع بين الأصالة والحداثة.
              </p>
              <p>
                نختار أجود أنواع اللحوم ونتبع أفضل طرق الشواء التقليدية، مع لمسة عصرية تجعل كل وجبة تجربة لا تُنسى.
                فريقنا من الطهاة المهرة يعمل بشغف لضمان وصول كل طبق إليك في أفضل حالاته.
              </p>
              <p>
                في مشاوينا، نؤمن أن الطعام الجيد يجمع الناس ويخلق ذكريات جميلة. لذلك نحرص على توفير أجواء دافئة ومريحة
                تجعل زيارتك معنا تجربة مميزة.
              </p>
            </div>
          </div>
          <div className="relative">
            <img
              src="/mixed-grill-platter-with-lamb-beef-chicken.jpg"
              alt="مشاوي مشاوينا"
              className="rounded-lg shadow-xl w-full h-96 object-cover"
            />
          </div>
        </div>

        {/* Values Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <Card className="text-center">
            <CardHeader>
              <Award className="h-12 w-12 text-orange-600 mx-auto mb-4" />
              <CardTitle className="text-orange-600">الجودة</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">نختار أجود المكونات ونتبع أعلى معايير الجودة في كل ما نقدمه</p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <Users className="h-12 w-12 text-orange-600 mx-auto mb-4" />
              <CardTitle className="text-orange-600">الخدمة</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">فريق محترف ومدرب لتقديم أفضل خدمة وضمان راحة عملائنا</p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <Clock className="h-12 w-12 text-orange-600 mx-auto mb-4" />
              <CardTitle className="text-orange-600">السرعة</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">نحرص على تقديم طلباتك في أسرع وقت دون التنازل عن الجودة</p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <Heart className="h-12 w-12 text-orange-600 mx-auto mb-4" />
              <CardTitle className="text-orange-600">الشغف</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">نعمل بحب وشغف لنقدم لك تجربة طعام لا تُنسى في كل زيارة</p>
            </CardContent>
          </Card>
        </div>

        {/* Team Section */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">فريقنا</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12">
            فريق من المحترفين المتخصصين في فن الشواء والضيافة العربية الأصيلة
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="w-24 h-24 bg-orange-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl">👨‍🍳</span>
                </div>
                <h3 className="font-bold text-lg mb-2">الشيف أحمد</h3>
                <p className="text-gray-600">رئيس الطهاة - خبرة 15 سنة</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 text-center">
                <div className="w-24 h-24 bg-orange-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl">👨‍💼</span>
                </div>
                <h3 className="font-bold text-lg mb-2">محمد حسن</h3>
                <p className="text-gray-600">مدير المطعم</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 text-center">
                <div className="w-24 h-24 bg-orange-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl">👩‍💼</span>
                </div>
                <h3 className="font-bold text-lg mb-2">فاطمة علي</h3>
                <p className="text-gray-600">مديرة خدمة العملاء</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Contact CTA */}
        <div className="bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-lg p-8 text-center">
          <h2 className="text-3xl font-bold mb-4">تواصل معنا</h2>
          <p className="text-xl mb-6">نحن هنا لخدمتك وتقديم أفضل تجربة طعام</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+201122093323"
              className="bg-white text-orange-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              اتصل بنا: 01122093323
            </a>
            <a
              href="/contact"
              className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-orange-600 transition-colors"
            >
              صفحة التواصل
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
