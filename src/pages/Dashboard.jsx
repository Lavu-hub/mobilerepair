import React from "react";
import Sidenav from "../components/layout/Sidenav";
import { useAuth } from "../auth/AuthContext";
import AdminDashboard from "../components/dashboard/AdminDashboard";
import MechanicDashboard from "../components/dashboard/MechanicDashboard";

/**
 * Dashboard Page - Main workspace
 * 
 * TODO: Team Member 1
 * 1. Add state for jobcards, loading, error, form data, creating
 * 2. Fetch job cards on component mount using useEffect
 * 3. Calculate totals (total, assigned, completed) from jobcards
 * 4. Implement handleCreateJobCard function
 * 5. Check if user is admin and show correct dashboard
 * 
 * HINTS:
 * - Import useState and useEffect from React
 * - Use API_BASE_URL from config for API calls
 * - Form should have: customerName, phoneNumber, alternateNumber, phoneBrand, phoneModel, problemDescription
 * - Status options: "Assigned", "In Progress", "Completed"
 */
export default function Dashboard() {
  const { user } = useAuth();

  // TODO: Add your state here
  // Example:
  // const [jobcards, setJobcards] = useState([]);
  // const [loading, setLoading] = useState(true);
  // const [error, setError] = useState("");
  // const [form, setForm] = useState({
  //   customerName: "",
  //   phoneNumber: "",
  //   alternateNumber: "",
  //   phoneBrand: "",
  //   phoneModel: "",
  //   problemDescription: "",
  // });
  // const [creating, setCreating] = useState(false);

  // TODO: Fetch job cards on mount
  // useEffect(() => {
  //   if (!user?.token) return;
  //   
  //   const fetchJobcards = async () => {
  //     setLoading(true);
  //     try {
  //       const response = await fetch(`${API_BASE_URL}/api/jobcards`, {
  //         headers: {
  //           Authorization: `Bearer ${user.token}`,
  //         },
  //       });
  //       const data = await response.json();
  //       setJobcards(data.data || []);
  //     } catch (err) {
  //       setError(err.message);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };
  //   
  //   fetchJobcards();
  // }, [user]);

  // TODO: Calculate stats
  // const totals = {
  //   total: jobcards.length,
  //   assigned: jobcards.filter(j => j.status === "Assigned").length,
  //   completed: jobcards.filter(j => j.status === "Completed").length,
  // };

  // TODO: Check if user is admin
  // const isAdmin = user?.role?.toLowerCase() === "admin";

  // TODO: Handle create job card
  // const handleCreateJobCard = async (e) => {
  //   e.preventDefault();
  //   setCreating(true);
  //   try {
  //     const response = await fetch(`${API_BASE_URL}/api/jobcards`, {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //         Authorization: `Bearer ${user.token}`,
  //       },
  //       body: JSON.stringify({ ...form, status: "Assigned" }),
  //     });
  //     const data = await response.json();
  //     setJobcards([data.data, ...jobcards]);
  //     setForm({ customerName: "", phoneNumber: "", alternateNumber: "", phoneBrand: "", phoneModel: "", problemDescription: "" });
  //   } catch (err) {
  //     setError(err.message);
  //   } finally {
  //     setCreating(false);
  //   }
  // };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidenav />
      <main className="flex-1 ml-64 overflow-auto">
        <div className="p-8 max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Dashboard</h1>
          <p className="text-slate-600 mb-8">
            TODO: Show role-based description
          </p>

          {/* TODO: Replace false with isAdmin check */}
          {false ? (
            <AdminDashboard
              form={{}}
              creating={false}
              onFormChange={() => {}}
              onCreate={() => {}}
              totals={{ total: 0, assigned: 0, completed: 0 }}
              jobcards={[]}
              loading={false}
              error=""
            />
          ) : (
            <MechanicDashboard
              totals={{ total: 0, assigned: 0, completed: 0 }}
              jobcards={[]}
              loading={false}
              error=""
            />
          )}
        </div>
      </main>
    </div>
  );
}
