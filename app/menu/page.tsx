import { Suspense } from "react"
import { createClient } from "@/lib/supabase/server"
import MenuClient from "@/components/menu-client"
import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

async function getMenuData() {
  const supabase = await createClient()

  // Get categories
  const { data: categories, error: categoriesError } = await supabase
    .from("categories")
    .select("*")
    .eq("is_active", true)
    .order("sort_order")

  if (categoriesError) {
    console.error("Error fetching categories:", categoriesError)
    return { categories: [], menuItems: [] }
  }

  // Get menu items with category information
  const { data: menuItems, error: itemsError } = await supabase
    .from("menu_items")
    .select(`
      *,
      categories (
        id,
        name,
        name_ar
      )
    `)
    .eq("is_available", true)
    .order("name")

  if (itemsError) {
    console.error("Error fetching menu items:", itemsError)
    return { categories: categories || [], menuItems: [] }
  }

  return { categories: categories || [], menuItems: menuItems || [] }
}

function MenuSkeleton() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-red-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <Skeleton className="h-8 w-48 mb-4" />
          <Skeleton className="h-4 w-96" />
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-10 w-24" />
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array.from({ length: 12 }).map((_, i) => (
            <Card key={i} className="overflow-hidden">
              <Skeleton className="aspect-video w-full" />
              <CardContent className="p-4">
                <Skeleton className="h-6 w-3/4 mb-2" />
                <Skeleton className="h-4 w-full mb-2" />
                <Skeleton className="h-4 w-2/3 mb-4" />
                <div className="flex justify-between items-center">
                  <Skeleton className="h-6 w-20" />
                  <Skeleton className="h-9 w-24" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}

export default async function MenuPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; category?: string }>
}) {
  const params = await searchParams

  return (
    <Suspense fallback={<MenuSkeleton />}>
      <MenuPageContent service={params.service} category={params.category} />
    </Suspense>
  )
}

async function MenuPageContent({
  service,
  category,
}: {
  service?: string
  category?: string
}) {
  const { categories, menuItems } = await getMenuData()

  return (
    <MenuClient categories={categories} menuItems={menuItems} initialService={service} initialCategory={category} />
  )
}
