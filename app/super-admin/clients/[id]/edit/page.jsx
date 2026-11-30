
"use client";

import { base_url } from "@/components/utils";
import axios from "axios";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { BiWallet } from "react-icons/bi";
import {
  FiUser,
  FiMail,
  FiPhone,

  FiCalendar,
  FiUsers,
  FiEdit2,
  FiSave,
  FiX,
  FiCheckCircle,
  FiAlertCircle,
  FiRefreshCw,
} from "react-icons/fi";
import { toast } from "react-toastify";


const Page = () => {
  const { id } = useParams();

  const [adminData, setAdminData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    wallet: 0,
    active: true,
  });

  const fetchAdmin = async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        `${base_url}/admin/auth/getsingleadmin/${id}`
      );

      const data = response.data;

      if (data.success) {
        setAdminData(data.adminData);

        setFormData({
          name: data.adminData.name || "",
          wallet: data.adminData.wallet || 0,
          active: data.adminData.active,
        });
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Failed to fetch admin"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) fetchAdmin();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === "wallet" ? Number(value) : value,
    }));
  };

  const handleSave = async () => {
    if (!formData.name.trim()) {
      toast.error("Name is required");
      return;
    }

    if (!Number.isFinite(formData.wallet) || formData.wallet < 0) {
      toast.error("Enter a valid wallet amount");
      return;
    }

    try {
      setSaving(true);

      // Change this URL according to your backend update route.
      const response = await axios.put(
        `${base_url}/admin/auth/updateadmin/${id}`,
        {
          name: formData.name,
          wallet: formData.wallet,
          active: formData.active,
        }
      );

      const data = response.data;

      if (data.success) {
        toast.success(data.message || "Admin updated successfully");

        setAdminData((prev) =>
          prev ? { ...prev, ...formData } : prev
        );

        setIsEditing(false);
        fetchAdmin();
      } else {
        toast.error(data.message || "Update failed");
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Something went wrong"
      );
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    if (!adminData) return;

    setFormData({
      name: adminData.name,
      wallet: adminData.wallet,
      active: adminData.active,
    });

    setIsEditing(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <FiRefreshCw className="animate-spin text-3xl text-indigo-600" />
      </div>
    );
  }

  if (!adminData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <FiAlertCircle className="text-4xl text-red-500 mx-auto mb-3" />
          <h2 className="text-xl font-bold text-slate-800">
            Admin not found
          </h2>
          <button
            onClick={fetchAdmin}
            className="mt-4 bg-indigo-600 text-white px-5 py-2 rounded-lg"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <p className="text-sm text-indigo-600 font-semibold mb-1">
              SUPER ADMIN / ADMINS
            </p>

            <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
              Admin Details
            </h1>

            <p className="text-sm text-slate-500 mt-1">
              Manage admin profile, wallet and account status.
            </p>
          </div>

          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-xl font-semibold shadow-lg shadow-indigo-200 transition"
            >
              <FiEdit2 />
              Edit Details
            </button>
          ) : (
            <div className="flex gap-2">
              <button
                onClick={handleCancel}
                disabled={saving}
                className="flex items-center gap-2 px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 font-semibold"
              >
                <FiX /> Cancel
              </button>

              <button
                onClick={handleSave}
                disabled={saving}
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-green-600 hover:bg-green-700 text-white font-semibold disabled:opacity-60"
              >
                {saving ? (
                  <FiRefreshCw className="animate-spin" />
                ) : (
                  <FiSave />
                )}
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          )}
        </div>

        {/* Profile Card */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 md:p-7 shadow-sm mb-6">
          <div className="flex flex-col sm:flex-row items-center gap-5">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-3xl font-bold shadow-lg">
              {adminData.name?.charAt(0).toUpperCase()}
            </div>

            <div className="text-center sm:text-left flex-1">
              <h2 className="text-2xl font-bold text-slate-900">
                {adminData.name}
              </h2>

              <p className="text-slate-500 text-sm mt-1">
                {adminData.email}
              </p>

              <div className="flex justify-center sm:justify-start mt-3">
                <span
                  className={`flex items-center gap-2 text-xs font-bold px-3 py-1.5 rounded-full ${
                    adminData.active
                      ? "bg-green-50 text-green-700"
                      : "bg-red-50 text-red-600"
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      adminData.active ? "bg-green-500" : "bg-red-500"
                    }`}
                  />
                  {adminData.active ? "ACTIVE ACCOUNT" : "INACTIVE ACCOUNT"}
                </span>
              </div>
            </div>

            <div className="text-center bg-indigo-50 rounded-xl px-6 py-4">
              <p className="text-xs font-semibold text-indigo-500">
                ADMIN ID
              </p>
              <p className="text-sm font-bold text-indigo-900 mt-1">
                {adminData._id.slice(-8)}
              </p>
            </div>
          </div>
        </div>

        {/* Editable Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Personal Details */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <h3 className="font-bold text-lg text-slate-900 mb-6 flex items-center gap-2">
              <FiUser className="text-indigo-600" />
              Personal Information
            </h3>

            <div className="space-y-5">
              <div>
                <label className="text-sm font-semibold text-slate-600 mb-2 block">
                  Full Name
                </label>

                <div className="relative">
                  <FiUser className="absolute left-3 top-3.5 text-slate-400" />

                  <input
                    name="name"
                    value={isEditing ? formData.name : adminData.name}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-indigo-500 outline-none disabled:text-slate-500 disabled:cursor-not-allowed"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-600 mb-2 block">
                  Email Address
                </label>

                <div className="relative">
                  <FiMail className="absolute left-3 top-3.5 text-slate-400" />

                  <input
                    value={adminData.email}
                    disabled
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 bg-slate-100 text-slate-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-600 mb-2 block">
                  Phone Number
                </label>

                <div className="relative">
                  <FiPhone className="absolute left-3 top-3.5 text-slate-400" />

                  <input
                    value={adminData.phone}
                    disabled
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 bg-slate-100 text-slate-500 outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Wallet */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <h3 className="font-bold text-lg text-slate-900 mb-6 flex items-center gap-2">
              <BiWallet className="text-green-600" />
              Wallet Management
            </h3>

            <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-700 p-6 text-white mb-5">
              <p className="text-indigo-100 text-sm font-medium">
                Current Wallet Balance
              </p>

              <h2 className="text-4xl font-bold mt-2">
                ₹{Number(adminData.wallet).toLocaleString("en-IN")}
              </h2>

              <p className="text-xs text-indigo-100 mt-3">
                Available account balance
              </p>
            </div>

            <label className="text-sm font-semibold text-slate-600 mb-2 block">
              Wallet Amount (₹)
            </label>

            <input
              type="number"
              name="wallet"
              min="0"
              step="1"
              value={isEditing ? formData.wallet : adminData.wallet}
              onChange={handleChange}
              disabled={!isEditing}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-indigo-500 outline-none disabled:text-slate-500"
            />

            <p className="text-xs text-slate-400 mt-2">
              {isEditing
                ? "Update the wallet balance and save your changes."
                : "Click Edit Details to modify the wallet balance."}
            </p>
          </div>

          {/* Account Settings */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <h3 className="font-bold text-lg text-slate-900 mb-6 flex items-center gap-2">
              <FiCheckCircle className="text-indigo-600" />
              Account Settings
            </h3>

            <div className="flex items-center justify-between gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
              <div>
                <p className="font-semibold text-slate-800">
                  Account Status
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Enable or disable this admin account.
                </p>
              </div>

              <button
                type="button"
                disabled={!isEditing}
                onClick={() =>
                  setFormData((prev) => ({
                    ...prev,
                    active: !prev.active,
                  }))
                }
                className={`relative w-14 h-7 rounded-full transition-colors ${
                  (isEditing ? formData.active : adminData.active)
                    ? "bg-green-500"
                    : "bg-slate-300"
                } disabled:cursor-not-allowed`}
              >
                <span
                  className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow transition-all ${
                    (isEditing ? formData.active : adminData.active)
                      ? "left-8"
                      : "left-1"
                  }`}
                />
              </button>
            </div>

            <div className="mt-4">
              <span
                className={`text-sm font-bold ${
                  (isEditing ? formData.active : adminData.active)
                    ? "text-green-600"
                    : "text-red-500"
                }`}
              >
                {(isEditing ? formData.active : adminData.active)
                  ? "Account is Active"
                  : "Account is Inactive"}
              </span>
            </div>
          </div>

          {/* Account Information */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <h3 className="font-bold text-lg text-slate-900 mb-6 flex items-center gap-2">
              <FiCalendar className="text-orange-500" />
              Account Information
            </h3>

            <div className="space-y-5">
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-500">
                  Valid Until
                </span>
                <span className="text-sm font-semibold text-slate-800">
                  {new Date(adminData.validity).toLocaleDateString("en-IN")}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-500 flex items-center gap-2">
                  <FiUsers /> Subuser Limit
                </span>
                <span className="text-sm font-semibold text-slate-800">
                  {adminData.subusercreate}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-500">
                  Field Creation Limit
                </span>
                <span className="text-sm font-semibold text-slate-800">
                  {adminData.filedsCreates}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-500">
                  Created At
                </span>
                <span className="text-sm font-semibold text-slate-800">
                  {new Date(adminData.createdAt).toLocaleDateString("en-IN")}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Save Button */}
        {isEditing && (
          <div className="flex justify-end gap-3 mt-6">
            <button
              onClick={handleCancel}
              disabled={saving}
              className="px-5 py-3 rounded-xl border border-slate-200 bg-white text-slate-700 font-semibold"
            >
              Cancel
            </button>

            <button
              onClick={handleSave}
              disabled={saving}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold disabled:opacity-60"
            >
              <FiSave />
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Page;
