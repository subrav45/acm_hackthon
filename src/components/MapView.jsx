import buildings from "../data/buildings.json";

export default function MapView() {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h3 className="text-lg font-semibold text-slate-900 mb-4">
        Risk Heatmap (Simulated)
      </h3>

      <div className="space-y-3 max-h-[360px] overflow-y-auto">
        {buildings.map((b) => (
          <div
            key={b.building_id}
            className="flex items-center justify-between p-3 rounded-lg border"
          >
            <div>
              <p className="font-medium text-slate-800">
                {b.building_id}
              </p>
              <p className="text-xs text-slate-500">
                {b.zone} Area
              </p>
            </div>

            <span
              className={`px-3 py-1 rounded-full text-sm font-medium ${
                b.risk_score > 70
                  ? "bg-red-100 text-red-700"
                  : b.risk_score > 40
                  ? "bg-amber-100 text-amber-700"
                  : "bg-emerald-100 text-emerald-700"
              }`}
            >
              {b.risk_score}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}