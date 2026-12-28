import { mockDistributions } from "@/app/lib/mock-data";


export default function DistributionsPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-slate-900">Stock Distributions</h1>
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
            <tr>
              <th className="p-3">Dispatch ID</th>
              <th className="p-3">Requisition</th>
              <th className="p-3">Issued To</th>
              <th className="p-3">Issued Date</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {mockDistributions.map((dist) => (
              <tr key={dist.id}>
                <td className="p-3 font-mono">{dist.id}</td>
                <td className="p-3">{dist.reqId}</td>
                <td className="p-3">{dist.issuedTo}</td>
                <td className="p-3">{dist.issuedDate}</td>
                <td className="p-3">{dist.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
