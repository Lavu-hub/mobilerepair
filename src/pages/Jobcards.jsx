import React, { useEffect, useState } from "react";
import Sidenav from "../components/layout/Sidenav";
import { API_BASE_URL } from "../config/appConfig";
import { useAuth } from "../auth/AuthContext";
import JobcardsTable from "../components/dashboard/JobcardsTable";

/**
 * Jobcards - Dedicated page to manage and view all job cards
 */
export default function Jobcards() {
  const { user } = useAuth();
  const [jobcards, setJobcards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user?.token) {
      setJobcards([]);
      setLoading(false);
      return;
    }

    const fetchJobcards = async () => {
      setLoading(true);
      setError("");
      try {
        const response = await fetch(`${API_BASE_URL}/api/jobcards`, {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${user.token}`,
          },
        });
        const data = await response.json();
        if (!response.ok || !data.success) {
          throw new Error(data.message || "Unable to load job cards");
        }
        setJobcards(Array.isArray(data.data) ? data.data : []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchJobcards();
  }, [user]);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidenav />
      <main className="flex-1 overflow-auto">
        <div className="p-8 max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Job cards</h1>
          <p className="text-slate-600 mb-8">
            View and manage all repair job cards in your workshop.
          </p>

          <JobcardsTable jobcards={jobcards} loading={loading} error={error} />
        </div>
      </main>
    </div>
  );
}
