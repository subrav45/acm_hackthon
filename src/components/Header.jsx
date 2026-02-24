import { useNavigate } from "react-router-dom";
import { ShieldCheck, Map, LogOut, User } from "lucide-react";

export default function Header() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role") || "guest";

  const logout = () => {
    localStorage.removeItem("role");
    navigate("/");
  };

  const roleLabel = {
    admin: "Labour Department Admin",
    inspector: "Field Inspector",
    ngo: "NGO Analyst",
  };

  return (
    <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
      
      {/* Left: Branding */}
      <div className="flex items-center gap-3">
        <div className="bg-slate-900 text-white p-2 rounded-lg">
          <ShieldCheck size={20} />
        </div>
        <div>
          <h1 className="text-lg font-semibold text-slate-900">
            Ghost Workers
          </h1>
          <p className="text-xs text-slate-500">
            Risk-Based Labour Exploitation Detection System
          </p>
        </div>
      </div>

      {/* Center: Navigation */}
      <nav className="hidden md:flex items-center gap-6 text-sm text-slate-600">
        <div className="flex items-center gap-1 hover:text-slate-900 cursor-pointer">
          <Map size={16} />
          <span>Risk Map</span>
        </div>
        <span className="cursor-default text-slate-400">
          Inspection Dashboard
        </span>
      </nav>

      {/* Right: User Info */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-sm text-slate-600">
          <User size={16} />
          <span>{roleLabel[role]}</span>
        </div>

        <button
          onClick={logout}
          className="flex items-center gap-1 text-sm text-red-600 hover:text-red-700"
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </header>
  );
}