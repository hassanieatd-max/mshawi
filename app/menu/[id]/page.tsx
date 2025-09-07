import { createServerClient } from "@supabase/ssr"
import { cookies } from "next/headers"
import { notFound } from "next/navigation"
import ProductDetailsClient from "@/components/product-details-client"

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

async function getMenuItem(id: string): Promise<MenuItem | null> {
  const cookieStore = cookies()
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value
        },
      },
    },
  )

  const { data, error } = await supabase
    .from("menu_items")
    .select(`
      *,
      category:categories(name, name_ar)
    `)
    .eq("id", id)
    .single()

  if (error || !data) {
    return null
  }

  return data as MenuItem
}

export default async function ProductDetailsPage({ params }: { params: { id: string } }) {
  const menuItem = await getMenuItem(params.id)

  if (!menuItem) {
    notFound()
  }

  return <ProductDetailsClient menuItem={menuItem} />
}
