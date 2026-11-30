
"use client";

import React, { useState } from "react";
import axios from "axios";
import {
  FiUser,
  FiMail,
  FiPhone,
  FiLock,
  FiEye,
  FiEyeOff,
  FiArrowLeft,
  FiPlus,
  FiLoader,
  FiCheckCircle,
  FiAlertCircle,
  FiShield,
} from "react-icons/fi";
import { base_url } from "@/components/utils";

const page = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({
    type: "",
    text: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setMessage({ type: "", text: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: "", text: "" });

    if (!form.name.trim() || !form.email.trim() ||
        !form.phone.trim() || !form.password) {
      return setMessage({
        type: "error",
        text: "Please fill all fields.",
      });
    }

    if (form.password.length < 6) {
      return setMessage({
        type: "error",
        text: "Password must be at least 6 characters.",
      });
    }

    if (!/^\d{10}$/.test(form.phone)) {
      return setMessage({
        type: "error",
        text: "Please enter a valid 10 digit phone number.",
      });
    }

    try {
      setLoading(true);

      const response = await axios.post(
        `${base_url}/admin/auth/create`,
        {
          name: form.name.trim(),
          email: form.email.trim().toLowerCase(),
          phone: form.phone.trim(),
          password: form.password,
        },
        {
          withCredentials: true,
        }
      );

      setMessage({
        type: "success",
        text: response.data.message || "Admin created successfully!",
      });

      setForm({
        name: "",
        email: "",
        phone: "",
        password: "",
      });

    } catch (error) {
      setMessage({
        type: "error",
        text:
          error.response?.data?.message ||
          "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-gray-50/70 py-3.5 pl-11 pr-4 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-50";

  const fields = [
    {
      name: "name",
      label: "Full Name",
      placeholder: "Enter admin name",
      icon: <FiUser />,
      type: "text",
    },
    {
      name: "email",
      label: "Email Address",
      placeholder: "admin@example.com",
      icon: <FiMail />,
      type: "email",
    },
    {
      name: "phone",
      label: "Phone Number",
      placeholder: "Enter 10 digit mobile number",
      icon: <FiPhone />,
      type: "tel",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f7f8fc] px-4 py-8 sm:px-8">

      <div className="mx-auto max-w-4xl">

        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => window.history.back()}
            className="mb-5 flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-indigo-600"
          >
            <FiArrowLeft />
            Back
          </button>

          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-100">
              <FiShield size={25} />
            </div>

            <div>
              <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                Create Admin
              </h1>
              <p className="mt-1 text-sm text-gray-500">
                Add a new administrator to your management system.
              </p>
            </div>
          </div>
        </div>

        {/* Form Card */}
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">

          <div className="border-b border-gray-100 px-6 py-5 sm:px-8">
            <h2 className="font-semibold text-gray-900">
              Admin Information
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              Enter the details below to create a new admin account.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="p-6 sm:p-8">

            {/* Notification */}
            {message.text && (
              <div
                className={`mb-6 flex items-start gap-3 rounded-xl border p-4 text-sm ${
                  message.type === "success"
                    ? "border-green-100 bg-green-50 text-green-700"
                    : "border-red-100 bg-red-50 text-red-600"
                }`}
              >
                {message.type === "success" ? (
                  <FiCheckCircle className="mt-0.5 shrink-0" size={18} />
                ) : (
                  <FiAlertCircle className="mt-0.5 shrink-0" size={18} />
                )}

                {message.text}
              </div>
            )}

            {/* Basic Details */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

              {fields.map((field) => (
                <div key={field.name}>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    {field.label}
                    <span className="ml-1 text-red-500">*</span>
                  </label>

                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                      {field.icon}
                    </span>

                    <input
                      type={field.type}
                      name={field.name}
                      value={form[field.name]}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      required
                      autoComplete="off"
                      className={inputClass}
                    />
                  </div>
                </div>
              ))}

              {/* Password */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Password
                  <span className="ml-1 text-red-500">*</span>
                </label>

                <div className="relative">
                  <FiLock
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Create a password"
                    required
                    minLength={6}
                    autoComplete="new-password"
                    className={`${inputClass} pr-12`}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-indigo-600"
                  >
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>

                <p className="mt-2 text-xs text-gray-400">
                  Minimum 6 characters required.
                </p>
              </div>

            </div>

            {/* Account Validity */}
            <div className="mt-7 rounded-xl border border-indigo-100 bg-indigo-50/60 p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-sm">
                  <FiShield size={19} />
                </div>

                <div>
                  <p className="text-sm font-semibold text-gray-800">
                    Account Validity
                  </p>
                  <p className="mt-0.5 text-xs text-gray-500">
                    Automatically set to 2 months from the creation date.
                  </p>
                </div>

                <span className="ml-auto rounded-lg bg-indigo-100 px-3 py-1.5 text-xs font-semibold text-indigo-700">
                  2 Months
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-8 flex flex-col-reverse gap-3 border-t border-gray-100 pt-6 sm:flex-row sm:justify-end">

              <button
                type="button"
                onClick={() => {
                  setForm({
                    name: "",
                    email: "",
                    phone: "",
                    password: "",
                  });
                  setMessage({ type: "", text: "" });
                }}
                disabled={loading}
                className="rounded-xl border border-gray-200 px-6 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
              >
                Reset
              </button>

              <button
                type="submit"
                disabled={loading}
                className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-100 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <FiLoader className="animate-spin" />
                    Creating...
                  </>
                ) : (
                  <>
                    <FiPlus size={18} />
                    Create Admin
                  </>
                )}
              </button>

            </div>

          </form>
        </div>

        <p className="mt-5 text-center text-xs text-gray-400">
          Admin Management System
        </p>

      </div>
    </div>
  );
};

export default page;
