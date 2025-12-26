import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { APP_NAME, API_BASE_URL, AUTH_ENDPOINTS } from "../config/appConfig";
import { useAuth } from "../auth/AuthContext";

export default function Login() {
  // Prefill demo credentials so it is easy to log in during development.
  // In production, you would remove these defaults.
  const [email, setEmail] = useState("newuser@veliessa.com");
  const [password, setPassword] = useState("Test@123");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { login: setSessionUser } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Please enter both username and password.");
      return;
    }

    setError("");
    setIsSubmitting(true);

    try {
      // Call backend login API
      const response = await fetch(`${API_BASE_URL}${AUTH_ENDPOINTS.login}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      // Backend shape:
      // {
      //   statusCode: 200,
      //   data: { token, role, name, email },
      //   message: "Login successful",
      //   success: true
      // }
      if (!response.ok || !data.success) {
        throw new Error(data.message || "Invalid email or password.");
      }

      const payload = data.data || {};

      // Store minimal auth info + JWT token in central context.
      // AuthContext will persist this in sessionStorage so subsequent
      // API calls (e.g. job cards) can include `Authorization: Bearer <token>`.
      setSessionUser({
        name: payload.name || payload.email || email,
        role: (payload.role || "mechanic").toUpperCase(),
        email: payload.email || email,
        token: payload.token,
      });

      navigate("/dashboard");
    } catch (err) {
      setError(err.message || "Unable to login. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-linear-to-br from-slate-100 to-slate-300 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-md p-8">
        <div className="mb-6 text-center">
          <h1 className="text-xl font-semibold text-slate-900">{APP_NAME}</h1>
          <p className="mt-1 text-sm text-slate-500">
            Sign in to manage job cards, technicians, inventory, and billing.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:ring-offset-0"
              placeholder="you@example.com"
              autoComplete="email"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="block w-full rounded-md border border-gray-300 px-3 py-2 pr-10 text-gray-900 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:ring-offset-0"
                placeholder="demo password"
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-600 cursor-pointer"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  {showPassword ? (
                    // Eye off icon
                    <>
                      <path d="M3 3l18 18" />
                      <path d="M10.58 10.58A3 3 0 0 0 12 15a3 3 0 0 0 2.42-4.42" />
                      <path d="M9.88 5.09A9.76 9.76 0 0 1 12 5c5 0 9 4 10 7-0.27.81-.69 1.6-1.24 2.32" />
                      <path d="M6.35 6.35C4.34 7.39 2.88 9.05 2 12c.54 1.63 1.55 3.12 2.9 4.33" />
                    </>
                  ) : (
                    // Eye icon
                    <>
                      <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" />
                      <circle cx="12" cy="12" r="3" />
                    </>
                  )}
                </svg>
              </button>
            </div>
            <button
              type="button"
              onClick={() => navigate("/forgot-password")}
              className="mt-1 text-xs text-blue-600 hover:text-blue-700 cursor-pointer"
            >
              Forgot password?
            </button>
          </div>

          {error && (
            <p className="text-sm text-red-600" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full inline-flex justify-center items-center rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 disabled:opacity-70 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-0"
          >
            {isSubmitting ? "Signing in..." : "Sign in"}
          </button>

          <p className="mt-2 text-xs text-gray-500 text-center">
            Demo credentials: <span className="font-mono">bhawna / bhawna@123</span>
          </p>

          <p className="mt-3 text-xs text-gray-500 text-center">
            Don&apos;t have an account yet?{" "}
            <button
              type="button"
              onClick={() => navigate("/signup")}
              className="font-medium text-blue-600 hover:text-blue-700 cursor-pointer"
            >
              Sign up
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}
