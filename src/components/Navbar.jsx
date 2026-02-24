import { ShieldCheck, LogIn } from "lucide-react";

export default function Navbar({ onLoginClick }) {
  return (
    <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Brand */}
        <div className="flex items-center gap-2">
          <div className="bg-gradient-to-br from-indigo-600 to-violet-600 p-2 rounded-lg text-white">
            <ShieldCheck size={18} />
          </div>
          <span className="font-semibold text-slate-900 text-lg">
            Ghost Workers
          </span>
        </div>

        {/* Login Button */}
        <button
          onClick={onLoginClick}
          className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-violet-600 text-white px-5 py-2 rounded-lg shadow hover:opacity-90 transition"
        >
          <LogIn size={16} />
          Demo Login
        </button>
      </div>
    </nav>
  );
}