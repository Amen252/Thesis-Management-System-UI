import { ArrowRight, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";

export default function CTA() {
  return (
    <section className="relative overflow-hidden">
      
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-700 via-emerald-600 to-green-500" />

      {/* Decorative Shape */}
      <div className="absolute -right-32 -top-32 w-[400px] h-[400px] bg-white/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 py-28">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

          {/* LEFT: MESSAGE */}
          <div>
            <h2 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
              Thesis Management,
              <br />
              <span className="text-emerald-200">
                Re-engineered
              </span>
            </h2>

            <p className="mt-6 text-lg text-emerald-50 max-w-xl">
              A centralized academic system designed for universities that
              value structure, transparency, and control.
            </p>

            {/* Trust bullets */}
            <div className="mt-8 space-y-3">
              <TrustItem text="Designed for academic workflows" />
              <TrustItem text="Secure & role-based access" />
              <TrustItem text="Defense-ready reporting system" />
            </div>
          </div>

          {/* RIGHT: ACTION */}
          <div className="bg-white rounded-3xl p-10 shadow-2xl">
            <h3 className="text-2xl font-bold text-gray-900">
              Get Started Today
            </h3>

            <p className="mt-3 text-gray-600">
              Start managing thesis groups, supervisors, and defenses
              from one powerful platform.
            </p>

            <Link
              to="/login"
              className="mt-8 inline-flex items-center justify-center gap-3 w-full px-6 py-4 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition"
            >
              Launch Platform
              <ArrowRight className="w-5 h-5" />
            </Link>

            <p className="mt-4 text-sm text-gray-500 text-center">
              No credit card required • Academic use only
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustItem({ text }) {
  return (
    <div className="flex items-center gap-3 text-emerald-50">
      <CheckCircle className="w-5 h-5 text-emerald-300" />
      <span>{text}</span>
    </div>
  );
}
