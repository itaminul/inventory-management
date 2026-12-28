import { mockReceives } from "@/app/lib/mock-data";


export default function ReceivesPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-slate-900">Stock Receives (GRN)</h1>
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
            <tr>
              <th className="p-3">GRN No.</th>
              <th className="p-3">Supplier</th>
              <th className="p-3">PO Reference</th>
              <th className="p-3">Received Date</th>
              <th className="p-3">Total Units</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {mockReceives.map((grn) => (
              <tr key={grn.id}>
                <td className="p-3 font-mono">{grn.id}</td>
                <td className="p-3">{grn.supplier}</td>
                <td className="p-3">{grn.poNumber}</td>
                <td className="p-3">{grn.receivedDate}</td>
                <td className="p-3">{grn.totalItems}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
