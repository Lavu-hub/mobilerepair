import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";
import Dashboard from "./pages/Dashboard";
import Jobcards from "./pages/Jobcards";
import Mechanics from "./pages/Mechanics";
import Inventory from "./pages/Inventory";
import BillingPage from "./pages/Billing";
import Header from "./components/layout/Header";
import { AuthProvider } from "./auth/AuthContext";

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Header />
                <Login />
              </>
            }
          />
          <Route
            path="/login"
            element={
              <>
                <Header />
                <Login />
              </>
            }
          />
          <Route
            path="/signup"
            element={
              <>
                <Header />
                <Signup />
              </>
            }
          />
          <Route
            path="/forgot-password"
            element={
              <>
                <Header />
                <ForgotPassword />
              </>
            }
          />
          <Route
            path="/dashboard"
            element={
              <>
                <Header />
                <Dashboard />
              </>
            }
          />
          <Route
            path="/jobcards"
            element={
              <>
                <Header />
                <Jobcards />
              </>
            }
          />
          <Route
            path="/mechanics"
            element={
              <>
                <Header />
                <Mechanics />
              </>
            }
          />
          <Route
            path="/inventory"
            element={
              <>
                <Header />
                <Inventory />
              </>
            }
          />
          <Route
            path="/billing"
            element={
              <>
                <Header />
                <BillingPage />
              </>
            }
          />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
