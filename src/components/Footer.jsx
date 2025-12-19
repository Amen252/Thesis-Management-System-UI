import { GraduationCap, Mail, Phone, MapPin, Github } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-100 border-t border-gray-200">

      <div className="max-w-7xl mx-auto px-6 py-16">

        {/* TOP */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">

          {/* BRAND */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-emerald-600 flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <span className="font-bold text-lg text-gray-900">
                Thesis MS
              </span>
            </div>

            <p className="text-gray-600 text-sm leading-relaxed max-w-sm">
              A centralized thesis management system designed to support
              academic institutions with structured and transparent workflows.
            </p>
          </div>

          {/* NAVIGATION */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">
              Navigation
            </h4>
            <ul className="space-y-3 text-sm">
              <FooterLink to="/" label="Home" />
              <FooterLink to="/features" label="Features" />
              <FooterLink to="/about" label="About" />
              <FooterLink to="/login" label="Login" />
            </ul>
          </div>

          {/* SYSTEM */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">
              System
            </h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li>Thesis Groups</li>
              <li>Supervisor Assignment</li>
              <li>Defense Scheduling</li>
              <li>Progress Tracking</li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">
              Contact
            </h4>

            <ul className="space-y-3 text-sm text-gray-600">
              <ContactItem icon={Mail} text="info@thesisms.edu" />
              <ContactItem icon={Phone} text="+252 61 000 0000" />
              <ContactItem icon={MapPin} text="Mogadishu, Somalia" />
            </ul>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="mt-14 pt-6 border-t border-gray-200 flex flex-col md:flex-row items-center justify-between gap-4">

          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Thesis Management System. All rights reserved.
          </p>

          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span>Developed by</span>
            <a
              href="https://github.com/Amen252"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-emerald-600 hover:text-emerald-700 transition"
            >
              Mohamed Ali | MAO
              <Github className="w-4 h-4" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}

/* ---------- Helpers ---------- */

function FooterLink(props) {
  return (
    <li>
      <Link
        to={props.to}
        className="text-gray-600 hover:text-emerald-600 transition"
      >
        {props.label}
      </Link>
    </li>
  );
}

function ContactItem(props) {
  const Icon = props.icon;

  return (
    <li className="flex items-center gap-2">
      <Icon className="w-4 h-4 text-emerald-600" />
      <span>{props.text}</span>
    </li>
  );
}
