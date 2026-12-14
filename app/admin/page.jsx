
"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { base_url } from "@/components/utils";

import {
  FiUsers,
  FiActivity,

  FiFileText,
  FiRefreshCw,
  FiTrendingUp,
  FiCalendar,
  FiClock,
  FiCheckCircle,
  FiAlertCircle,
  FiArrowUpRight,
  FiArrowDownRight,
  FiPhone,
  FiMail,
  FiUser,
  FiBriefcase,
  FiShield,
  FiCreditCard,
  FiLayers,
  FiBarChart2,
} from "react-icons/fi";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

import { Doughnut, Line } from "react-chartjs-2";
import { FaWallet } from "react-icons/fa6";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler
);

const Page = () => {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const getDashBoardData = async () => {
    try {
      setError("");

      const response = await axios.get(
        `${base_url}/admin/auth/getadmin_dashboarddata`,
        { withCredentials: true }
      );

      if (response.data.success) {
        setDashboard(response.data);
      } else {
        setError("Unable to load dashboard");
      }
    } catch (error) {
      console.error(error);

      setError(
        error.response?.data?.message ||
        "Something went wrong while loading dashboard"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getDashBoardData();
  }, []);

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatDateTime = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount || 0);
  };

  const getLeadName = (lead) => {
    const fields = lead?.fields || {};

    return (
      fields.Name ||
      fields["Full Name"] ||
      fields["Full Name "] ||
      fields.name ||
      "Unknown Lead"
    );
  };

  const getLeadEmail = (lead) => {
    const fields = lead?.fields || {};

    return fields.Email || fields["Email Address"] || "";
  };

  const getLeadPhone = (lead) => {
    const fields = lead?.fields || {};

    return (
      fields.Phone ||
      fields["Phone Number"] ||
      fields.Mobile ||
      ""
    );
  };

  const statusStyle = {
    new: "bg-blue-50 text-blue-700 border-blue-100",
    contacted: "bg-purple-50 text-purple-700 border-purple-100",
    interested: "bg-amber-50 text-amber-700 border-amber-100",
    converted: "bg-emerald-50 text-emerald-700 border-emerald-100",
    lost: "bg-red-50 text-red-700 border-red-100",
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 p-5 md:p-8 animate-pulse">
        <div className="h-10 w-64 rounded-xl bg-slate-200" />

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-36 rounded-2xl bg-slate-200" />
          ))}
        </div>

        <div className="mt-7 grid gap-5 lg:grid-cols-3">
          <div className="h-80 rounded-2xl bg-slate-200 lg:col-span-2" />
          <div className="h-80 rounded-2xl bg-slate-200" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center bg-slate-50">
        <FiAlertCircle className="text-5xl text-red-500" />

        <h2 className="mt-4 text-xl font-bold text-slate-800">
          Dashboard Error
        </h2>

        <p className="mt-2 text-sm text-slate-500">{error}</p>

        <button
          onClick={() => {
            setLoading(true);
            getDashBoardData();
          }}
          className="mt-5 flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-white"
        >
          <FiRefreshCw />
          Retry
        </button>
      </div>
    );
  }

  if (!dashboard) return null;

  const { user, stats, charts, recentLeads = [] } = dashboard;

  const admin = user || {};
  const supAdmin = admin.sup_admin || {};

  const statCards = [
    {
      title: "Total Leads",
      value: stats.totalLeads,
      icon: FiUsers,
      color: "blue",
      description: "Total leads generated",
    },
    {
      title: "Total Follow-ups",
      value: stats.totalFollowups,
      icon: FiActivity,
      color: "purple",
      description: "Follow-up activities",
    },
    {
      title: "Wallet Balance",
      value: formatCurrency(admin.wallet),
      icon: FaWallet,
      color: "emerald",
      description: "Available wallet amount",
    },
    {
      title: "Total Forms",
      value: admin.formCount,
      icon: FiFileText,
      color: "amber",
      description: "Available form capacity",
    },
  ];

  const colors = {
    blue: "bg-blue-50 text-blue-600",
    purple: "bg-purple-50 text-purple-600",
    emerald: "bg-emerald-50 text-emerald-600",
    amber: "bg-amber-50 text-amber-600",
  };

  // Status Doughnut
  const statusChartData = {
    labels: charts.leadsByStatus.labels.map(
      (item) => item.charAt(0).toUpperCase() + item.slice(1)
    ),
    datasets: [
      {
        data: charts.leadsByStatus.data,
        backgroundColor: [
          "#3B82F6",
          "#8B5CF6",
          "#F59E0B",
          "#10B981",
          "#EF4444",
        ],
        borderWidth: 0,
        hoverOffset: 8,
      },
    ],
  };

  // Monthly leads and followups
  const monthlyChartData = {
    labels: charts.monthlyLeads.labels,
    datasets: [
      {
        label: "Leads",
        data: charts.monthlyLeads.data,
        borderColor: "#6366F1",
        backgroundColor: "rgba(99,102,241,0.08)",
        fill: true,
        tension: 0.4,
        borderWidth: 3,
        pointRadius: 3,
        pointHoverRadius: 6,
      },
      {
        label: "Follow-ups",
        data: charts.monthlyFollowups.data,
        borderColor: "#10B981",
        backgroundColor: "rgba(16,185,129,0.06)",
        fill: true,
        tension: 0.4,
        borderWidth: 3,
        pointRadius: 3,
        pointHoverRadius: 6,
      },
    ],
  };

  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      intersect: false,
      mode: "index",
    },
    plugins: {
      legend: {
        position: "top",
        align: "end",
        labels: {
          usePointStyle: true,
          padding: 20,
        },
      },
      tooltip: {
        backgroundColor: "#111827",
        padding: 12,
        cornerRadius: 8,
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: {
          color: "#94A3B8",
          maxRotation: 0,
          autoSkip: true,
        },
      },
      y: {
        beginAtZero: true,
        ticks: {
          precision: 0,
          color: "#94A3B8",
        },
        grid: {
          color: "#F1F5F9",
        },
      },
    },
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "72%",
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          usePointStyle: true,
          padding: 18,
          color: "#64748B",
        },
      },
    },
  };

  const isExpired =
    admin.validity && new Date(admin.validity) < new Date();

  const validityDays = admin.validity
    ? Math.ceil(
        (new Date(admin.validity).getTime() - Date.now()) /
        (1000 * 60 * 60 * 24)
      )
    : null;

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 md:p-6 lg:p-8">

      {/* Header */}
      <div className="mb-7 flex flex-col justify-between gap-4 md:flex-row md:items-center">

        <div>
          <div className="flex items-center gap-2 text-sm font-semibold text-indigo-600">
            <FiBarChart2 />
            Admin Workspace
          </div>

          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
            Dashboard Overview
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Monitor your business, leads and team performance.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">

          <div className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 shadow-sm">
            <p className="text-xs text-slate-400">Today</p>
            <p className="text-sm font-semibold text-slate-700">
              {formatDate(new Date())}
            </p>
          </div>

          <button
            onClick={() => {
              setLoading(true);
              getDashBoardData();
            }}
            className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
          >
            <FiRefreshCw />
            Refresh
          </button>

        </div>
      </div>

      {/* Profile Banner */}
      <div className="relative mb-7 overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-700 via-indigo-600 to-violet-600 p-6 text-white shadow-lg md:p-8">

        <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full bg-white/10" />
        <div className="absolute -bottom-28 right-48 h-64 w-64 rounded-full bg-white/10" />

        <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">

          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/15 text-3xl font-bold uppercase">
              {admin.name?.charAt(0) || "A"}
            </div>

            <div>
              <p className="text-sm text-indigo-100">
                Welcome back,
              </p>

              <h2 className="mt-1 text-2xl font-bold capitalize">
                {admin.name}
              </h2>

              <div className="mt-2 flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-white/20 bg-white/15 px-3 py-1 text-xs font-semibold uppercase">
                  {admin.role}
                </span>

                <span className="flex items-center gap-1 rounded-full bg-emerald-400/20 px-3 py-1 text-xs font-semibold text-emerald-100">
                  <FiCheckCircle />
                  {admin.status}
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">

            <div className="rounded-xl border border-white/15 bg-white/10 p-4">
              <FiLayers className="mb-2 text-xl text-indigo-100" />
              <p className="text-xs text-indigo-100">Field Limit</p>
              <h3 className="mt-1 text-xl font-bold">
                {admin.fieldscount ?? 0}
              </h3>
            </div>

            <div className="rounded-xl border border-white/15 bg-white/10 p-4">
              <FiFileText className="mb-2 text-xl text-indigo-100" />
              <p className="text-xs text-indigo-100">Form Limit</p>
              <h3 className="mt-1 text-xl font-bold">
                {admin.formCount ?? 0}
              </h3>
            </div>

            <div className="col-span-2 rounded-xl border border-white/15 bg-white/10 p-4 sm:col-span-1">
              <FiCalendar className="mb-2 text-xl text-indigo-100" />
              <p className="text-xs text-indigo-100">Valid Until</p>
              <h3 className="mt-1 text-sm font-bold">
                {formatDate(admin.validity)}
              </h3>
            </div>

          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        {statCards.map((card, index) => {
          const Icon = card.icon;

          return (
            <div
              key={index}
              className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-center justify-between">
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl text-xl ${colors[card.color]}`}>
                  <Icon />
                </div>

                <FiArrowUpRight className="text-lg text-slate-300 group-hover:text-indigo-500" />
              </div>

              <p className="mt-5 text-sm font-medium text-slate-500">
                {card.title}
              </p>

              <h3 className="mt-1 text-3xl font-bold text-slate-900">
                {card.value ?? 0}
              </h3>

              <p className="mt-2 text-xs text-slate-400">
                {card.description}
              </p>
            </div>
          );
        })}

      </div>

      {/* Charts */}
      <div className="mb-7 grid grid-cols-1 gap-5 lg:grid-cols-3">

        {/* Monthly chart */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6 lg:col-span-2">

          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Performance Analytics
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Monthly leads and follow-up comparison
              </p>
            </div>

            <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
              <FiTrendingUp className="text-xl" />
            </div>
          </div>

          <div className="h-[310px]">
            <Line
              data={monthlyChartData}
              options={lineOptions}
            />
          </div>

        </div>

        {/* Status chart */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">

          <h2 className="text-lg font-bold text-slate-900">
            Leads by Status
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Current lead distribution
          </p>

          <div className="relative mt-5 h-[280px]">
            <Doughnut
              data={statusChartData}
              options={doughnutOptions}
            />

            <div className="pointer-events-none absolute inset-x-0 top-[34%] flex flex-col items-center">
              <h3 className="text-3xl font-bold text-slate-900">
                {stats.totalLeads}
              </h3>
              <p className="text-xs text-slate-400">
                Total Leads
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* Lower section */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">

        {/* Recent Leads */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm xl:col-span-2">

          <div className="flex items-center justify-between border-b border-slate-100 p-5">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Recent Leads
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Latest leads generated in your workspace
              </p>
            </div>

            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <FiUsers className="text-xl" />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left">

              <thead className="bg-slate-50">
                <tr>
                  <th className="px-5 py-4 text-xs font-semibold uppercase text-slate-500">
                    Lead Details
                  </th>

                  <th className="px-5 py-4 text-xs font-semibold uppercase text-slate-500">
                    Contact
                  </th>

                  <th className="px-5 py-4 text-xs font-semibold uppercase text-slate-500">
                    Status
                  </th>

                  <th className="px-5 py-4 text-xs font-semibold uppercase text-slate-500">
                    Created
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">

                {recentLeads.length > 0 ? (
                  recentLeads.map((lead) => {
                    const name = getLeadName(lead);

                    return (
                      <tr key={lead._id} className="transition hover:bg-slate-50">

                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-50 font-bold text-indigo-600">
                              {String(name).charAt(0).toUpperCase()}
                            </div>

                            <div>
                              <p className="text-sm font-semibold text-slate-800">
                                {name}
                              </p>
                              <p className="text-xs text-slate-400">
                                ID: {lead._id.slice(-8)}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-5 py-4">
                          {getLeadEmail(lead) && (
                            <p className="mb-1 flex items-center gap-2 text-xs text-slate-600">
                              <FiMail className="text-slate-400" />
                              {getLeadEmail(lead)}
                            </p>
                          )}

                          {getLeadPhone(lead) && (
                            <p className="flex items-center gap-2 text-xs text-slate-600">
                              <FiPhone className="text-slate-400" />
                              {getLeadPhone(lead)}
                            </p>
                          )}

                          {!getLeadEmail(lead) && !getLeadPhone(lead) && (
                            <span className="text-xs text-slate-400">
                              No contact
                            </span>
                          )}
                        </td>

                        <td className="px-5 py-4">
                          <span className={`whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-semibold capitalize ${statusStyle[lead.status] || "bg-slate-100 text-slate-600"}`}>
                            {lead.status}
                          </span>
                        </td>

                        <td className="whitespace-nowrap px-5 py-4 text-xs text-slate-600">
                          {formatDateTime(lead.createdAt)}
                        </td>

                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan="4" className="py-12 text-center text-sm text-slate-400">
                      No leads found
                    </td>
                  </tr>
                )}

              </tbody>
            </table>
          </div>

          <div className="border-t border-slate-100 px-5 py-4 text-xs text-slate-400">
            Showing latest {recentLeads.length} leads
          </div>

        </div>

        {/* Admin Account */}
        <div className="space-y-5">

          {/* Account Details */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

            <h2 className="text-lg font-bold text-slate-900">
              Account Information
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Your registered admin details
            </p>

            <div className="mt-5 space-y-4">

              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-slate-100 p-2 text-slate-600">
                  <FiUser />
                </div>

                <div className="min-w-0">
                  <p className="text-xs text-slate-400">Admin Name</p>
                  <p className="mt-1 break-words text-sm font-semibold capitalize text-slate-800">
                    {admin.name}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-slate-100 p-2 text-slate-600">
                  <FiMail />
                </div>

                <div className="min-w-0">
                  <p className="text-xs text-slate-400">Email Address</p>
                  <p className="mt-1 break-all text-sm font-semibold text-slate-800">
                    {admin.email}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-slate-100 p-2 text-slate-600">
                  <FiPhone />
                </div>

                <div>
                  <p className="text-xs text-slate-400">Phone Number</p>
                  <p className="mt-1 text-sm font-semibold text-slate-800">
                    {admin.phone}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-slate-100 p-2 text-slate-600">
                  <FiBriefcase />
                </div>

                <div>
                  <p className="text-xs text-slate-400">Business Category</p>
                  <p className="mt-1 text-sm font-semibold capitalize text-slate-800">
                    {admin.bizcategory}
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Super Admin */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                <FiShield className="text-xl" />
              </div>

              <div>
                <h2 className="font-bold text-slate-900">
                  Connected Super Admin
                </h2>
                <p className="text-xs text-slate-400">
                  Your account manager
                </p>
              </div>
            </div>

            {supAdmin._id ? (
              <div className="mt-5 space-y-3">

                <p className="text-sm font-semibold capitalize text-slate-800">
                  {supAdmin.name}
                </p>

                <p className="flex items-center gap-2 break-all text-xs text-slate-500">
                  <FiMail />
                  {supAdmin.email}
                </p>

                <p className="flex items-center gap-2 text-xs text-slate-500">
                  <FiPhone />
                  {supAdmin.phone}
                </p>

              </div>
            ) : (
              <p className="mt-5 text-sm text-slate-400">
                No Super Admin connected
              </p>
            )}
          </div>

          {/* Account Validity */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-amber-50 p-3 text-amber-600">
                <FiCreditCard className="text-xl" />
              </div>

              <div>
                <h2 className="font-bold text-slate-900">
                  Account Validity
                </h2>

                <p className="text-xs text-slate-400">
                  Subscription information
                </p>
              </div>
            </div>

            <div className="mt-5">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">
                  Valid Until
                </span>

                <span className="font-semibold text-slate-800">
                  {formatDate(admin.validity)}
                </span>
              </div>

              <div className="mt-4 flex items-center justify-between rounded-xl bg-slate-50 p-3">
                <span className="text-sm text-slate-500">
                  Remaining Days
                </span>

                <span className={`text-lg font-bold ${
                  isExpired || validityDays === null
                    ? "text-red-500"
                    : validityDays <= 7
                    ? "text-amber-600"
                    : "text-emerald-600"
                }`}>
                  {validityDays === null
                    ? "N/A"
                    : isExpired
                    ? "Expired"
                    : `${validityDays} Days`}
                </span>
              </div>

              <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">
                {isExpired ? (
                  <FiAlertCircle className="text-red-500" />
                ) : (
                  <FiCheckCircle className="text-emerald-500" />
                )}

                {isExpired
                  ? "Your account validity has expired."
                  : "Your account validity is active."}
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Footer */}
      <div className="mt-8 flex flex-wrap justify-between gap-2 text-xs text-slate-400">
        <p>TracklyCRM Admin Dashboard</p>
        <p>Last refreshed: {formatDateTime(new Date())}</p>
      </div>

    </div>
  );
};

export default Page;
