import Link from "next/link"
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Twitter } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="text-3xl">🔥</div>
              <span className="text-2xl font-bold text-orange-500">مشاوينا</span>
            </div>
            <p className="text-gray-300 mb-4 leading-relaxed">
              مطعم مشاوينا - وجهتك الأولى لأشهى المشاوي والأطباق المشوية. نقدم لك أفضل اللحوم المشوية بأعلى جودة وأطيب
              مذاق في أجواء مميزة.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                <Facebook className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                <Instagram className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                <Twitter className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-orange-500">روابط سريعة</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-300 hover:text-orange-500 transition-colors">
                  الرئيسية
                </Link>
              </li>
              <li>
                <Link href="/menu" className="text-gray-300 hover:text-orange-500 transition-colors">
                  المنيو
                </Link>
              </li>
              <li>
                <Link href="/reservations" className="text-gray-300 hover:text-orange-500 transition-colors">
                  حجز طاولة
                </Link>
              </li>
              <li>
                <Link href="/track-order" className="text-gray-300 hover:text-orange-500 transition-colors">
                  تتبع الطلب
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-300 hover:text-orange-500 transition-colors">
                  من نحن
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-orange-500">معلومات التواصل</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-orange-500" />
                <span className="text-gray-300">01122093323</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-orange-500" />
                <span className="text-gray-300">info@mashawina.com</span>
              </li>
              <li className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-orange-500" />
                <span className="text-gray-300">القاهرة، مصر</span>
              </li>
              <li className="flex items-center space-x-3">
                <Clock className="h-5 w-5 text-orange-500" />
                <span className="text-gray-300">يومياً: 12:00 ظ - 2:00 ص</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">© 2024 مشاوينا. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  )
}
