// src/app/(dashboard)/requisitions/page.tsx
import { mockRequisitions } from "@/app/lib/mock-data";
import Link from "next/link";


export default function RequisitionsPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-slate-900">Stock Requisitions</h1>
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
            <tr>
              <th className="p-3">Req ID</th>
              <th className="p-3">Department</th>
              <th className="p-3">Requested By</th>
              <th className="p-3">Date</th>
              <th className="p-3">Status</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {mockRequisitions.map((req) => (
              <tr key={req.id}>
                <td className="p-3 font-mono">{req.id}</td>
                <td className="p-3">{req.department}</td>
                <td className="p-3">{req.requestedBy}</td>
                <td className="p-3">{req.date}</td>
                <td className="p-3">{req.status}</td>
                <td className="p-3">
                  <Link href={`/requisitions/${req.id}`} className="text-blue-600 hover:underline">
                    Review
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
