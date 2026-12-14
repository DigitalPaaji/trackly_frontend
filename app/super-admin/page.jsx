
"use client";

import React, { useCallback, useEffect, useState } from "react";
import { base_url } from "@/components/utils";
import axios from "axios";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

import {
  FiUsers,
  FiUserCheck,
  FiUserPlus,
  FiUser,
  FiLayers,
  FiFileText,
  FiDollarSign,
  FiTrendingUp,
  FiCopy,
  FiShare2,
  FiMessageCircle,
  FiRefreshCw,
  FiCalendar,
  FiCheckCircle,
  FiXCircle,
  FiClock,
  FiExternalLink,
  FiLink,
} from "react-icons/fi";

const Page = () => {
  const { supadmin } = useSelector((state) => state.superAdmin);

  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  const superAdminId = dashboard?.superAdmin?._id || supadmin?._id;

  const loginLink =
    typeof window !== "undefined" && superAdminId
      ? `${window.location.origin}/register?sid=${superAdminId}`
      : "";

  const fetchDashboardData = useCallback(async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        `${base_url}/super-admin/auth/dashboard`,
        { withCredentials: true }
      );

      if (response.data?.success) {
        setDashboard(response.data);
      } else {
        toast.error(response.data?.message || "Unable to fetch dashboard");
      }
    } catch (error) {
      console.error("Dashboard error:", error);
      toast.error(
        error.response?.data?.message || "Failed to load dashboard"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  // Copy registration link
  const copyRegisterLink = async () => {
    if (!loginLink) {
      toast.error("Super Admin ID not found");
      return;
    }

    try {
      await navigator.clipboard.writeText(loginLink);
      setCopied(true);
      toast.success("Registration link copied!");

      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      toast.error("Unable to copy link");
    }
  };

  // Share registration link
  const shareRegisterLink = async () => {
    if (!loginLink) {
      toast.error("Super Admin ID not found");
      return;
    }

    const shareData = {
      title: "Create Your Account",
      text: "Register using this link and connect with our Super Admin.",
      url: loginLink,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await copyRegisterLink();
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        toast.error("Unable to share registration link");
      }
    }
  };

  // WhatsApp share
  const shareOnWhatsApp = () => {
    if (!loginLink) {
      toast.error("Super Admin ID not found");
      return;
    }

    const message = encodeURIComponent(
      `Create your account using this registration link:\n${loginLink}`
    );

    window.open(
      `https://wa.me/?text=${message}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const stats = dashboard?.stats || {};
  const charts = dashboard?.charts || {};

  const statCards = [
    {
      title: "Total Users",
      value: stats.totalUsers || 0,
      icon: <FiUsers />,
      color: "blue",
    },
    {
      title: "Total Admins",
      value: stats.totalAdmins || 0,
      icon: <FiUserCheck />,
      color: "purple",
    },
    {
      title: "Sub Users",
      value: stats.totalSubusers || 0,
      icon: <FiUserPlus />,
      color: "orange",
    },
    {
      title: "Normal Users",
      value: stats.totalNormalUsers || 0,
      icon: <FiUser />,
      color: "cyan",
    },
    {
      title: "Total Leads",
      value: stats.totalLeads || 0,
      icon: <FiTrendingUp />,
      color: "green",
    },
    {
      title: "Total Followups",
      value: stats.totalFollowups || 0,
      icon: <FiCalendar />,
      color: "pink",
    },
    {
      title: "Total Forms",
      value: stats.totalForms || 0,
      icon: <FiLayers />,
      color: "indigo",
    },
    {
      title: "Total Field Limits",
      value: stats.totalFieldLimits || 0,
      icon: <FiFileText />,
      color: "yellow",
    },
    {
      title: "Total Wallet",
      value: `₹${Number(stats.totalWallet || 0).toLocaleString("en-IN")}`,
      icon: <FiDollarSign />,
      color: "emerald",
    },
    {
      title: "Active Users",
      value: stats.activeUsers || 0,
      icon: <FiCheckCircle />,
      color: "green",
    },
  ];

  const statusColors = {
    new: "bg-blue-500",
    contacted: "bg-yellow-500",
    interested: "bg-purple-500",
    converted: "bg-green-500",
    lost: "bg-red-500",
  };

  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const getLeadName = (lead) => {
    const fields = lead?.fields || {};

    return (
      fields["Full Name"] ||
      fields["Full name"] ||
      fields["Name"] ||
      fields["Single Line Text"] ||
      "Unnamed Lead"
    );
  };

  const getLeadEmail = (lead) => {
    const fields = lead?.fields || {};
    return fields.Email || fields.email || "-";
  };

  if (loading && !dashboard) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="mt-4 text-gray-500">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 p-4 md:p-6 space-y-6">

      {/* HEADER */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
            Super Admin Dashboard
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage your users, admins, leads and business performance.
          </p>
        </div>

        <button
          onClick={fetchDashboardData}
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
        >
          <FiRefreshCw />
          Refresh Dashboard
        </button>
      </div>

      {/* SUPER ADMIN PROFILE + REGISTRATION LINK */}
      <div className="rounded-2xl overflow-hidden bg-gradient-to-r from-indigo-700 via-blue-700 to-cyan-600 text-white shadow-lg">
        <div className="p-5 md:p-7">
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6">

            <div>
              <p className="text-sm text-blue-100 mb-2">
                Welcome back, Super Admin
              </p>

              <h2 className="text-2xl md:text-3xl font-bold">
                {dashboard?.superAdmin?.name || supadmin?.name || "Super Admin"}
              </h2>

              <div className="flex flex-wrap gap-x-5 gap-y-2 mt-3 text-sm text-blue-100">
                <span>{dashboard?.superAdmin?.email || supadmin?.email}</span>
                <span>{dashboard?.superAdmin?.phone || supadmin?.phone}</span>
              </div>
            </div>

            <div className="w-full xl:max-w-xl bg-white/10 border border-white/20 rounded-2xl p-4 backdrop-blur-sm">
              <div className="flex items-center gap-2 mb-3">
                <FiLink className="text-xl" />
                <h3 className="font-semibold">
                  Create User Registration Link
                </h3>
              </div>

              <p className="text-xs text-blue-100 mb-3">
                Share this link so new users can register under your channel.
              </p>

              <div className="flex items-center bg-white rounded-xl p-1.5 gap-2">
                <input
                  readOnly
                  value={loginLink}
                  placeholder="Registration link loading..."
                  className="min-w-0 flex-1 px-2 py-2 text-xs sm:text-sm text-gray-700 outline-none bg-transparent"
                />

                <button
                  onClick={copyRegisterLink}
                  disabled={!loginLink}
                  className="shrink-0 flex items-center gap-2 px-3 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold disabled:opacity-50"
                >
                  {copied ? <FiCheckCircle /> : <FiCopy />}
                  <span>{copied ? "Copied" : "Copy"}</span>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2 mt-3">
                <button
                  onClick={shareRegisterLink}
                  disabled={!loginLink}
                  className="flex items-center justify-center gap-2 rounded-xl py-2.5 bg-white text-blue-700 font-semibold text-sm hover:bg-blue-50 disabled:opacity-50 transition"
                >
                  <FiShare2 />
                  Share Link
                </button>

                <button
                  onClick={shareOnWhatsApp}
                  disabled={!loginLink}
                  className="flex items-center justify-center gap-2 rounded-xl py-2.5 bg-green-500 hover:bg-green-600 text-white font-semibold text-sm disabled:opacity-50 transition"
                >
                  <FiMessageCircle />
                  WhatsApp
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* STATISTICS */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">
            Business Overview
          </h2>
          <span className="text-xs text-gray-500">All channel data</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-3 md:gap-4">
          {statCards.map((item, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl p-4 shadow-sm hover:shadow-md transition"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 truncate">
                    {item.title}
                  </p>

                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mt-2">
                    {item.value}
                  </h3>
                </div>

                <div className={`w-10 h-10 shrink-0 rounded-xl flex items-center justify-center text-xl bg-${item.color}-100 text-${item.color}-600`}>
                  {item.icon}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* USER STATUS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-gray-900 rounded-2xl p-5 border border-gray-100 dark:border-gray-800">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-green-100 text-green-600 flex items-center justify-center text-xl">
              <FiCheckCircle />
            </div>
            <div>
              <p className="text-sm text-gray-500">Accepted Users</p>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                {stats.acceptedUsers || 0}
              </h3>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl p-5 border border-gray-100 dark:border-gray-800">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-red-100 text-red-600 flex items-center justify-center text-xl">
              <FiXCircle />
            </div>
            <div>
              <p className="text-sm text-gray-500">Rejected Users</p>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                {stats.rejectedUsers || 0}
              </h3>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl p-5 border border-gray-100 dark:border-gray-800">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center text-xl">
              <FiClock />
            </div>
            <div>
              <p className="text-sm text-gray-500">Active Users</p>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                {stats.activeUsers || 0}
              </h3>
            </div>
          </div>
        </div>
      </div>

      {/* CHARTS */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">

        {/* MONTHLY LEADS */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl p-5 border border-gray-100 dark:border-gray-800">
          <h3 className="font-bold text-gray-900 dark:text-white mb-5">
            Monthly Leads & Followups
          </h3>

          <div className="flex items-center gap-4 mb-4 text-xs">
            <span className="flex items-center gap-2 text-gray-500">
              <span className="w-3 h-3 rounded-full bg-blue-600" />
              Leads
            </span>
            <span className="flex items-center gap-2 text-gray-500">
              <span className="w-3 h-3 rounded-full bg-emerald-500" />
              Followups
            </span>
          </div>

          <div className="h-56 flex items-end gap-2 border-b border-gray-200 dark:border-gray-700 overflow-x-auto">
            {(charts.monthlyLeads?.labels || []).map((month, index) => {
              const lead = charts.monthlyLeads?.data?.[index] || 0;
              const followup = charts.monthlyFollowups?.data?.[index] || 0;

              const maxValue = Math.max(
                1,
                ...((charts.monthlyLeads?.data || [])),
                ...((charts.monthlyFollowups?.data || []))
              );

              return (
                <div
                  key={month}
                  className="min-w-[32px] flex-1 h-full flex flex-col justify-end items-center"
                >
                  <div className="flex items-end gap-1 w-full justify-center h-[85%]">
                    <div
                      title={`Leads: ${lead}`}
                      className="w-2.5 sm:w-4 bg-blue-600 rounded-t-md min-h-0.5"
                      style={{ height: `${(lead / maxValue) * 100}%` }}
                    />
                    <div
                      title={`Followups: ${followup}`}
                      className="w-2.5 sm:w-4 bg-emerald-500 rounded-t-md min-h-0.5"
                      style={{ height: `${(followup / maxValue) * 100}%` }}
                    />
                  </div>

                  <span className="text-[9px] sm:text-[10px] text-gray-500 mt-2 mb-2 whitespace-nowrap">
                    {month.split(" ")[0]}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* LEADS BY STATUS */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl p-5 border border-gray-100 dark:border-gray-800">
          <h3 className="font-bold text-gray-900 dark:text-white mb-5">
            Leads By Status
          </h3>

          <div className="space-y-5">
            {(charts.leadsByStatus?.labels || []).map((status, index) => {
              const count = charts.leadsByStatus?.data?.[index] || 0;
              const total = Math.max(1, stats.totalLeads || 0);
              const percentage = (count / total) * 100;

              return (
                <div key={status}>
                  <div className="flex justify-between mb-2">
                    <span className="capitalize text-sm text-gray-600 dark:text-gray-300">
                      {status}
                    </span>
                    <span className="text-sm font-semibold text-gray-900 dark:text-white">
                      {count}
                    </span>
                  </div>

                  <div className="h-2.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${statusColors[status] || "bg-blue-500"}`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* USERS BY ROLE */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl p-5 border border-gray-100 dark:border-gray-800">
        <h3 className="font-bold text-gray-900 dark:text-white mb-5">
          Users By Role
        </h3>

        <div className="grid grid-cols-3 gap-3">
          {(charts.usersByRole?.labels || []).map((role, index) => {
            const count = charts.usersByRole?.data?.[index] || 0;

            return (
              <div
                key={role}
                className="rounded-xl bg-gray-50 dark:bg-gray-800 p-4 text-center"
              >
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {role}
                </p>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mt-2">
                  {count}
                </h3>
              </div>
            );
          })}
        </div>
      </div>

      {/* RECENT USERS */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden">
        <div className="p-5 border-b border-gray-100 dark:border-gray-800">
          <h3 className="font-bold text-gray-900 dark:text-white">
            Recent Users
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 dark:bg-gray-800 text-gray-500">
              <tr>
                <th className="p-4">User</th>
                <th className="p-4">Role</th>
                <th className="p-4">Forms</th>
                <th className="p-4">Fields</th>
                <th className="p-4">Wallet</th>
                <th className="p-4">Status</th>
                <th className="p-4">Validity</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {(dashboard?.recentUsers || []).map((user) => (
                <tr key={user._id}>
                  <td className="p-4">
                    <p className="font-semibold text-gray-900 dark:text-white">
                      {user.name}
                    </p>
                    <p className="text-xs text-gray-500">{user.email}</p>
                  </td>

                  <td className="p-4 capitalize text-gray-600 dark:text-gray-300">
                    {user.role}
                  </td>

                  <td className="p-4 text-gray-600 dark:text-gray-300">
                    {user.formCount || 0}
                  </td>

                  <td className="p-4 text-gray-600 dark:text-gray-300">
                    {user.fieldscount || 0}
                  </td>

                  <td className="p-4 font-semibold text-gray-900 dark:text-white">
                    ₹{Number(user.wallet || 0).toLocaleString("en-IN")}
                  </td>

                  <td className="p-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                      user.status === "accept"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}>
                      {user.status}
                    </span>
                  </td>

                  <td className="p-4 text-gray-500 whitespace-nowrap">
                    {formatDate(user.validity)}
                  </td>
                </tr>
              ))}

              {!dashboard?.recentUsers?.length && (
                <tr>
                  <td colSpan="7" className="text-center p-6 text-gray-500">
                    No users found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* RECENT LEADS */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden">
        <div className="p-5 border-b border-gray-100 dark:border-gray-800">
          <h3 className="font-bold text-gray-900 dark:text-white">
            Recent Leads
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 dark:bg-gray-800 text-gray-500">
              <tr>
                <th className="p-4">Lead Name</th>
                <th className="p-4">Email</th>
                <th className="p-4">Status</th>
                <th className="p-4">Created</th>
                <th className="p-4">Next Followup</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {(dashboard?.recentLeads || []).map((lead) => (
                <tr key={lead._id}>
                  <td className="p-4 font-semibold text-gray-900 dark:text-white">
                    {getLeadName(lead)}
                  </td>

                  <td className="p-4 text-gray-500">
                    {getLeadEmail(lead)}
                  </td>

                  <td className="p-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs capitalize text-white ${
                      statusColors[lead.status] || "bg-gray-500"
                    }`}>
                      {lead.status}
                    </span>
                  </td>

                  <td className="p-4 text-gray-500 whitespace-nowrap">
                    {formatDate(lead.createdAt)}
                  </td>

                  <td className="p-4 text-gray-500 whitespace-nowrap">
                    {formatDate(lead.nextFollowup)}
                  </td>
                </tr>
              ))}

              {!dashboard?.recentLeads?.length && (
                <tr>
                  <td colSpan="5" className="text-center p-6 text-gray-500">
                    No leads found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* RECENT FOLLOWUPS */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden">
        <div className="p-5 border-b border-gray-100 dark:border-gray-800">
          <h3 className="font-bold text-gray-900 dark:text-white">
            Recent Followups
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 dark:bg-gray-800 text-gray-500">
              <tr>
                <th className="p-4">Lead</th>
                <th className="p-4">Email</th>
                <th className="p-4">Note</th>
                <th className="p-4">Status</th>
                <th className="p-4">Date</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {(dashboard?.recentFollowups || []).map((followup) => (
                <tr key={followup._id}>
                  <td className="p-4 font-semibold text-gray-900 dark:text-white">
                    {getLeadName(followup.lead_id)}
                  </td>

                  <td className="p-4 text-gray-500">
                    {getLeadEmail(followup.lead_id)}
                  </td>

                  <td className="p-4 text-gray-600 dark:text-gray-300 max-w-xs truncate">
                    {followup.note}
                  </td>

                  <td className="p-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs capitalize text-white ${
                      statusColors[followup.lead_id?.status] || "bg-gray-500"
                    }`}>
                      {followup.lead_id?.status || "-"}
                    </span>
                  </td>

                  <td className="p-4 text-gray-500 whitespace-nowrap">
                    {formatDate(followup.createdAt)}
                  </td>
                </tr>
              ))}

              {!dashboard?.recentFollowups?.length && (
                <tr>
                  <td colSpan="5" className="text-center p-6 text-gray-500">
                    No followups found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

export default Page;
