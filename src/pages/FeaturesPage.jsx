import {
  Users,
  BarChart3,
  CalendarCheck,
  ClipboardList,
  ShieldCheck,
  Bell,
} from "lucide-react";

export default function FeaturesPage() {
  return (
    <main className="bg-white">

      {/* HERO */}
      <section className="pb-24 mt-20">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h1 className="mt-4 text-4xl md:text-6xl font-extrabold text-gray-900">
            Everything You Need to
            <span className="block text-emerald-600">
              Manage Theses Effectively
            </span>
          </h1>

          <p className="mt-6 text-lg text-gray-600 max-w-3xl mx-auto">
            Thesis MS provides a complete set of tools to manage thesis groups,
            supervision, progress monitoring, and defense workflows
            within a single academic system.
          </p>
        </div>
      </section>

      {/* CORE FEATURES */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">

            <FeatureItem
              icon={Users}
              title="Thesis Group Management"
              desc="Create, organize, and manage thesis groups while assigning supervisors and examiners efficiently."
            />

            <FeatureItem
              icon={BarChart3}
              title="Progress Tracking"
              desc="Monitor thesis milestones, submissions, and approvals with clear academic visibility."
            />

            <FeatureItem
              icon={CalendarCheck}
              title="Meeting & Defense Scheduling"
              desc="Plan meetings, schedule defenses, and manage attendance in a centralized calendar."
            />

            <FeatureItem
              icon={ClipboardList}
              title="Documentation & Records"
              desc="Maintain structured records for proposals, reviews, evaluations, and final approvals."
            />

          </div>
        </div>
      </section>

      {/* SECURITY & CONTROL */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Academic Control & Security
            </h2>

            <p className="text-gray-600 mb-6">
              The system enforces strict role-based access control to
              protect academic data and ensure responsibility at every level.
            </p>

            <ul className="space-y-4 text-gray-600">
              <SecurityItem text="Role-based permissions for students, lecturers, and administrators" />
              <SecurityItem text="Secure access to thesis data and evaluations" />
              <SecurityItem text="Controlled visibility of grades and feedback" />
            </ul>
          </div>

          <div className="bg-emerald-50 border border-emerald-100 rounded-3xl p-10">
            <ShieldCheck className="w-10 h-10 text-emerald-600 mb-4" />
            <p className="text-gray-700 leading-relaxed">
              Security and accountability are central to Thesis MS,
              ensuring compliance with academic policies and institutional standards.
            </p>
          </div>

        </div>
      </section>

      {/* SYSTEM IMPACT */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <Bell className="w-10 h-10 text-emerald-600 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-gray-900">
            Designed for Academic Impact
          </h2>
          <p className="mt-6 text-lg text-gray-700">
            By centralizing thesis workflows, Thesis MS reduces administrative
            complexity, improves transparency, and supports quality research
            outcomes across departments.
          </p>
        </div>
      </section>

    </main>
  );
}

/* ---------- Helpers (CLASSIC JS – NO CONFUSION) ---------- */

function FeatureItem(props) {
  const Icon = props.icon;

  return (
    <div className="flex gap-5 bg-white border border-emerald-100 rounded-2xl p-8 shadow-sm hover:shadow-md transition">
      <div className="w-12 h-12 rounded-xl bg-emerald-600 flex items-center justify-center shrink-0">
        <Icon className="w-6 h-6 text-white" />
      </div>

      <div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          {props.title}
        </h3>
        <p className="text-gray-600">
          {props.desc}
        </p>
      </div>
    </div>
  );
}

function SecurityItem(props) {
  return (
    <li className="flex items-center gap-3">
      <ShieldCheck className="w-5 h-5 text-emerald-600" />
      <span>{props.text}</span>
    </li>
  );
}
