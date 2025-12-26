import React from "react";
import { useNavigate } from "react-router-dom";
import DashboardSummaryCards from "./DashboardSummaryCards";
import JobcardsTable from "./JobcardsTable";

/**
 * MechanicDashboard - Read-only view for mechanics
 * Shows assigned jobs and overall pipeline
 */
export default function MechanicDashboard({ totals, jobcards, loading, error }) {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      {/* Summary metrics */}
      <DashboardSummaryCards
        total={totals.total}
        assigned={totals.assigned}
        completed={totals.completed}
      />

      {/* Recent jobs for this mechanic */}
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
