import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer } from "recharts";
import buildings from "../data/buildings.json";

export default function Charts() {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6 h-full">
      <h3 className="text-lg font-semibold text-slate-900 mb-4">
        Risk Distribution by Building
      </h3>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={buildings}>
          <XAxis dataKey="building_id" />
          <Tooltip />
          <Bar dataKey="risk_score" fill="#6366f1" />
        </BarChart>
      </ResponsiveContainer>

      <p className="text-xs text-slate-400 mt-4">
        Simulated anomaly risk scores derived from indirect signals
      </p>
    </div>
  );
}