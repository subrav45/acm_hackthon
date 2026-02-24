import { Building2, AlertTriangle, Eye, ClipboardList } from "lucide-react";

export default function StatCards() {
  const stats = [
    {
      label: "Buildings Analyzed",
      value: 1248,
      icon: <Building2 />,
      color: "indigo",
    },
    {
      label: "High Risk Zones",
      value: 96,
      icon: <AlertTriangle />,
      color: "red",
    },
    {
      label: "Under Monitoring",
      value: 312,
      icon: <Eye />,
      color: "amber",
    },
    {
      label: "Inspections Suggested",
      value: 48,
      icon: <ClipboardList />,
      color: "emerald",
    },
  ];

  const colors = {
    indigo: "bg-indigo-100 text-indigo-700",
    red: "bg-red-100 text-red-700",
    amber: "bg-amber-100 text-amber-700",
    emerald: "bg-emerald-100 text-emerald-700",
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
      {stats.map((s) => (
        <div
          key={s.label}
          className="bg-white rounded-xl shadow-sm p-6 flex items-center justify-between"
        >
          <div>
            <p className="text-sm text-slate-500">{s.label}</p>
            <h3 className="text-3xl font-bold text-slate-900 mt-1">
              {s.value}
            </h3>
          </div>
          <div className={`p-3 rounded-lg ${colors[s.color]}`}>
            {s.icon}
          </div>
        </div>
      ))}
    </div>
  );
}