import React from "react";
import Sidenav from "../components/layout/Sidenav";

/**
 * Mechanics Page
 * 
 * TODO: Team Member 3
 * 1. Create state for mechanics list
 * 2. Fetch mechanics from API: GET /api/auth/mechanics
 * 3. Display mechanics in cards/table format
 * 4. Show stats: Name, Email, Assigned Jobs, Completed Jobs
 * 5. Add form to register new mechanic
 * 6. (BONUS) Add search/filter functionality
 * 
 * HINTS:
 * - Each mechanic has: _id, name, email, phone, role, assignedJobs, completedJobs
 * - Use POST /api/auth/register to add new mechanic
 */
export default function Mechanics() {
  // TODO: Add your state here

  // TODO: Fetch mechanics on mount

  // TODO: Handle add new mechanic

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidenav />
      <main className="flex-1 overflow-auto p-8">
        <h1 className="text-4xl font-bold text-slate-900 mb-2">Mechanics</h1>
        <p className="text-slate-600 mb-8">
          Manage mechanic accounts and track performance.
        </p>

        {/* TODO: Build your UI here */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <p className="text-slate-500">
            👨‍🔧 Start building mechanics management here
          </p>
          <p className="text-xs text-slate-400 mt-2">
            Hint: Display mechanics in cards with their stats
          </p>
        </div>
      </main>
    </div>
  );
}
