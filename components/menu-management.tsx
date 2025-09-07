"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { createClient } from "@/lib/supabase/client"
import { Plus, Edit, Trash2, RefreshCw } from "lucide-react"

interface MenuItem {
  id: string
  name: string
  name_ar: string
  description?: string
  description_ar?: string
  price: number
  category_id: string
  is_available: boolean
  is_featured: boolean
  preparation_time: number
  spice_level: number
  categories?: {
    name_ar: string
  }
}

interface Category {
  id: string
  name: string
  name_ar: string
}

export default function MenuManagement() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    name_ar: "",
    description: "",
    description_ar: "",
    price: "",
    category_id: "",
    is_available: true,
    is_featured: false,
    preparation_time: "15",
    spice_level: "0",
  })

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    setLoading(true)
    const supabase = createClient()

    // Fetch menu items
    const { data: items, error: itemsError } = await supabase
      .from("menu_items")
      .select(`
        *,
        categories (
          name_ar
        )
      `)
      .order("name_ar")

    // Fetch categories
    const { data: cats, error: catsError } = await supabase.from("categories").select("*").order("sort_order")

    if (itemsError) {
      console.error("Error fetching menu items:", itemsError)
    } else {
      setMenuItems(items || [])
    }

    if (catsError) {
      console.error("Error fetching categories:", catsError)
    } else {
      setCategories(cats || [])
    }

    setLoading(false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const supabase = createClient()

    const itemData = {
      name: formData.name,
      name_ar: formData.name_ar,
      description: formData.description || null,
      description_ar: formData.description_ar || null,
      price: Number.parseFloat(formData.price),
      category_id: formData.category_id,
      is_available: formData.is_available,
      is_featured: formData.is_featured,
      preparation_time: Number.parseInt(formData.preparation_time),
      spice_level: Number.parseInt(formData.spice_level),
    }

    let error

    if (editingItem) {
      const { error: updateError } = await supabase.from("menu_items").update(itemData).eq("id", editingItem.id)
      error = updateError
    } else {
      const { error: insertError } = await supabase.from("menu_items").insert(itemData)
      error = insertError
    }

    if (error) {
      console.error("Error saving menu item:", error)
      alert("حدث خطأ في حفظ الطبق")
    } else {
      fetchData()
      setIsDialogOpen(false)
      resetForm()
      alert(editingItem ? "تم تحديث الطبق بنجاح" : "تم إضافة الطبق بنجاح")
    }
  }

  const handleEdit = (item: MenuItem) => {
    setEditingItem(item)
    setFormData({
      name: item.name,
      name_ar: item.name_ar,
      description: item.description || "",
      description_ar: item.description_ar || "",
      price: item.price.toString(),
      category_id: item.category_id,
      is_available: item.is_available,
      is_featured: item.is_featured,
      preparation_time: item.preparation_time.toString(),
      spice_level: item.spice_level.toString(),
    })
    setIsDialogOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm("هل أنت متأكد من حذف هذا الطبق؟")) return

    const supabase = createClient()
    const { error } = await supabase.from("menu_items").delete().eq("id", id)

    if (error) {
      console.error("Error deleting menu item:", error)
      alert("حدث خطأ في حذف الطبق")
    } else {
      fetchData()
      alert("تم حذف الطبق بنجاح")
    }
  }

  const resetForm = () => {
    setFormData({
      name: "",
      name_ar: "",
      description: "",
      description_ar: "",
      price: "",
      category_id: "",
      is_available: true,
      is_featured: false,
      preparation_time: "15",
      spice_level: "0",
    })
    setEditingItem(null)
  }

  const handleDialogClose = () => {
    setIsDialogOpen(false)
    resetForm()
  }

  if (loading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-center">
            <RefreshCw className="w-6 h-6 animate-spin mr-2" />
            جاري تحميل المنيو...
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>إدارة المنيو</CardTitle>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-orange-500 hover:bg-orange-600">
                  <Plus className="w-4 h-4 mr-2" />
                  إضافة طبق جديد
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>{editingItem ? "تعديل الطبق" : "إضافة طبق جديد"}</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name_ar">اسم الطبق (عربي) *</Label>
                      <Input
                        id="name_ar"
                        value={formData.name_ar}
                        onChange={(e) => setFormData((prev) => ({ ...prev, name_ar: e.target.value }))}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="name">اسم الطبق (إنجليزي) *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="description_ar">الوصف (عربي)</Label>
                      <Textarea
                        id="description_ar"
                        value={formData.description_ar}
                        onChange={(e) => setFormData((prev) => ({ ...prev, description_ar: e.target.value }))}
                        rows={3}
                      />
                    </div>
                    <div>
                      <Label htmlFor="description">الوصف (إنجليزي)</Label>
                      <Textarea
                        id="description"
                        value={formData.description}
                        onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                        rows={3}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="price">السعر (ريال) *</Label>
                      <Input
                        id="price"
                        type="number"
                        step="0.01"
                        value={formData.price}
                        onChange={(e) => setFormData((prev) => ({ ...prev, price: e.target.value }))}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="preparation_time">وقت التحضير (دقيقة)</Label>
                      <Input
                        id="preparation_time"
                        type="number"
                        value={formData.preparation_time}
                        onChange={(e) => setFormData((prev) => ({ ...prev, preparation_time: e.target.value }))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="spice_level">مستوى الحرارة (0-5)</Label>
                      <Select
                        value={formData.spice_level}
                        onValueChange={(value) => setFormData((prev) => ({ ...prev, spice_level: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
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

                  <div>
                    <Label htmlFor="category_id">الفئة *</Label>
                    <Select
                      value={formData.category_id}
                      onValueChange={(value) => setFormData((prev) => ({ ...prev, category_id: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="اختر الفئة" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category.id} value={category.id}>
                            {category.name_ar}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex gap-6">
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <Switch
                        id="is_available"
                        checked={formData.is_available}
                        onCheckedChange={(checked) => setFormData((prev) => ({ ...prev, is_available: checked }))}
                      />
                      <Label htmlFor="is_available">متوفر</Label>
                    </div>
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <Switch
                        id="is_featured"
                        checked={formData.is_featured}
                        onCheckedChange={(checked) => setFormData((prev) => ({ ...prev, is_featured: checked }))}
                      />
                      <Label htmlFor="is_featured">مميز</Label>
                    </div>
                  </div>

                  <div className="flex gap-4 pt-4">
                    <Button type="submit" className="bg-orange-500 hover:bg-orange-600">
                      {editingItem ? "تحديث" : "إضافة"}
                    </Button>
                    <Button type="button" variant="outline" onClick={handleDialogClose}>
                      إلغاء
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <div className="border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>اسم الطبق</TableHead>
                  <TableHead>الفئة</TableHead>
                  <TableHead>السعر</TableHead>
                  <TableHead>الحالة</TableHead>
                  <TableHead>مميز</TableHead>
                  <TableHead>الإجراءات</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {menuItems.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{item.name_ar}</div>
                        <div className="text-sm text-gray-600">{item.name}</div>
                      </div>
                    </TableCell>
                    <TableCell>{item.categories?.name_ar}</TableCell>
                    <TableCell className="font-medium">{item.price} ريال</TableCell>
                    <TableCell>
                      <span
                        className={`px-2 py-1 rounded-full text-xs ${
                          item.is_available ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                        }`}
                      >
                        {item.is_available ? "متوفر" : "غير متوفر"}
                      </span>
                    </TableCell>
                    <TableCell>
                      {item.is_featured && (
                        <span className="px-2 py-1 rounded-full text-xs bg-orange-100 text-orange-800">مميز</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" onClick={() => handleEdit(item)}>
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleDelete(item.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
