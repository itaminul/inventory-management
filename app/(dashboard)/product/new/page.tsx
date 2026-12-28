// src/app/(dashboard)/products/new/page.tsx
"use client";

import { useRouter } from "next/navigation";
import { FormEvent } from "react";

export default function NewProductPage() {
  const router = useRouter();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    alert("Static demo: Product saved!");
    router.push("/products");
  };

  return (
    <div className="max-w-xl bg-white p-6 rounded-xl border border-slate-200">
      <h1 className="text-xl font-bold text-slate-900 mb-4">Add New Product</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Product Name</label>
          <input type="text" required className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">SKU</label>
            <input type="text" required className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Initial Stock</label>
            <input type="number" defaultValue={0} required className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
          </div>
        </div>
        <div className="flex gap-3 pt-2">
          <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium">
            Save Product
          </button>
          <button type="button" onClick={() => router.back()} className="px-4 py-2 border border-slate-300 rounded-lg text-sm">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
