
"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

import { Line, Doughnut, Bar } from "react-chartjs-2";

import {
  FiUsers,
  FiPhone,
  FiMail,
  FiMessageCircle,
  FiUserCheck,
  FiRefreshCw,
  FiCalendar,
  FiArrowUpRight,

  FiClock,
  FiCheckCircle,
  FiAlertCircle,
} from "react-icons/fi";

import { base_url } from "@/components/utils";
import { FaWallet } from "react-icons/fa6";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler
);

const STATUS_COLORS = [
  "#64748b",
  "#3b82f6",
  "#f59e0b",
  "#10b981",
  "#ef4444",
];

const currency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount || 0);

const Dashboard = () => {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      const { data } = await axios.get(
        `${base_url}/user/auth/getdashboard`,
        { withCredentials: true }
      );

      if (data.success) {
        setDashboard(data);
      } else {
        setError(data.message || "Unable to load dashboard");
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-sm text-slate-500 mt-4">
            Loading dashboard...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-5">
        <div className="bg-white border rounded-2xl p-8 text-center max-w-md w-full">
          <FiAlertCircle className="text-red-500 text-4xl mx-auto" />
          <h2 className="font-bold text-xl mt-3">Dashboard Error</h2>
          <p className="text-sm text-slate-500 mt-2">{error}</p>
          <button
            onClick={fetchDashboard}
            className="mt-5 bg-emerald-700 text-white px-5 py-2.5 rounded-xl"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const user = dashboard?.user || {};
  const stats = dashboard?.stats || {};
  const charts = dashboard?.charts || {};
  const recentLeads = dashboard?.recentLeads || [];
  const admin = user?.sup_admin || {};

  const monthlyLeads = charts?.monthlyLeads || {
    labels: [],
    data: [],
  };

  const monthlyFollowups = charts?.monthlyFollowups || {
    labels: [],
    data: [],
  };

  const leadsByStatus = charts?.leadsByStatus || {
    labels: [],
    data: [],
  };

  const commonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: "#0f172a",
        padding: 12,
        titleFont: { size: 12 },
        bodyFont: { size: 13 },
        cornerRadius: 8,
      },
    },
    scales: {
      x: {
        grid: { display: false },
        border: { display: false },
        ticks: {
          color: "#94a3b8",
          font: { size: 11 },
        },
      },
      y: {
        beginAtZero: true,
        border: { display: false },
        grid: { color: "#f1f5f9" },
        ticks: {
          precision: 0,
          color: "#94a3b8",
          font: { size: 11 },
        },
      },
    },
  };

  const monthlyLineData = {
    labels: monthlyLeads.labels,
    datasets: [
      {
        label: "Leads",
        data: monthlyLeads.data,
        borderColor: "#059669",
        backgroundColor: "rgba(5, 150, 105, 0.10)",
        fill: true,
        tension: 0.4,
        borderWidth: 2.5,
        pointRadius: 3,
        pointHoverRadius: 6,
      },
      {
        label: "Follow-ups",
        data: monthlyFollowups.data,
        borderColor: "#f59e0b",
        backgroundColor: "rgba(245, 158, 11, 0.08)",
        fill: true,
        tension: 0.4,
        borderWidth: 2.5,
        pointRadius: 3,
        pointHoverRadius: 6,
      },
    ],
  };

  const monthlyBarData = {
    labels: monthlyLeads.labels,
    datasets: [
      {
        label: "Leads",
        data: monthlyLeads.data,
        backgroundColor: "#059669",
        borderRadius: 6,
        barThickness: 13,
      },
      {
        label: "Follow-ups",
        data: monthlyFollowups.data,
        backgroundColor: "#fbbf24",
        borderRadius: 6,
        barThickness: 13,
      },
    ],
  };

  const statusData = {
    labels: leadsByStatus.labels.map(
      (status) => status.charAt(0).toUpperCase() + status.slice(1)
    ),
    datasets: [
      {
        data: leadsByStatus.data,
        backgroundColor: STATUS_COLORS,
        borderWidth: 0,
        hoverOffset: 8,
      },
    ],
  };

  const statusTotal = leadsByStatus.data.reduce(
    (total, count) => total + count,
    0
  );

  const statusOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "72%",
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#0f172a",
        padding: 12,
      },
    },
  };

  const lineOptions = {
    ...commonOptions,
    plugins: {
      ...commonOptions.plugins,
      legend: {
        display: true,
        position: "top",
        align: "end",
        labels: {
          usePointStyle: true,
          boxWidth: 7,
          color: "#64748b",
          padding: 18,
        },
      },
    },
  };

  const barOptions = {
    ...commonOptions,
    plugins: {
      ...commonOptions.plugins,
      legend: {
        display: true,
        position: "top",
        align: "end",
        labels: {
          usePointStyle: true,
          boxWidth: 7,
          color: "#64748b",
        },
      },
    },
  };

  const statCards = [
    {
      title: "Total Leads",
      value: stats.totalLeads || 0,
      icon: <FiUsers />,
      color: "bg-emerald-50 text-emerald-700",
      description: "All your created leads",
    },
    {
      title: "Total Follow-ups",
      value: stats.totalFollowups || 0,
      icon: <FiCalendar />,
      color: "bg-blue-50 text-blue-700",
      description: "All recorded follow-ups",
    },
    {
      title: "Converted Leads",
      value:
        leadsByStatus.data[
          leadsByStatus.labels.indexOf("converted")
        ] || 0,
      icon: <FiCheckCircle />,
      color: "bg-green-50 text-green-700",
      description: "Successfully converted",
    },
    {
      title: "Wallet Balance",
      value: currency(user.wallet),
      icon: <FaWallet />,
      color: "bg-amber-50 text-amber-700",
      description: "Available wallet amount",
    },
  ];

  const formatDate = (date) => {
    if (!date) return "-";
    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const statusClass = {
    new: "bg-slate-100 text-slate-700",
    contacted: "bg-blue-100 text-blue-700",
    interested: "bg-amber-100 text-amber-700",
    converted: "bg-emerald-100 text-emerald-700",
    lost: "bg-red-100 text-red-700",
  };

  const phone = String(admin.phone || "").replace(/\D/g, "");

  return (
    <div className="min-h-screen bg-[#f7f9fc] p-4 md:p-7">
      <div className="max-w-[1500px] mx-auto space-y-6">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="text-sm text-slate-500">
              Dashboard / Overview
            </p>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mt-1">
              Welcome back, {user.name}!
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Here's what's happening with your business.
            </p>
          </div>

          <button
            onClick={fetchDashboard}
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 shadow-sm"
          >
            <FiRefreshCw />
            Refresh Dashboard
          </button>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {statCards.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm"
            >
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm text-slate-500 font-medium">
                    {item.title}
                  </p>
                  <h2 className="text-2xl font-bold text-slate-900 mt-3">
                    {item.value}
                  </h2>
                </div>
                <div className={`p-3 rounded-xl text-xl ${item.color}`}>
                  {item.icon}
                </div>
              </div>
              <p className="text-xs text-slate-400 mt-3">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">

          {/* Monthly line chart */}
          <div className="xl:col-span-2 bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
            <div className="flex flex-wrap justify-between gap-2 mb-5">
              <div>
                <h2 className="font-bold text-slate-900">
                  Business Overview
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Monthly leads and follow-up activity
                </p>
              </div>
              <span className="text-xs bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-lg h-fit">
                Last 12 months
              </span>
            </div>

            <div className="h-[300px]">
              <Line
                data={monthlyLineData}
                options={lineOptions}
              />
            </div>
          </div>

          {/* Doughnut chart */}
          <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
            <h2 className="font-bold text-slate-900">
              Leads by Status
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Current lead distribution
            </p>

            <div className="relative h-[230px] mt-5">
              <Doughnut
                data={statusData}
                options={statusOptions}
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <h3 className="text-3xl font-bold text-slate-900">
                  {statusTotal}
                </h3>
                <p className="text-xs text-slate-400">
                  Total Leads
                </p>
              </div>
            </div>

            <div className="space-y-3 mt-5">
              {leadsByStatus.labels.map((status, index) => (
                <div
                  key={status}
                  className="flex items-center justify-between text-sm"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{
                        backgroundColor: STATUS_COLORS[index],
                      }}
                    />
                    <span className="text-slate-600 capitalize">
                      {status}
                    </span>
                  </div>
                  <span className="font-semibold text-slate-800">
                    {leadsByStatus.data[index] || 0}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Monthly bar chart */}
        <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
          <h2 className="font-bold text-slate-900">
            Monthly Performance
          </h2>
          <p className="text-xs text-slate-500 mt-1 mb-5">
            Compare your monthly leads and follow-ups
          </p>

          <div className="h-[280px]">
            <Bar data={monthlyBarData} options={barOptions} />
          </div>
        </div>

        {/* Recent Leads */}
        <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
          <div className="p-5 flex items-center justify-between">
            <div>
              <h2 className="font-bold text-slate-900">
                Recent Leads
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Your latest created leads
              </p>
            </div>
            <span className="text-xs text-slate-500">
              Latest {recentLeads.length}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
                <tr>
                  <th className="px-5 py-4">Lead Name</th>
                  <th className="px-5 py-4">Email</th>
                  <th className="px-5 py-4">Phone</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Next Follow-up</th>
                  <th className="px-5 py-4">Created</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {recentLeads.length > 0 ? (
                  recentLeads.map((lead) => (
                    <tr key={lead._id} className="hover:bg-slate-50">
                      <td className="px-5 py-4 font-semibold text-slate-800">
                        {lead.fields?.["Full Name"] || "Unnamed"}
                      </td>
                      <td className="px-5 py-4 text-slate-600">
                        {lead.fields?.Email || "-"}
                      </td>
                      <td className="px-5 py-4 text-slate-600">
                        {lead.fields?.["Phone Number"] || "-"}
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={`px-2.5 py-1 rounded-lg text-xs font-semibold capitalize ${
                            statusClass[lead.status] ||
                            "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {lead.status}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-slate-600">
                        {formatDate(lead.nextFollowup)}
                      </td>
                      <td className="px-5 py-4 text-slate-600">
                        {formatDate(lead.createdAt)}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="6"
                      className="text-center py-10 text-slate-400"
                    >
                      No leads found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Super Admin Contact */}
        <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
          <div className="bg-gradient-to-r from-slate-900 to-emerald-900 p-5 md:p-6 text-white">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-2xl">
                <FiUserCheck />
              </div>
              <div>
                <p className="text-xs text-emerald-100">
                  Account Support
                </p>
                <h2 className="text-xl font-bold">
                  Connect with Super Admin
                </h2>
              </div>
            </div>
            <p className="text-sm text-slate-300 mt-3">
              Contact your account administrator for account,
              package, wallet and technical support.
            </p>
          </div>

          <div className="p-5 md:p-6">
            {admin?._id ? (
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center text-2xl font-bold">
                    {admin.name?.charAt(0)?.toUpperCase() || "A"}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      {admin.name}
                    </h3>
                    <p className="text-xs text-slate-500">
                      Your Super Administrator
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                  {admin.phone && (
                    <a
                      href={`tel:${admin.phone}`}
                      className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-50 text-emerald-800 hover:bg-emerald-100 text-sm font-semibold"
                    >
                      <FiPhone />
                      Call Admin
                    </a>
                  )}

                  {admin.email && (
                    <a
                      href={`mailto:${admin.email}`}
                      className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100 text-sm font-semibold"
                    >
                      <FiMail />
                      Email Admin
                    </a>
                  )}

                  {phone && (
                    <a
                      href={`https://wa.me/${phone}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-green-50 text-green-700 hover:bg-green-100 text-sm font-semibold"
                    >
                      <FiMessageCircle />
                      WhatsApp
                      <FiArrowUpRight />
                    </a>
                  )}
                </div>
              </div>
            ) : (
              <div className="text-center py-5">
                <p className="text-sm text-slate-500">
                  No Super Admin is linked to this account.
                </p>
              </div>
            )}

            {admin?._id && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-6">
                {admin.phone && (
                  <div className="flex items-center gap-3 bg-slate-50 rounded-xl p-4">
                    <FiPhone className="text-emerald-700" />
                    <div className="min-w-0">
                      <p className="text-xs text-slate-400">
                        Mobile Number
                      </p>
                      <p className="text-sm font-semibold text-slate-800 break-all">
                        {admin.phone}
                      </p>
                    </div>
                  </div>
                )}

                {admin.email && (
                  <div className="flex items-center gap-3 bg-slate-50 rounded-xl p-4">
                    <FiMail className="text-emerald-700" />
                    <div className="min-w-0">
                      <p className="text-xs text-slate-400">
                        Email Address
                      </p>
                      <p className="text-sm font-semibold text-slate-800 break-all">
                        {admin.email}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="text-center text-xs text-slate-400 py-3">
          Dashboard data is based on your account activity.
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
