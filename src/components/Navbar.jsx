import { useState } from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition ${
      isActive ? "text-indigo-600" : "text-gray-600 hover:text-indigo-600"
    }`;

  return (
    <header className="w-full bg-black shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <h1 className="text-xl font-bold text-white tracking-wide">
            People<span className="text-indigo-600">Hub</span>
          </h1>

          <nav className="hidden md:flex items-center gap-8">
            <NavLink to="/" className={linkClass}>
              Home
            </NavLink>
            <NavLink to="/about" className={linkClass}>
              About
            </NavLink>
            <NavLink to="/service" className={linkClass}>
              Service
            </NavLink>
            <NavLink to="/contact" className={linkClass}>
              Contact Us
            </NavLink>

            <button className="ml-4 px-5 py-2 rounded-full bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition">
              Get Started
            </button>
          </nav>

          <button
            className="md:hidden text-gray-700 text-2xl"
            onClick={() => setOpen(!open)}
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t shadow">
          <div className="flex flex-col px-6 py-4 gap-4">
            <NavLink
              onClick={() => setOpen(false)}
              to="/"
              className={linkClass}
            >
              Home
            </NavLink>
            <NavLink
              onClick={() => setOpen(false)}
              to="/about"
              className={linkClass}
            >
              About
            </NavLink>
            <NavLink
              onClick={() => setOpen(false)}
              to="/service"
              className={linkClass}
            >
              Service
            </NavLink>
            <NavLink
              onClick={() => setOpen(false)}
              to="/contact"
              className={linkClass}
            >
              Contact Us
            </NavLink>

            <button className="mt-2 px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm hover:bg-indigo-700 transition">
              Get Started
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
