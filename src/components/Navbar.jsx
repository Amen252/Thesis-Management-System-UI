import { useState } from "react";
import { Menu, X, GraduationCap } from "lucide-react";
import { NavLink, Link } from "react-router-dom";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Features", path: "/features" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md border-b border-emerald-100 z-50">
      
      {/* NAVBAR */}
      <nav className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between md:grid md:grid-cols-3">

        {/* LEFT: LOGO (MOBILE FIXED) */}
        <Link to="/" className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-r from-emerald-600 to-green-500 flex items-center justify-center shrink-0">
            <GraduationCap className="text-white w-5 h-5" />
          </div>

          <div className="flex flex-col justify-center leading-none">
            <span className="font-semibold text-base text-gray-900">
              Thesis
            </span>
            <span className="text-[11px] text-gray-500">
              Management System
            </span>
          </div>
        </Link>

        {/* CENTER: NAV LINKS (DESKTOP ONLY) */}
        <ul className="hidden md:flex justify-center gap-10 font-medium">
          {navLinks.map((link) => (
            <li key={link.name}>
              <NavLink
                to={link.path}
                className={({ isActive }) =>
                  `relative pb-1 transition ${
                    isActive
                      ? "text-emerald-600 after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-full after:bg-emerald-600 after:rounded-full"
                      : "text-gray-700 hover:text-emerald-600 after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-emerald-600 after:transition-all hover:after:w-full"
                  }`
                }
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* RIGHT: LOGIN + MOBILE ICON */}
        <div className="flex items-center gap-4 md:justify-end">
          <Link
            to="/login"
            className="hidden md:inline-flex px-5 py-2 rounded-xl bg-emerald-600 text-white font-medium hover:bg-emerald-700 transition shadow-sm"
          >
            Login
          </Link>

          {/* MOBILE MENU ICON */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-gray-800"
            aria-label="Toggle Menu"
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-t border-emerald-100 px-6 py-6 space-y-5 shadow-lg">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                isActive
                  ? "block text-emerald-600 font-medium border-l-4 border-emerald-600 pl-3"
                  : "block text-gray-700 font-medium hover:text-emerald-600"
              }
            >
              {link.name}
            </NavLink>
          ))}

          <Link
            to="/login"
            onClick={() => setOpen(false)}
            className="block text-center py-3 rounded-xl bg-emerald-600 text-white font-medium hover:bg-emerald-700 transition"
          >
            Login
          </Link>
        </div>
      )}
    </header>
  );
}
