import { Lock, Mail, Eye, EyeOff } from "lucide-react";
import { useState } from "react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="bg-white mt-20">

      {/* LOGIN SECTION */}
      <section className="pb-32">
        <div className="max-w-6xl mx-auto px-6">

          <div className="grid grid-cols-1 lg:grid-cols-2 rounded-3xl overflow-hidden shadow-xl border border-emerald-100">

            {/* LEFT PANEL */}
            <div className="bg-gradient-to-br from-emerald-600 to-green-500 p-10 lg:p-14 text-white flex flex-col justify-center">
              <div>
                <Lock className="w-10 h-10 mb-6" />

                <h1 className="text-3xl font-extrabold mb-4">
                  Secure Access
                </h1>

                <p className="text-emerald-100 leading-relaxed">
                  Login to Thesis Management System to manage thesis groups,
                  track progress, and participate in academic workflows
                  securely and efficiently.
                </p>
              </div>
            </div>

            {/* RIGHT PANEL */}
            <div className="bg-white p-10 lg:p-14">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Login to Your Account
              </h2>

              <p className="text-gray-600 mb-8">
                Enter your academic credentials to continue.
              </p>

              <form className="space-y-5">

                {/* EMAIL */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>

                  <div className="relative">
                    <Mail className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      placeholder="you@university.edu"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300
                                 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                {/* PASSWORD */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Password
                  </label>

                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      className="w-full pr-12 pl-4 py-3 rounded-xl border border-gray-300
                                 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                {/* ACTIONS */}
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">
                    Forgot password?
                  </span>
                </div>

                {/* SUBMIT */}
                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-emerald-600 text-white font-semibold
                             hover:bg-emerald-700 transition"
                >
                  Login
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}
