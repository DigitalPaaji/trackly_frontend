
"use client";

import React, { useState } from "react";
import axios from "axios";
import { base_url } from "@/components/utils";
import { useSearchParams, useRouter } from "next/navigation";
import { toast } from "react-toastify";

import {
  FiUser,
  FiMail,
  FiPhone,
  FiLock,
  FiEye,
  FiEyeOff,
  FiBriefcase,
  FiUserPlus,
  FiArrowLeft,
  FiCheckCircle,
} from "react-icons/fi";

const BUSINESS_CATEGORIES = [
  "Retail & Shopping",
  "Restaurant & Food",
  "Healthcare & Medical",
  "Education & Training",
  "Real Estate",
  "Travel & Tourism",
  "Beauty & Wellness",
  "Professional Services",
  "Automobile & Automotive",
  "Manufacturing & Industry",
  "IT & Software",
  "Other",
];

const Page = () => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const supAdminId = searchParams.get("sid");

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    bizcategory: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { name, phone, email, password, bizcategory } = formData;

    if (!name.trim() || !phone.trim() || !email.trim() || !password || !bizcategory) {
      return toast.error("Please fill all required fields");
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return toast.error("Please enter a valid email address");
    }

    if (!/^\d{10,15}$/.test(phone)) {
      return toast.error("Please enter a valid phone number (10-15 digits)");
    }

    if (password.length < 6) {
      return toast.error("Password must be at least 6 characters");
    }

    try {
      setLoading(true);

      const response = await axios.post(
        `${base_url}/super-admin/users/create/user`,
        {
          ...formData,
        },
        {
          withCredentials: true,
        }
      );

      if (response.data?.success) {
        toast.success(response.data.message || "Account created successfully!");

        setFormData({
          name: "",
          phone: "",
          email: "",
          password: "",
          bizcategory: "",
        });

        // Redirect if needed
        // router.push("/login");
      } else {
        toast.error(response.data?.message || "Registration failed");
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition";

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center p-4 md:p-8">

      <div className="w-full max-w-2xl">

        {/* HEADER */}
        <div className="text-center mb-7">
          <div className="w-16 h-16 rounded-2xl bg-blue-600 text-white flex items-center justify-center text-3xl mx-auto shadow-lg shadow-blue-600/20">
            <FiUserPlus />
          </div>

          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mt-4">
            Create Your Account
          </h1>

          <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm">
            Register your business and get started with TracklyCRM.
          </p>
        </div>

        {/* FORM CARD */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-800 p-5 md:p-8">

          <div className="mb-6">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">
              Personal & Business Details
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Enter your details to create a new account.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* NAME */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Full Name <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className={inputClass}
                  autoComplete="name"
                  required
                />
              </div>
            </div>

            {/* PHONE */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Phone Number <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <FiPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                  className={inputClass}
                  autoComplete="tel"
                  required
                />
              </div>
            </div>

            {/* EMAIL */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Email Address <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email address"
                  className={inputClass}
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Password <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a password"
                  className={`${inputClass} pr-12`}
                  autoComplete="new-password"
                  required
                  minLength={6}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-600"
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>

              <p className="text-xs text-gray-400 mt-1.5">
                Password must contain at least 6 characters.
              </p>
            </div>

            {/* BUSINESS CATEGORY */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Business Category <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <FiBriefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />

                <select
                  name="bizcategory"
                  value={formData.bizcategory}
                  onChange={handleChange}
                  className={`${inputClass} appearance-none cursor-pointer`}
                  required
                >
                  <option value="">Select business category</option>

                  {BUSINESS_CATEGORIES.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>

                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                  ▼
                </div>
              </div>
            </div>

            {/* SUPER ADMIN INFO */}
            {supAdminId && (
              <div className="flex items-start gap-3 p-4 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900">
                <FiCheckCircle className="text-blue-600 text-xl mt-0.5 shrink-0" />

                <div>
                  <p className="text-sm font-semibold text-blue-800 dark:text-blue-300">
                    Connected Registration
                  </p>
                  <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">
                    Your account will be associated with the referring Super Admin.
                  </p>
                </div>
              </div>
            )}

            {/* SUBMIT */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-lg shadow-blue-600/20 transition disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Creating Account...
                </>
              ) : (
                <>
                  <FiUserPlus className="text-lg" />
                  Create Account
                </>
              )}
            </button>

          </form>
        </div>

        <p className="text-center text-xs text-gray-400 mt-5">
          By creating an account, you agree to use TracklyCRM according to its terms and policies.
        </p>

      </div>
    </div>
  );
};

export default Page;
