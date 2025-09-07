"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, Clock, Users, Phone, User, MessageSquare } from "lucide-react"
import { createBrowserClient } from "@supabase/ssr"

export function ReservationClient() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
    time: "",
    guests: "",
    notes: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  )

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const { error } = await supabase.from("reservations").insert([
        {
          customer_name: formData.name,
          customer_phone: formData.phone,
          customer_email: formData.email,
          reservation_date: formData.date,
          reservation_time: formData.time,
          number_of_guests: Number.parseInt(formData.guests),
          notes: formData.notes,
          status: "pending",
        },
      ])

      if (error) throw error

      setSubmitted(true)
    } catch (error) {
      console.error("Error creating reservation:", error)
      alert("حدث خطأ في إرسال الحجز. يرجى المحاولة مرة أخرى.")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 py-12">
        <div className="max-w-2xl mx-auto px-4">
          <Card className="text-center">
            <CardHeader>
              <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <Calendar className="h-8 w-8 text-green-600" />
              </div>
              <CardTitle className="text-2xl text-green-600">تم تأكيد الحجز!</CardTitle>
              <CardDescription>شكراً لك! تم استلام طلب الحجز وسيتم التواصل معك قريباً لتأكيد التفاصيل.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={() => (window.location.href = "/")} className="bg-orange-600 hover:bg-orange-700">
                العودة للرئيسية
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">حجز طاولة</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            احجز طاولتك الآن واستمتع بأشهى المشاوي في أجواء مميزة
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Reservation Form */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-orange-600" />
                تفاصيل الحجز
              </CardTitle>
              <CardDescription>املأ النموذج أدناه وسيتم التواصل معك لتأكيد الحجز</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name" className="flex items-center gap-2">
                      <User className="h-4 w-4" />
                      الاسم الكامل
                    </Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone" className="flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      رقم الهاتف
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                      className="mt-1"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="email">البريد الإلكتروني (اختياري)</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="mt-1"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="date" className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      تاريخ الحجز
                    </Label>
                    <Input
                      id="date"
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      required
                      className="mt-1"
                      min={new Date().toISOString().split("T")[0]}
                    />
                  </div>
                  <div>
                    <Label htmlFor="time" className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      وقت الحجز
                    </Label>
                    <Select onValueChange={(value) => setFormData({ ...formData, time: value })}>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="اختر الوقت" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="12:00">12:00 ظهراً</SelectItem>
                        <SelectItem value="13:00">1:00 ظهراً</SelectItem>
                        <SelectItem value="14:00">2:00 ظهراً</SelectItem>
                        <SelectItem value="15:00">3:00 عصراً</SelectItem>
                        <SelectItem value="16:00">4:00 عصراً</SelectItem>
                        <SelectItem value="17:00">5:00 مساءً</SelectItem>
                        <SelectItem value="18:00">6:00 مساءً</SelectItem>
                        <SelectItem value="19:00">7:00 مساءً</SelectItem>
                        <SelectItem value="20:00">8:00 مساءً</SelectItem>
                        <SelectItem value="21:00">9:00 مساءً</SelectItem>
                        <SelectItem value="22:00">10:00 مساءً</SelectItem>
                        <SelectItem value="23:00">11:00 مساءً</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="guests" className="flex items-center gap-2">
                    <Users className="h-4 w-4" />
                    عدد الأشخاص
                  </Label>
                  <Select onValueChange={(value) => setFormData({ ...formData, guests: value })}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="اختر عدد الأشخاص" />
                    </SelectTrigger>
                    <SelectContent>
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                        <SelectItem key={num} value={num.toString()}>
                          {num} {num === 1 ? "شخص" : "أشخاص"}
                        </SelectItem>
                      ))}
                      <SelectItem value="10+">أكثر من 10 أشخاص</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="notes" className="flex items-center gap-2">
                    <MessageSquare className="h-4 w-4" />
                    ملاحظات إضافية (اختياري)
                  </Label>
                  <Textarea
                    id="notes"
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="أي طلبات خاصة أو ملاحظات..."
                    className="mt-1"
                  />
                </div>

                <Button type="submit" className="w-full bg-orange-600 hover:bg-orange-700" disabled={isSubmitting}>
                  {isSubmitting ? "جاري الإرسال..." : "تأكيد الحجز"}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Restaurant Info */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-orange-600">معلومات المطعم</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-orange-600" />
                  <div>
                    <p className="font-medium">ساعات العمل</p>
                    <p className="text-gray-600">يومياً: 12:00 ظهراً - 2:00 صباحاً</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-orange-600" />
                  <div>
                    <p className="font-medium">للحجز والاستفسار</p>
                    <p className="text-gray-600">01122093323</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Users className="h-5 w-5 text-orange-600" />
                  <div>
                    <p className="font-medium">سعة المطعم</p>
                    <p className="text-gray-600">يستوعب حتى 100 شخص</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-orange-600">سياسة الحجز</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-gray-600">
                <p>• يتم تأكيد الحجز خلال ساعة من الطلب</p>
                <p>• يمكن إلغاء الحجز قبل 2 ساعة من الموعد</p>
                <p>• للمجموعات الكبيرة (أكثر من 10 أشخاص) يرجى الاتصال مباشرة</p>
                <p>• يتم الاحتفاظ بالطاولة لمدة 15 دقيقة بعد الموعد المحدد</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
