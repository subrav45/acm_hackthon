import { useState } from "react";
import Navbar from "../components/Navbar";
import LoginModal from "../components/LoginModel"; // keep your filename
import { MapPin, BarChart3, Shield, Users } from "lucide-react";
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer } from "recharts";
import Footer from "../components/Footer";
const riskData = [
  { area: "Ward A", risk: 78 },
  { area: "Ward B", risk: 52 },
  { area: "Ward C", risk: 91 },
  { area: "Ward D", risk: 34 },
  { area: "Ward E", risk: 67 },
];

export default function Landing() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* NAVBAR */}
      <Navbar onLoginClick={() => setOpen(true)} />

      {/* LOGIN MODAL */}
      <LoginModal open={open} onClose={() => setOpen(false)} />

      {/* MAIN LANDING CONTENT */}
      <main className="bg-slate-50">
        <section className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-16">

          {/* LEFT CONTENT */}
          <div>
            <span className="inline-block mb-4 px-4 py-1 rounded-full bg-indigo-100 text-indigo-700 text-sm font-medium">
              Predictive Labour Protection
            </span>

            <h1 className="text-5xl font-bold text-slate-900 leading-tight">
              Detect Hidden Labour Exploitation
              <span className="block text-indigo-600">
                Before Complaints
              </span>
            </h1>

            <p className="mt-6 text-lg text-slate-600 max-w-xl">
              Ghost Workers identifies high-risk locations using indirect
              environmental signals to help authorities prioritize inspections
              before exploitation escalates.
            </p>

            {/* FEATURES */}
            <div className="grid grid-cols-2 gap-4 mt-10">
              <Feature icon={<MapPin />} text="Risk Heatmaps" />
              <Feature icon={<BarChart3 />} text="Anomaly Detection" />
              <Feature icon={<Shield />} text="Privacy-First AI" />
              <Feature icon={<Users />} text="Role-Based Access" />
            </div>
          </div>

          {/* RIGHT PANEL */}
          <div className="rounded-3xl p-10 bg-gradient-to-br from-indigo-700 via-indigo-800 to-violet-800 text-white shadow-2xl">
            <h2 className="text-2xl font-semibold mb-6">
              Why This Matters
            </h2>

            <ul className="space-y-4 text-indigo-100">
              <li>• Victims cannot safely report abuse</li>
              <li>• Exploitation happens inside homes</li>
              <li>• Complaints arrive too late</li>
              <li>• Inspections need prioritization</li>
            </ul>

            <div className="mt-10 bg-white/10 rounded-xl p-4">
              <h3 className="text-sm font-medium mb-3">
                Simulated Risk Distribution
              </h3>

              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={riskData}>
                  <XAxis dataKey="area" stroke="#c7d2fe" />
                  <Tooltip />
                  <Bar dataKey="risk" fill="#c7d2fe" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

        </section>
      </main>
      <Footer />
      
    </>
  );
}

function Feature({ icon, text }) {
  return (
    <div className="flex items-center gap-3 bg-white p-4 rounded-xl shadow-sm">
      <div className="text-indigo-600">{icon}</div>
      <span className="font-medium text-slate-700">{text}</span>
    </div>
  );
}