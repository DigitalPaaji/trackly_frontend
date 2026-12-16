
"use client";

import React, { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import {
  FiShield,
  FiUser,
  FiLock,
  FiMail,
  FiEye,
  FiEyeOff,
  FiArrowRight,
  FiCheckCircle,
  FiLayers,
  FiZap,
  FiUserPlus,
} from "react-icons/fi";
import { base_url } from "@/components/utils";
import { toast } from "react-toastify";

const LoginPage = () => {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError("");
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.email.trim() || !formData.password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        `${base_url}/all/login`,
        {
          email: formData.email.trim(),
          password: formData.password,
        },
        {
          withCredentials: true,
        }
      );
    const data = await response.data;
      console.log(data)
    if(data.success){
      router.replace(data.path)
      toast.success(data.message)
    }
    else{
      if(data.code=="003"){
        toast.info("Your account in processing")
      }else if (data.code=="004"){
        setError(`Your account in Rejected,"${data.reject_reson}"`)
        
      }else{
        setError(data.message)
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

            {/* BRAND */}

            <div className="flex items-center gap-3">

              <div className=" p-3 bg-white/10 border border-white/15 rounded-2xl flex items-center justify-center">
              <img src="/logo.webp" alt="" className="h-10"  />
              </div>

              <div>
                <h1 className="text-xl font-bold tracking-tight">
                  Trackly<span className="text-blue-400"> CRM</span>
                </h1>

                <p className="text-xs text-slate-400">
                  MANAGEMENT PLATFORM
                </p>
              </div>

            </div>

            {/* HERO */}

            <div className="mt-24">

              <div className="inline-flex items-center gap-2 rounded-full bg-blue-400/10 border border-blue-400/20 px-4 py-2 text-xs font-semibold text-blue-300">
                <FiZap />
                SECURE ADMIN PORTAL
              </div>

              <h2 className="mt-7 text-5xl font-bold leading-[1.2] tracking-tight">
                One platform.
                <br />
                <span className="text-blue-400">
                  Complete control.
                </span>
              </h2>

              <p className="mt-6 max-w-md text-[15px] leading-7 text-slate-400">
                Manage your organization, teams, permissions and
                operations through one powerful centralized
                administration platform.
              </p>

            </div>

            {/* FEATURES */}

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

                  <span className="text-sm text-slate-300">
                    {item}
                  </span>

                </div>

              ))}

            </div>

          </div>

          {/* FOOTER */}

          <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-6 text-xs text-slate-500">
            <span>© 2026 Digital Paaji</span>
            <span>Secure access environment</span>
          </div>

        </div>

        {/* RIGHT SIDE */}

        <div className="flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-14">

          <div className="max-w-[420px] w-full mx-auto">

            {/* MOBILE BRAND */}

            <div className="lg:hidden flex items-center gap-3 mb-12">

              <div className="w-11 h-11 bg-[#101c35] text-white rounded-xl flex items-center justify-center">
                <FiShield size={23} />
              </div>

              <h1 className="text-xl font-bold text-slate-900">
                Digital <span className="text-blue-600">Paaji</span>
              </h1>

            </div>

            {/*   HEADING      */}

            <div className="mb-9">

              <p className="text-sm font-semibold text-blue-600 mb-3">
                WELCOME BACK
              </p>

              <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                Sign in to your account
              </h2>

              <p className="text-sm text-slate-500 mt-3">
                Enter your credentials to access your workspace.
              </p>

            </div>



            {/* LOGIN TYPE */}

            <div className="flex items-center gap-3 mb-7">

              <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <FiUser size={22} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm">
                  Account Login
                </h3> 
                <p className="text-xs text-slate-500 mt-1">
                 Panel
                </p>
              </div>

            </div>

            {/* LOGIN FORM */}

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
                    required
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
                    required
                    className="w-full h-13 py-3.5 pl-11 pr-12 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <FiEyeOff size={18} />
                    ) : (
                      <FiEye size={18} />
                    )}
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

            {/* REGISTER ACCOUNT LINK */}

            <div className="mt-7 text-center">

              <p className="text-sm text-slate-500">
                Don't have an account?{" "}

                <button
                  type="button"
                  onClick={() => router.push("/register")}
                  className="inline-flex items-center gap-1 font-semibold text-blue-600 hover:text-blue-700 transition"
                >
                  <FiUserPlus size={15} />
                  Register Account
                </button>

              </p>

            </div>

            {/* FOOTER */}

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
