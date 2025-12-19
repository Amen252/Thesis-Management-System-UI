import {
  Users,
  BarChart3,
  Bell,
  Lock,
  MessageCircle,
  ClipboardCheck,
} from "lucide-react";

const features = [
  {
    title: "Groups",
    desc: "Organize students and supervisors efficiently.",
    icon: Users,
  },
  {
    title: "Progress",
    desc: "Track milestones from proposal to defense.",
    icon: BarChart3,
  },
  {
    title: "Deadlines",
    desc: "Automatic alerts for important submissions.",
    icon: Bell,
  },
  {
    title: "Security",
    desc: "Role-based access control for data protection.",
    icon: Lock,
  },
  {
    title: "Feedback",
    desc: "Supervisor notes, reviews, and revisions.",
    icon: MessageCircle,
  },
  {
    title: "Defense",
    desc: "Attendance, reports, and final approval.",
    icon: ClipboardCheck,
  },
];

export default function Features() {
  return (
    <section className="bg-gradient-to-b from-white to-emerald-50">
      <div className="max-w-6xl mx-auto px-6">

        {/* HEADER */}
        <div className="text-center pt-20 md:pt-32 mb-14 md:mb-20">
          <span className="text-sm font-semibold text-emerald-600 tracking-widest uppercase">
            System Design
          </span>
          <h2 className="mt-4 text-3xl md:text-5xl font-extrabold text-gray-900">
            One Platform. Total Control.
          </h2>
          <p className="mt-4 text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
            Every thesis activity connects to a single, intelligent academic system.
          </p>
        </div>

        {/* ========================= */}
        {/* MOBILE VERSION (STACKED) */}
        {/* ========================= */}
        <div className="md:hidden space-y-5 pb-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white border border-emerald-100 rounded-2xl p-5 shadow-sm"
            >
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-emerald-600 flex items-center justify-center shrink-0">
                  <feature.icon className="w-5 h-5 text-white" />
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {feature.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ========================= */}
        {/* DESKTOP VERSION (ORBIT) */}
        {/* ========================= */}
        <div className="hidden md:block relative pb-32">
          <div className="relative flex items-center justify-center h-[520px] overflow-hidden">

            {/* Orbit Rings */}
            <div className="absolute w-[420px] h-[420px] rounded-full border border-emerald-200" />
            <div className="absolute w-[220px] h-[220px] rounded-full bg-emerald-500/10 blur-2xl" />

            {/* CENTER CORE */}
            <div className="relative z-10 bg-white border border-emerald-200 rounded-3xl px-10 py-8 shadow-xl text-center">
              <h3 className="text-xl font-bold text-gray-900">
                Thesis Management
              </h3>
              <p className="mt-2 text-sm text-gray-600">
                Core Academic System
              </p>
            </div>

            {/* ORBIT ITEMS */}
            {features.map((feature, index) => (
              <OrbitItem
                key={index}
                feature={feature}
                index={index}
                total={features.length}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

function OrbitItem({ feature, index, total }) {
  const Icon = feature.icon;
  const angle = (index / total) * 2 * Math.PI;
  const radius = 210;

  const x = Math.cos(angle) * radius;
  const y = Math.sin(angle) * radius;

  return (
    <div
      className="absolute"
      style={{
        transform: `translate(${x}px, ${y}px)`,
      }}
    >
      <div className="bg-white border border-emerald-200 rounded-2xl px-5 py-4 shadow-md hover:shadow-xl transition">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center">
            <Icon className="text-white w-5 h-5" />
          </div>
          <span className="font-medium text-gray-900">
            {feature.title}
          </span>
        </div>
      </div>
    </div>
  );
}
