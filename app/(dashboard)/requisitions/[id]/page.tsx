import { mockRequisitions } from "@/app/lib/mock-data";
import Link from "next/link";

export default async function RequisitionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const req = mockRequisitions.find((r) => r.id === id) ?? mockRequisitions[0];

  return (
    <div className="max-w-xl bg-white p-6 rounded-xl border border-slate-200 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-slate-900">Requisition {req.id}</h1>
        <Link href="/requisitions" className="text-sm text-blue-600 hover:underline">
          ← Back
        </Link>
      </div>
      <p className="text-sm text-slate-600">
        Department: <strong>{req.department}</strong> | Requested by: <strong>{req.requestedBy}</strong>
      </p>
      <p className="text-sm text-slate-600">
        Status: <strong>{req.status}</strong> ({req.itemsCount} line items)
      </p>
    </div>
  );
}
