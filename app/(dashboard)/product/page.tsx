export const instant = false;
import Link from "next/link";
import ProductTable from "./ProductTable";

export default async function ProductsPage() {
  return (
    <div className="space-y-4">
     <ProductTable />
    </div>
  );
}
