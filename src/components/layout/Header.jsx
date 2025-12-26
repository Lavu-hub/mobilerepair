import React, { useState } from "react";
import { APP_NAME, APP_LOGO } from "../../config/appConfig";
import { useAuth } from "../../auth/AuthContext";

/**
 * Header - Top navigation bar
 * Displays app branding and user profile dropdown
 */
export default function Header() {
  const { user, logout } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // Close dropdown when clicking outside (optional enhancement)
  React.useEffect(() => {
    const handleClickOutside = () => setDropdownOpen(false);
    if (dropdownOpen) {
      document.addEventListener("click", handleClickOutside);
      return () => document.removeEventListener("click", handleClickOutside);
    }
  }, [dropdownOpen]);

  return (
    <header className="sticky top-0 z-50 w-full bg-slate-900 border-b border-slate-800 h-16 shadow-sm flex items-center px-6">
      
      {/* Logo & app name */}
      <div className="flex items-center gap-3">
        <img
          src={APP_LOGO}
          alt={APP_NAME}
          className="h-9 w-9 p-1 object-contain"
        />
        <h1 className="text-xl font-bold text-slate-50 hidden sm:block">{APP_NAME}</h1>
      </div>

      {/* User profile section */}
      {user && (
        <div className="ml-auto relative">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setDropdownOpen(!dropdownOpen);
            }}
            className="flex items-center gap-2 px-4 py-2 rounded-lg 
              bg-slate-800 hover:bg-slate-700 transition-colors
              text-slate-50 text-sm font-medium focus:outline-none 
              focus:ring-2 focus:ring-emerald-500/60"
          >
            <div className="text-left">
              <div className="font-semibold">{user.name}</div>
              <div className="text-xs opacity-75 uppercase tracking-wider">
                {user.role}
              </div>
            </div>
            <span className={`transition-transform ${dropdownOpen ? "rotate-180" : ""}`}>
              ▼
            </span>
          </button>

          {/* Dropdown menu */}
          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl 
              py-2 border border-slate-200 text-slate-900">
              
              {/* Profile info */}
              <div className="px-4 py-3 border-b border-slate-200">
                <div className="font-semibold text-slate-900">{user.name}</div>
                <div className="text-xs text-slate-600 mt-1">{user.email || "No email"}</div>
                <div className="inline-block mt-2 px-2 py-1 bg-emerald-100 text-emerald-700 
                  text-xs font-semibold rounded">
                  {user.role}
                </div>
              </div>

              {/* Logout button */}
              <button
                onClick={() => {
                  logout();
                  setDropdownOpen(false);
                }}
                className="w-full text-left px-4 py-2 hover:bg-slate-100 
                  transition-colors text-sm font-medium text-red-600 
                  focus:outline-none"
              >
                🚪 Logout
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
