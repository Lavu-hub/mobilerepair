import React from "react";
import { NavLink } from "react-router-dom";
import { COPYRIGHT_TEXT } from "../../config/appConfig";

/**
 * Sidenav - Left sidebar navigation
 */
export default function Sidenav() {
  const navLinks = [
    { label: "Dashboard", path: "/dashboard", icon: "📊" },
    { label: "Job cards", path: "/jobcards", icon: "📋" },
    { label: "Mechanics", path: "/mechanics", icon: "👨‍🔧" },
    { label: "Inventory", path: "/inventory", icon: "📦" },
    { label: "Billing", path: "/billing", icon: "💳" },
  ];

  return (
    <aside className="w-64 min-h-screen bg-linear-to-b from-slate-950 to-slate-900 
      text-slate-50 flex flex-col border-r border-slate-800">
      
      {/* Navigation menu */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        {navLinks.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium 
              transition-all duration-200 ${
                isActive
                  ? "bg-emerald-600 text-white shadow-lg"
                  : "text-slate-300 hover:bg-slate-800/50 hover:text-slate-100"
              }`
            }
          >
            <span className="text-lg">{link.icon}</span>
            <span>{link.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-6 py-4 border-t border-slate-800 text-xs text-slate-500">
        <p>{COPYRIGHT_TEXT}</p>
      </div>
    </aside>
  );
}
