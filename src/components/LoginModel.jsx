import { X, ShieldCheck, User, Briefcase } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function LoginModal({ open, onClose }) {
  const navigate = useNavigate();

  if (!open) return null;

  const login = (role) => {
    localStorage.setItem("role", role);
    onClose();
    navigate("/dashboard");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
        
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
        >
          <X size={20} />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-gradient-to-br from-indigo-600 to-violet-600 p-2 rounded-lg text-white">
            <ShieldCheck size={20} />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Demo Access
            </h2>
            <p className="text-sm text-slate-500">
              Select a role to explore the system
            </p>
          </div>
        </div>

        {/* Login Cards */}
        <div className="space-y-4">
          
          <LoginCard
            icon={<Briefcase />}
            title="Labour Dept Admin"
            desc="Full city-level risk overview"
            color="indigo"
            onClick={() => login("admin")}
          />

          <LoginCard
            icon={<User />}
            title="Field Inspector"
            desc="View high-priority inspections"
            color="violet"
            onClick={() => login("inspector")}
          />

          <LoginCard
            icon={<ShieldCheck />}
            title="NGO Analyst"
            desc="Read-only risk insights"
            color="emerald"
            onClick={() => login("ngo")}
          />

        </div>

        <p className="text-xs text-slate-400 text-center mt-6">
          Prototype login · Synthetic data · No real identities
        </p>
      </div>
    </div>
  );
}

function LoginCard({ icon, title, desc, color, onClick }) {
  const colors = {
    indigo: "hover:border-indigo-500 hover:bg-indigo-50",
    violet: "hover:border-violet-500 hover:bg-violet-50",
    emerald: "hover:border-emerald-500 hover:bg-emerald-50",
  };

  return (
    <button
      onClick={onClick}
      className={`w-full text-left border rounded-xl p-4 transition ${colors[color]}`}
    >
      <div className="flex items-center gap-3">
        <div className="text-slate-700">{icon}</div>
        <div>
          <p className="font-medium text-slate-900">{title}</p>
          <p className="text-sm text-slate-500">{desc}</p>
        </div>
      </div>
    </button>
  );
}