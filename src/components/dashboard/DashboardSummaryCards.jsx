import React from "react";

/**
 * DashboardSummaryCards - Display key metrics at a glance
 * Shows total job cards, assigned jobs, and completed repairs
 */
export default function DashboardSummaryCards({ total, assigned, completed }) {
  // Card configuration
  const stats = [
    {
      label: "Total job cards",
      value: total,
      color: "bg-slate-50 border-slate-200",
      icon: "📋",
    },
    {
      label: "Assigned",
      value: assigned,
      color: "bg-emerald-50 border-emerald-200",
      icon: "👤",
    },
    {
      label: "Completed",
      value: completed,
      color: "bg-green-50 border-green-200",
      icon: "✓",
    },
  ];

  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      {stats.map((stat, idx) => (
        <div
          key={idx}
          className={`rounded-lg border-l-4 border-slate-300 ${stat.color} p-5 shadow-sm hover:shadow-md transition-shadow`}
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-slate-600 font-medium">{stat.label}</p>
              <p className="text-4xl font-bold text-slate-900 mt-2">
                {stat.value}
              </p>
            </div>
            <span className="text-3xl">{stat.icon}</span>
          </div>
        </div>
      ))}
    </section>
  );
}
