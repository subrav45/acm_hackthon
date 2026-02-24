import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = (role) => {
    // dummy auth
    localStorage.setItem("role", role);
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 px-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">

        {/* Title */}
        <h1 className="text-2xl font-bold text-slate-900 text-center">
          Ghost Workers
        </h1>
        <p className="text-sm text-slate-500 text-center mt-1">
          Risk-based labour exploitation detection system
        </p>

        {/* Divider */}
        <div className="h-px bg-slate-200 my-6" />

        {/* Login Buttons */}
        <div className="space-y-4">
          <button
            onClick={() => handleLogin("admin")}
            className="w-full bg-slate-900 text-white py-3 rounded-md hover:bg-slate-800 transition"
          >
            Login as Labour Dept Admin
          </button>

          <button
            onClick={() => handleLogin("inspector")}
            className="w-full bg-blue-600 text-white py-3 rounded-md hover:bg-blue-500 transition"
          >
            Login as Field Inspector
          </button>

          <button
            onClick={() => handleLogin("ngo")}
            className="w-full bg-emerald-600 text-white py-3 rounded-md hover:bg-emerald-500 transition"
          >
            Login as NGO Analyst
          </button>
        </div>

        {/* Footer Text */}
        <p className="text-xs text-slate-400 text-center mt-6">
          Demo authentication · No real user data stored
        </p>
      </div>
    </div>
  );
}