import { Link } from "react-router-dom";
import {
  GraduationCap,
  ArrowRight,
  Users,
  FolderCheck,
  TrendingUp,
  Layers,
  ShieldCheck,
  CalendarCheck,
} from "lucide-react";
import { motion } from "framer-motion";

/* ------------------ Animations ------------------ */

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const fadeRight = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0 },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

export default function Hero() {
  return (
    <section className="relative overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-green-50 to-white" />
      <div className="absolute -top-48 -right-48 w-[520px] h-[520px] bg-emerald-400/20 blur-3xl rounded-full" />

      <div className="relative max-w-7xl mx-auto px-6 pt-10 pb-20 grid lg:grid-cols-2 gap-16 items-center">

        {/* LEFT */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
        >
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 text-emerald-700 text-sm font-medium mb-6"
          >
            <GraduationCap className="w-4 h-4" />
            Thesis Management System
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight"
          >
            A Smarter Way to
            <span className="block text-emerald-600">
              Manage Academic Theses
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 text-lg text-gray-600 max-w-xl"
          >
            Thesis MS helps universities manage thesis groups, supervision,
            progress tracking, and defense workflows in one secure platform.
          </motion.p>

          {/* CTA */}
          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Link
              to="/login"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition shadow-lg shadow-emerald-600/30"
            >
              Access System
              <ArrowRight className="w-5 h-5" />
            </Link>

            <Link
              to="/features"
              className="inline-flex items-center px-7 py-4 rounded-xl bg-white text-gray-900 font-semibold border border-gray-200 hover:bg-gray-50 transition"
            >
              View Features
            </Link>
          </motion.div>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          variants={fadeRight}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.6 }}
        >
          <div className="bg-white rounded-3xl border border-emerald-100 shadow-xl p-8 space-y-6">
            <PreviewItem
              icon={Users}
              title="Thesis Groups"
              desc="Organize students and supervisors"
            />
            <PreviewItem
              icon={CalendarCheck}
              title="Defense Scheduling"
              desc="Plan and manage thesis defenses"
            />
            <PreviewItem
              icon={Layers}
              title="Progress Tracking"
              desc="Monitor milestones and submissions"
            />
            <PreviewItem
              icon={ShieldCheck}
              title="Secure Access"
              desc="Role-based academic permissions"
            />
          </div>
        </motion.div>
      </div>

      {/* STATS */}
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="visible"
        className="relative max-w-6xl mx-auto px-6 pb-24"
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          <motion.div variants={fadeUp}>
            <Stat value="500+" label="Active Users" icon={Users} />
          </motion.div>
          <motion.div variants={fadeUp}>
            <Stat value="1000+" label="Projects Managed" icon={FolderCheck} />
          </motion.div>
          <motion.div variants={fadeUp}>
            <Stat value="98%" label="Success Rate" icon={TrendingUp} />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

/* ---------- Helpers ---------- */

function PreviewItem(props) {
  const Icon = props.icon;

  return (
    <div className="flex items-center gap-4 p-4 rounded-xl bg-emerald-50 border border-emerald-100">
      <div className="w-10 h-10 rounded-lg bg-emerald-600 flex items-center justify-center">
        <Icon className="w-5 h-5 text-white" />
      </div>
      <div>
        <h4 className="font-semibold text-gray-900">{props.title}</h4>
        <p className="text-sm text-gray-600">{props.desc}</p>
      </div>
    </div>
  );
}

function Stat(props) {
  const Icon = props.icon;

  return (
    <div className="bg-white rounded-2xl p-6 border border-emerald-100 shadow-sm text-center hover:shadow-md transition">
      <div className="w-12 h-12 mx-auto rounded-xl bg-emerald-50 flex items-center justify-center mb-3">
        <Icon className="w-6 h-6 text-emerald-600" />
      </div>
      <h3 className="text-3xl font-extrabold text-emerald-600">
        {props.value}
      </h3>
      <p className="text-gray-600 mt-1">{props.label}</p>
    </div>
  );
}
