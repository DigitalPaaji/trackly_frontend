
"use client";

import React, { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import {
  FiShield,
  FiUser,
  FiUsers,
  FiLock,
  FiMail,
  FiEye,
  FiEyeOff,
  FiArrowRight,
  FiCheckCircle,
  FiLayers,
  FiZap,
} from "react-icons/fi";
import { base_url } from "@/components/utils";

const roles = [
  {
    id: "super-admin",
    label: "Super Admin",
    description: "Full system control",
    icon: FiShield,
    endpoint: "/super-admin/auth/login",
  },
  {
    id: "admin",
    label: "Admin",
    description: "Manage your workspace",
    icon: FiUsers,
    endpoint: "/admin/auth/login",
  },
  {
    id: "user-admin",
    label: "User Admin",
    description: "Access assigned modules",
    icon: FiUser,
    endpoint: "/subuser/auth/login",
  },
];

const LoginPage = () => {
  const router = useRouter();

  const [selectedRole, setSelectedRole] = useState("super-admin");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const activeRole = roles.find((role) => role.id === selectedRole);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.email || !formData.password) {
      setError("Please enter your email and password.");
      return;
    }
// `${base_url}/super-admin/auth/logout`,
    try {
      setLoading(true);

      const response = await axios.post(
        `${base_url}${activeRole.endpoint}`,
        formData,
        {
          withCredentials: true,
        }
      );

      if (response.data.success) {
        if (selectedRole === "super-admin") {
          router.replace("/super-admin");
        } else if (selectedRole === "admin") {
          router.replace("/admin");
        } else {
          router.replace("/user-admin");
        }
      }
     

    } catch (err) {
      setError(
        err?.response?.data?.message ||
          "Unable to login. Please check your credentials."
      );
    } finally {
      setLoading(false);
    }
  };

  

  return (
    <div className="min-h-screen bg-[#f4f6fb] flex items-center justify-center p-4 lg:p-8">

      <div className="w-full max-w-[1150px] min-h-[680px] bg-white rounded-[28px] overflow-hidden shadow-[0_25px_80px_rgba(15,23,42,0.10)] grid lg:grid-cols-2">

        {/* LEFT SIDE */}
        <div className="relative hidden lg:flex flex-col justify-between overflow-hidden bg-[#101c35] p-12 text-white">

          <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-blue-500/20 blur-[90px]" />
          <div className="absolute -bottom-32 -right-20 w-96 h-96 rounded-full bg-indigo-500/20 blur-[90px]" />

          <div className="relative z-10">

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/10 border border-white/15 rounded-2xl flex items-center justify-center">
                <FiLayers size={24} />
              </div>

              <div>
                <h1 className="text-xl font-bold tracking-tight">
                  Digital<span className="text-blue-400"> Paaji</span>
                </h1>
                <p className="text-xs text-slate-400">
                  MANAGEMENT PLATFORM
                </p>
              </div>
            </div>

            <div className="mt-24">
              <div className="inline-flex items-center gap-2 rounded-full bg-blue-400/10 border border-blue-400/20 px-4 py-2 text-xs font-semibold text-blue-300">
                <FiZap />
                SECURE ADMIN PORTAL
              </div>

              <h2 className="mt-7 text-5xl font-bold leading-[1.2] tracking-tight">
                One platform.
                <br />
                <span className="text-blue-400">Complete control.</span>
              </h2>

              <p className="mt-6 max-w-md text-[15px] leading-7 text-slate-400">
                Manage your organization, teams, permissions and operations
                through one powerful centralized administration platform.
              </p>
            </div>

            <div className="mt-12 space-y-5">
              {[
                "Advanced role-based access control",
                "Centralized team management",
                "Secure authentication system",
                "Real-time administrative control",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-emerald-400/10 flex items-center justify-center text-emerald-400">
                    <FiCheckCircle size={15} />
                  </div>
                  <span className="text-sm text-slate-300">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-6 text-xs text-slate-500">
            <span>© 2026 Digital Paaji</span>
            <span>Secure access environment</span>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-14">

          <div className="max-w-[420px] w-full mx-auto">

            <div className="lg:hidden flex items-center gap-3 mb-12">
              <div className="w-11 h-11 bg-[#101c35] text-white rounded-xl flex items-center justify-center">
                <FiShield size={23} />
              </div>
              <h1 className="text-xl font-bold text-slate-900">
                Digital <span className="text-blue-600 px-"> Paaji</span>
              </h1>
            </div>

            <div className="mb-9">
              <p className="text-sm font-semibold text-blue-600 mb-3">
                WELCOME BACK
              </p>

              <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                Sign in to your account
              </h2>

              <p className="text-sm text-slate-500 mt-3">
                Select your account type to continue.
              </p>
            </div>

            {/* ROLE SELECTOR */}
            <div className="grid grid-cols-3 gap-2 p-1.5 rounded-2xl bg-slate-100 mb-8">
              {roles.map((role) => {
                const Icon = role.icon;
                const active = selectedRole === role.id;

                return (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => {
                      setSelectedRole(role.id);
                      setError("");
                    }}
                    className={`flex flex-col items-center justify-center gap-2 py-3 px-1 rounded-xl transition-all duration-200 ${
                      active
                        ? "bg-white text-blue-600 shadow-sm"
                        : "text-slate-500 hover:text-slate-900"
                    }`}
                  >
                    <Icon size={20} />
                    <span className="text-[11px] sm:text-xs font-semibold text-center">
                      {role.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* SELECTED ROLE */}
            <div className="flex items-center gap-3 mb-7">
              <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                {activeRole && <activeRole.icon size={22} />}
              </div>

              <div>
                <h3 className="font-bold text-slate-900 text-sm">
                  {activeRole?.label} Login
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  {activeRole?.description}
                </p>
              </div>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">

              {/* EMAIL */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Email Address
                </label>

                <div className="relative">
                  <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    autoComplete="username"
                    className="w-full h-13 py-3.5 pl-11 pr-4 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  />
                </div>
              </div>

              {/* PASSWORD */}
              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-sm font-semibold text-slate-700">
                    Password
                  </label>
                </div>

                <div className="relative">
                  <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    className="w-full h-13 py-3.5 pl-11 pr-12 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  >
                    {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                  </button>
                </div>
              </div>

              {/* ERROR */}
              {error && (
                <div className="p-3.5 rounded-xl bg-red-50 border border-red-100 text-sm text-red-600">
                  {error}
                </div>
              )}

              {/* SUBMIT */}
              <button
                type="submit"
                disabled={loading}
                className="w-full h-13 rounded-xl bg-[#155eef] hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20 transition-all"
              >
                {loading ? (
                  <>
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign In
                    <FiArrowRight size={18} />
                  </>
                )}
              </button>
            </form>

            <div className="mt-9 pt-6 border-t border-slate-100 text-center">
              <p className="text-xs text-slate-400 flex items-center justify-center gap-2">
                <FiLock size={13} />
                Protected by secure authentication
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
