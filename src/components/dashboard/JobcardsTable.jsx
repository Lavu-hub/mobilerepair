import React from "react";

/**
 * JobcardsTable - Display all job cards in a responsive table
 * Shows customer info, phone details, issue, assigned mechanic, and status
 */
export default function JobcardsTable({
  jobcards,
  loading,
  error,
  title = "Job cards",
  limit,
  onViewAll,
}) {
  // Status badge styling
  const getStatusBadge = (status) => {
    const styles = {
      Assigned: "bg-blue-100 text-blue-800 border border-blue-300",
      "In Progress": "bg-amber-100 text-amber-800 border border-amber-300",
      Completed: "bg-green-100 text-green-800 border border-green-300",
      Delivered: "bg-emerald-100 text-emerald-800 border border-emerald-300",
    };
    return styles[status] || "bg-slate-100 text-slate-800 border border-slate-300";
  };

  return (
    <section className="rounded-lg bg-white shadow-md overflow-hidden border border-slate-200">
      {/* Table header */}
      <div className="px-6 py-4 border-b border-slate-200 bg-slate-900/95">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg font-semibold text-slate-50">{title}</h2>
          {onViewAll && (
            <button
              type="button"
              onClick={onViewAll}
              className="text-xs font-semibold text-emerald-200 hover:text-emerald-100 underline-offset-4 hover:underline"
            >
              View all
            </button>
          )}
        </div>
      </div>

      {/* Loading state */}
      {loading && (
        <div className="px-6 py-12 text-center">
          <div className="flex justify-center mb-3">
            <div className="w-8 h-8 border-4 border-emerald-300 border-t-emerald-600 rounded-full animate-spin" />
          </div>
          <p className="text-slate-600">Loading job cards...</p>
        </div>
      )}

      {/* Error state */}
      {error && !loading && (
        <div className="px-6 py-8 bg-red-50 border-t border-red-200">
          <p className="text-sm text-red-700 font-medium">⚠️ Error</p>
          <p className="text-sm text-red-600 mt-1">{error}</p>
        </div>
      )}

      {/* Empty state */}
      {!loading && !error && jobcards.length === 0 && (
        <div className="px-6 py-12 text-center bg-slate-50 border-t border-slate-200">
          <p className="text-slate-600 text-sm">
            📭 No job cards yet. Create one to get started.
          </p>
        </div>
      )}

      {/* Table */}
      {!loading && jobcards.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-3 text-left font-semibold text-slate-700">
                  Customer
                </th>
                <th className="px-6 py-3 text-left font-semibold text-slate-700">
                  Phone
                </th>
                <th className="px-6 py-3 text-left font-semibold text-slate-700">
                  Issue
                </th>
                <th className="px-6 py-3 text-left font-semibold text-slate-700">
                  Mechanic
                </th>
                <th className="px-6 py-3 text-left font-semibold text-slate-700">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {(limit ? jobcards.slice(0, limit) : jobcards).map((job) => (
                <tr
                  key={job._id}
                  className="hover:bg-slate-50 transition-colors"
                >
                  {/* Customer column */}
                  <td className="px-6 py-4">
                    <div className="font-medium text-slate-900">
                      {job.customerName}
                    </div>
                    <div className="text-xs text-slate-500 mt-1">
                      📞 {job.phoneNumber}
                    </div>
                  </td>

                  {/* Phone column */}
                  <td className="px-6 py-4 text-slate-800">
                    <div className="font-medium">
                      {job.phoneBrand || "-"}
                    </div>
                    <div className="text-xs text-slate-600">
                      {job.phoneModel || "-"}
                    </div>
                  </td>

                  {/* Issue column */}
                  <td className="px-6 py-4 text-slate-700 max-w-xs">
                    <div className="truncate" title={job.problemDescription}>
                      {job.problemDescription || "-"}
                    </div>
                  </td>

                  {/* Mechanic column */}
                  <td className="px-6 py-4 text-slate-700">
                    <div className="text-sm">
                      {job.assignedMechanicName || job.assignedMechanic || "Unassigned"}
                    </div>
                  </td>

                  {/* Status column */}
                  <td className="px-6 py-4">
                    <span
                      className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${getStatusBadge(
                        job.status
                      )}`}
                    >
                      {job.status || "Unknown"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
