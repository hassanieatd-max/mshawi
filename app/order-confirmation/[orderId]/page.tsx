import { Suspense } from "react"
import { createClient } from "@/lib/supabase/server"
import OrderConfirmationClient from "@/components/order-confirmation-client"
import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { notFound } from "next/navigation"

async function getOrderDetails(orderId: string) {
  const supabase = await createClient()

  const { data: order, error } = await supabase
    .from("orders")
    .select(`
      *,
      order_items (
        *,
        menu_items (
          name,
          name_ar,
          image_url
        )
      )
    `)
    .eq("id", orderId)
    .single()

  if (error || !order) {
    return null
  }

  return order
}

function OrderConfirmationSkeleton() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-red-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <Card>
            <CardContent className="p-8 text-center">
              <Skeleton className="w-16 h-16 rounded-full mx-auto mb-4" />
              <Skeleton className="h-8 w-64 mx-auto mb-2" />
              <Skeleton className="h-4 w-48 mx-auto mb-8" />

              <div className="space-y-4">
                <Skeleton className="h-6 w-full" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-2/3" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default async function OrderConfirmationPage({
  params,
}: {
  params: Promise<{ orderId: string }>
}) {
  const { orderId } = await params

  return (
    <Suspense fallback={<OrderConfirmationSkeleton />}>
      <OrderConfirmationContent orderId={orderId} />
    </Suspense>
  )
}

async function OrderConfirmationContent({ orderId }: { orderId: string }) {
  const order = await getOrderDetails(orderId)

  if (!order) {
    notFound()
  }

  return <OrderConfirmationClient order={order} />
}
