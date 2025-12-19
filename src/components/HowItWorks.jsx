import {
  UserPlus,
  Users,
  CalendarCheck,
  CheckCircle2,
} from "lucide-react";
import { motion } from "framer-motion";

const steps = [
  {
    step: "01",
    title: "Create Thesis Groups",
    desc: "Administrators create thesis groups and register students into the system.",
    icon: UserPlus,
  },
  {
    step: "02",
    title: "Assign Supervisors & Examiners",
    desc: "Lecturers and examiners are assigned based on department and availability.",
    icon: Users,
  },
  {
    step: "03",
    title: "Track Progress & Meetings",
    desc: "Milestones, meeting logs, and feedback are recorded throughout the thesis lifecycle.",
    icon: CalendarCheck,
  },
  {
    step: "04",
    title: "Defense & Final Approval",
    desc: "Defense schedules, attendance, evaluation, and final approval are managed centrally.",
    icon: CheckCircle2,
  },
];

/* ---------------- Animations ---------------- */

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.2 },
  },
};

export default function HowItWorks() {
  return (
    <section className="bg-white py-28">
      <div className="max-w-6xl mx-auto px-6">

        {/* HEADER */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-center mb-20"
        >
          <span className="text-sm font-semibold text-emerald-600 tracking-widest uppercase">
            How It Works
          </span>
          <h2 className="mt-4 text-3xl md:text-5xl font-extrabold text-gray-900">
            A Simple Academic Workflow
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            From thesis registration to final defense, the entire process
            is structured, transparent, and easy to manage.
          </p>
        </motion.div>

        {/* STEPS */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative space-y-16"
        >
          {steps.map((item, index) => (
            <StepItem
              key={index}
              item={item}
              isLast={index === steps.length - 1}
            />
          ))}
        </motion.div>

      </div>
    </section>
  );
}

/* ---------------- Step Item ---------------- */

function StepItem({ item, isLast }) {
  const Icon = item.icon;

  return (
    <motion.div
      variants={fadeUp}
      className="relative flex items-start gap-6"
    >

      {/* LEFT INDICATOR */}
      <div className="relative flex flex-col items-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4 }}
          viewport={{ once: true }}
          className="w-12 h-12 rounded-xl bg-emerald-600 flex items-center justify-center text-white"
        >
          <Icon className="w-6 h-6" />
        </motion.div>

        {!isLast && (
          <motion.div
            initial={{ height: 0 }}
            whileInView={{ height: "6rem" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="w-[2px] bg-emerald-200 mt-2"
          />
        )}
      </div>

      {/* CONTENT */}
      <div className="bg-emerald-50/50 border border-emerald-100 rounded-2xl p-6 flex-1 hover:shadow-sm transition">
        <span className="text-sm font-semibold text-emerald-600">
          Step {item.step}
        </span>

        <h3 className="mt-2 text-xl font-bold text-gray-900">
          {item.title}
        </h3>

        <p className="mt-2 text-gray-600 leading-relaxed">
          {item.desc}
        </p>
      </div>

    </motion.div>
  );
}
