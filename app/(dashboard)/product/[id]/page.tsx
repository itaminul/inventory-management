// src/app/(dashboard)/products/[id]/page.tsx
import { mockProducts } from "@/app/lib/mock-data";
import Link from "next/link";


export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = mockProducts.find((p) => p.id === id) ?? mockProducts[0];

  return (
    <div className="max-w-xl bg-white p-6 rounded-xl border border-slate-200 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-slate-900">{product.name}</h1>
        <Link href="/products" className="text-sm text-blue-600 hover:underline">
          ← Back to Products
        </Link>
      </div>
      <dl className="grid grid-cols-2 gap-3 text-sm">
        <div>
          <dt className="text-slate-500">Product ID</dt>
          <dd className="font-medium">{product.id}</dd>
        </div>
        <div>
          <dt className="text-slate-500">SKU</dt>
          <dd className="font-mono">{product.sku}</dd>
        </div>
        <div>
          <dt className="text-slate-500">Category</dt>
          <dd className="font-medium">{product.category}</dd>
        </div>
        <div>
          <dt className="text-slate-500">Current Stock</dt>
          <dd className="font-medium">{product.stock} {product.unit}</dd>
        </div>
      </dl>
    </div>
  );
}
