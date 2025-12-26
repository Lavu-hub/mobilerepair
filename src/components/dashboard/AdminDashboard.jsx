import React from "react";
import { useNavigate } from "react-router-dom";
import AdminNewJobForm from "./AdminNewJobForm";
import DashboardSummaryCards from "./DashboardSummaryCards";
import JobcardsTable from "./JobcardsTable";

/**
 * AdminDashboard - Main admin view
 * Shows form to create new jobs, metrics, and job list
 */
export default function AdminDashboard({
  form,
  creating,
  onFormChange,
  onCreate,
  totals,
  jobcards,
  loading,
  error,
}) {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      {/* New job form */}
      <AdminNewJobForm
        form={form}
        creating={creating}
        onChange={onFormChange}
        onSubmit={onCreate}
      />

      {/* Summary cards */}
      <DashboardSummaryCards
        total={totals.total}
        assigned={totals.assigned}
        completed={totals.completed}
      />

      {/* Recent job cards (compact view) */}
      <JobcardsTable
        title="Recent job cards"
        jobcards={jobcards}
        loading={loading}
        error={error}
        limit={3}
        onViewAll={() => navigate("/jobcards")}
      />
    </div>
  );
}
