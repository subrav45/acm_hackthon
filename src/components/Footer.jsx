import { ShieldCheck, MapPin, Mail, Github } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="bg-indigo-600 p-2 rounded-lg text-white">
              <ShieldCheck size={18} />
            </div>
            <span className="text-lg font-semibold text-white">
              Ghost Workers
            </span>
          </div>
          <p className="text-sm text-slate-400">
            AI-powered inspection prioritization system designed to detect
            hidden labour exploitation using indirect environmental signals.
          </p>
        </div>

        {/* Project */}
        <div>
          <h4 className="text-white font-semibold mb-3">
            Project
          </h4>
          <ul className="space-y-2 text-sm">
            <li>Predictive Risk Detection</li>
            <li>Privacy-First Design</li>
            <li>Role-Based Access</li>
            <li>Explainable AI</li>
          </ul>
        </div>

        {/* Ethics */}
        <div>
          <h4 className="text-white font-semibold mb-3">
            Ethics & Safety
          </h4>
          <ul className="space-y-2 text-sm">
            <li>No personal data tracking</li>
            <li>No surveillance of individuals</li>
            <li>Human verification required</li>
            <li>Bias-aware modelling</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-semibold mb-3">
            Demo & Contact
          </h4>
          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-2">
              <MapPin size={14} />
              <span>National Hackathon Prototype</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail size={14} />
              <span>team.ghostworkers@demo.ai</span>
            </div>
            <div className="flex items-center gap-2">
              <Github size={14} />
              <span>Prototype Repository</span>
            </div>
          </div>
        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-slate-700 text-center text-xs text-slate-400 py-4">
        © 2026 Ghost Workers · Prototype for educational & demonstration purposes only
      </div>
    </footer>
  );
}