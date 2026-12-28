import { mockDistributions, mockProducts, mockReceives, mockRequisitions } from "../lib/mock-data";


export default function DashboardPage() {
  const stats = [
    { label: "Total Products", value: mockProducts.length },
    { label: "Pending Requisitions", value: mockRequisitions.filter((r) => r.status === "Pending").length },
    { label: "GRN Receives", value: mockReceives.length },
    { label: "Dispatches", value: mockDistributions.length },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Dashboard Overview</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-white p-5 rounded-xl border border-slate-200">
            <p className="text-sm text-slate-500">{s.label}</p>
            <p className="text-3xl font-bold text-slate-900 mt-1">{s.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
