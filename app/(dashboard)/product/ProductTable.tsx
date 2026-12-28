"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { createColumnHelper } from "@tanstack/react-table";
import { Product } from "@/app/lib/types";
import { fetchList } from "@/app/lib/api";
import QueryDataTable, {
  sharedTableFeatures,
} from "@/components/ui/QueryDataTable";
import ProductModalContent, { ModalMode } from "./ProductModalContent";
import GlobalModal from "@/components/ui/GlobalModal";

const columnHelper = createColumnHelper<typeof sharedTableFeatures, Product>();

export default function ProductTable() {

  const [modalMode, setModalMode] = useState<ModalMode | null>(null)
  const [selectedProduct, setSelectedProduct] = useState<Product | null> (null)
  const openModal = (mode: ModalMode, product: Product | null = null) => {
    setSelectedProduct(product)
    setModalMode(mode)
  }

  const closeModal = () => {
    setModalMode(null)
    setSelectedProduct(null)
  }

  const columns = useMemo(
    () =>
      columnHelper.columns([
        columnHelper.accessor("product_code", { header: "Code" }),
        columnHelper.accessor("product_name", { header: "Product Name" }),
        columnHelper.accessor("product_price", {
          header: "Price",
          cell: (info) =>
            info.getValue() !== undefined ? `$${info.getValue()}` : "—",
        }),
        columnHelper.accessor((row) => row.customer?.name ?? "—", {
          id: "customer",
          header: "Customer",
        }),
        columnHelper.display({
          id: "actions",
          header: "Action",
            cell: (info) => {
            const product = info.row.original;
            return (
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => openModal("view", product)}
                  className="text-slate-600 hover:text-slate-900 font-medium"
                >
                  View
                </button>
                <button
                  type="button"
                  onClick={() => openModal("edit", product)}
                  className="text-blue-600 hover:underline font-medium"
                >
                  Edit
                </button>
              </div>
            );
          },
        }),
      ]),
    []
  );
  const modalTitle =
    modalMode === "create"
      ? "Add New Product"
      : modalMode === "edit"
      ? `Edit Product (${selectedProduct?.product_code ?? ""})`
      : `Product Details (${selectedProduct?.product_code ?? ""})`;
      
  return (
 <div className="space-y-4">
      {/* Page Header with + Add Product trigger */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Products</h1>
        <button
          type="button"
          onClick={() => openModal("create")}
          className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700"
        >
          + Add Product
        </button>
      </div>

      {/* Data Table */}
      <QueryDataTable<Product>
        queryKey={["products"]}
        queryFn={() => fetchList<Product>("/product/")}
        columns={columns}
        searchPlaceholder="Search products..."
      />

      {/* Global Modal */}
      <GlobalModal
        isOpen={modalMode !== null}
        onClose={closeModal}
        title={modalTitle}
        size="lg"
      >
        {modalMode && (
          <ProductModalContent
            mode={modalMode}
            product={selectedProduct}
            onClose={closeModal}
            onSwitchToEdit={() => setModalMode("edit")}
          />
        )}
      </GlobalModal>
    </div>


  );
}
