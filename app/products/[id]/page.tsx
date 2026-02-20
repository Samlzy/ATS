import { getAllBatchIds } from "@/data/static-api"
import ProductDetailClient from "./product-detail-client"

export async function generateStaticParams() {
  const ids = getAllBatchIds()
  return ids.map((id) => ({ id }))
}

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  return <ProductDetailClient id={params.id} />
}
