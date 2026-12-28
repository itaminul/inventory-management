"use client";

import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Product } from "@/app/lib/types";
import { createItem, updateItem } from "@/app/lib/api";

export type ModalMode = "create" | "edit" | "view";

interface ProductModalContentProps {
  mode: ModalMode;
  product?: Product | null;
  onClose: () => void;
  onSwitchToEdit?: () => void;
}

export default function ProductModalContent({
  mode,
  product,
  onClose,
  onSwitchToEdit,
}: ProductModalContentProps) {
  const queryClient = useQueryClient();

  const [formData, setFormData] = useState<Partial<Product>>({
    product_code: product?.product_code ?? "",
    product_name: product?.product_name ?? "",
    product_description: product?.product_description ?? "",
    product_price: product?.product_price ?? 0,
    manufacturer_date: product?.manufacturer_date
      ? product.manufacturer_date.slice(0, 10)
      : "",
    customer_id: product?.customer_id ?? undefined,
  });

  const saveMutation = useMutation({
    mutationFn: async (payload: Partial<Product>) => {
      if (mode === "edit" && product?.id) {
        return updateItem<Product, Partial<Product>>(
          `/product/${product.id}`,
          payload
        );
      }
      return createItem<Product, Partial<Product>>("/product/", payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      onClose();
    },
  });

  // 1. VIEW MODE
  if (mode === "view" && product) {
    return (
      <div className="space-y-4 text-sm">
        <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-lg border border-slate-200">
          <div>
            <span className="text-xs text-slate-500 block">Product Code</span>
            <span className="font-mono font-medium text-slate-900">
              {product.product_code || "—"}
            </span>
          </div>
          <div>
            <span className="text-xs text-slate-500 block">Product Name</span>
            <span className="font-medium text-slate-900">
              {product.product_name || "—"}
            </span>
          </div>
          <div>
            <span className="text-xs text-slate-500 block">Price</span>
            <span className="text-slate-900">
              {product.product_price !== undefined
                ? `$${product.product_price}`
                : "—"}
            </span>
          </div>
          <div>
            <span className="text-xs text-slate-500 block">Mfg. Date</span>
            <span className="text-slate-900">
              {product.manufacturer_date
                ? new Date(product.manufacturer_date).toLocaleDateString()
                : "—"}
            </span>
          </div>
          <div className="col-span-2">
            <span className="text-xs text-slate-500 block">Customer</span>
            <span className="text-slate-900">
              {product.customer?.name || "—"}
            </span>
          </div>
          <div className="col-span-2">
            <span className="text-xs text-slate-500 block">Description</span>
            <p className="text-slate-700 mt-0.5">
              {product.product_description || "No description provided."}
            </p>
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50"
          >
            Close
          </button>
          {onSwitchToEdit && (
            <button
              type="button"
              onClick={onSwitchToEdit}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Edit Product
            </button>
          )}
        </div>
      </div>
    );
  }

  // 2. CREATE / EDIT FORM MODE
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveMutation.mutate(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-sm">
      {saveMutation.isError && (
        <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-xs">
          {saveMutation.error instanceof Error
            ? saveMutation.error.message
            : "Failed to save product."}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block font-medium text-slate-700 mb-1">
            Product Code
          </label>
          <input
            type="text"
            required
            value={formData.product_code}
            onChange={(e) =>
              setFormData({ ...formData, product_code: e.target.value })
            }
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block font-medium text-slate-700 mb-1">
            Product Name
          </label>
          <input
            type="text"
            required
            value={formData.product_name}
            onChange={(e) =>
              setFormData({ ...formData, product_name: e.target.value })
            }
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block font-medium text-slate-700 mb-1">Price</label>
          <input
            type="number"
            step="0.01"
            value={formData.product_price ?? 0}
            onChange={(e) =>
              setFormData({
                ...formData,
                product_price: parseFloat(e.target.value) || 0,
              })
            }
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block font-medium text-slate-700 mb-1">
            Manufacturer Date
          </label>
          <input
            type="date"
            value={formData.manufacturer_date}
            onChange={(e) =>
              setFormData({ ...formData, manufacturer_date: e.target.value })
            }
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div>
        <label className="block font-medium text-slate-700 mb-1">
          Description
        </label>
        <textarea
          rows={3}
          value={formData.product_description}
          onChange={(e) =>
            setFormData({ ...formData, product_description: e.target.value })
          }
          className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={saveMutation.isPending}
          className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50"
        >
          {saveMutation.isPending
            ? "Saving..."
            : mode === "edit"
            ? "Update Product"
            : "Save Product"}
        </button>
      </div>
    </form>
  );
}
