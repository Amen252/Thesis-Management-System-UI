import {
  AlertTriangle,
  Layers,
  Users,
  GraduationCap,
  CheckCircle2,
} from "lucide-react";

export default function About() {
  return (
    <main className="bg-white">

    {/* HERO */}
<section className="mt-20">
  <div className="max-w-5xl mx-auto px-6 text-center">
    <h1 className="mt-4 text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight">
      Built for Academic
      <span className="block text-emerald-600">
        Structure & Clarity
      </span>
    </h1>

    <p className="mt-6 text-lg text-gray-600 max-w-3xl mx-auto">
      Thesis MS is a centralized thesis management system designed
      to replace manual coordination with structured, transparent,
      and secure academic workflows.
    </p>
  </div>
</section>


      {/* PROBLEM */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                The Problem in Traditional Thesis Management
              </h2>

              <div className="space-y-4 text-gray-600">
                <ProblemItem text="Manual tracking using spreadsheets and paper documents" />
                <ProblemItem text="Unclear communication between students and supervisors" />
                <ProblemItem text="Missed deadlines and inconsistent evaluations" />
                <ProblemItem text="Lack of centralized records for defenses and approvals" />
              </div>
            </div>

            <div className="bg-emerald-50 border border-emerald-100 rounded-3xl p-10">
              <AlertTriangle className="w-10 h-10 text-emerald-600 mb-4" />
              <p className="text-gray-700 leading-relaxed">
                These challenges increase administrative burden and
                reduce transparency across departments, affecting both
                academic quality and student experience.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* SOLUTION */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Our Structured Solution
            </h2>
            <p className="mt-4 text-gray-600">
              Thesis MS introduces a process-driven system that aligns
              with academic policies and institutional workflows.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <SolutionCard
              icon={Layers}
              title="Centralized System"
              text="All thesis activities managed from one unified platform."
            />
            <SolutionCard
              icon={Users}
              title="Role-Based Access"
              text="Students, lecturers, and administrators operate within defined permissions."
            />
            <SolutionCard
              icon={CheckCircle2}
              title="Clear Workflow"
              text="From registration to defense approval, every step is traceable."
            />
          </div>
        </div>
      </section>

      {/* WHO IT'S FOR */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">

            <div className="bg-gradient-to-br from-emerald-600 to-green-500 rounded-3xl p-10 text-white">
              <GraduationCap className="w-10 h-10 mb-4" />
              <h3 className="text-2xl font-bold mb-4">
                Designed for Academic Institutions
              </h3>
              <p className="text-emerald-100 leading-relaxed">
                The system is tailored for universities, departments,
                supervisors, and students who require reliability,
                accountability, and transparency.
              </p>
            </div>

            <div className="space-y-4 text-gray-600">
              <RoleItem text="Undergraduate and postgraduate students" />
              <RoleItem text="Supervisors and examiners" />
              <RoleItem text="Department and faculty administrators" />
              <RoleItem text="Academic quality assurance units" />
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}

/* ---------- Helpers (CLASSIC JS) ---------- */

function ProblemItem(props) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-1 w-2 h-2 rounded-full bg-emerald-600" />
      <p>{props.text}</p>
    </div>
  );
}

function SolutionCard(props) {
  const Icon = props.icon;

  return (
    <div className="bg-white border border-emerald-100 rounded-2xl p-8 shadow-sm hover:shadow-md transition">
      <Icon className="w-8 h-8 text-emerald-600 mb-4" />
      <h4 className="font-semibold text-gray-900 mb-2">
        {props.title}
      </h4>
      <p className="text-gray-600 text-sm">
        {props.text}
      </p>
    </div>
  );
}

function RoleItem(props) {
  return (
    <div className="flex items-center gap-3">
      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
      <span>{props.text}</span>
    </div>
  );
}
