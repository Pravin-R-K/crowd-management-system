import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, Users } from "lucide-react";

import authService from "../services/authService";

const Login = () => {
  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await authService.login({
        email: loginId,
        password: password,
      });

      if (!response.token) {
        throw new Error("Authentication token not received.");
      }

      sessionStorage.setItem("token", response.token);

      navigate("/dashboard", { replace: true });
    } catch (error) {
      console.error("Login Error:", error);

      if (error.response?.status === 401) {
        setError("Invalid email or password.");
      } else {
        setError(
          error.response?.data?.message ||
            error.message ||
            "Unable to login. Please try again.",
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-10">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-2xl bg-white shadow-xl md:grid-cols-2">
        {/* Left Side */}
        <div className="hidden flex-col justify-between bg-gradient-to-br from-slate-900 to-blue-900 p-12 text-white md:flex">
          <div>
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-white/10 p-3">
                <Users size={28} />
              </div>

              <span className="text-xl font-semibold">CrowdVision</span>
            </div>

            <div className="mt-24">
              <h1 className="text-4xl font-bold leading-tight">
                Smarter Crowd
                <br />
                Management
              </h1>

              <p className="mt-5 max-w-sm text-base leading-7 text-blue-100">
                Monitor occupancy, understand visitor activity, and make
                informed decisions through one unified dashboard.
              </p>
            </div>
          </div>

          <p className="text-sm text-blue-200">Crowd Management System</p>
        </div>

        {/* Right Side */}
        <div className="flex items-center justify-center px-6 py-12 sm:px-12">
          <div className="w-full max-w-md">
            <div className="mb-8 md:hidden">
              <div className="flex items-center gap-3 text-slate-900">
                <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
                  <Users size={26} />
                </div>

                <span className="text-xl font-bold">CrowdVision</span>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-slate-900">
                Welcome back
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Sign in to access your crowd management dashboard.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              {/* Email */}
              <div>
                <label
                  htmlFor="loginId"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Email
                </label>

                <input
                  id="loginId"
                  type="email"
                  value={loginId}
                  onChange={(event) => setLoginId(event.target.value)}
                  placeholder="Enter your email"
                  required
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Password
                </label>

                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Enter your password"
                    required
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 pr-12 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-blue-700"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </div>

              {/* Error */}
              {error && (
                <div
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600"
                >
                  {error}
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-blue-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Signing in..." : "Sign In"}
              </button>
            </form>

            <p className="mt-8 text-center text-xs text-slate-400">
              © 2026 CrowdVision. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
