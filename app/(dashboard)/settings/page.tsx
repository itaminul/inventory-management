export default function SettingsPage() {
  return (
    <div className="max-w-xl bg-white p-6 rounded-xl border border-slate-200 space-y-3">
      <h1 className="text-2xl font-bold text-slate-900">System Settings</h1>
      <p className="text-sm text-slate-600">
        Logged in as static <strong>admin</strong> user. Configure warehouse defaults, units of measure, and low-stock alert thresholds here.
      </p>
    </div>
  );
}
