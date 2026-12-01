
"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { base_url } from "@/components/utils";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

import { Bar, Doughnut, Line } from "react-chartjs-2";

import {
  FaUsers,
  FaCalendarCheck,
  FaClock,
  FaExclamationCircle,
  FaArrowRight,
  FaUser,
  FaEnvelope,
  FaPhone,
  FaChartLine,
  FaSyncAlt,
} from "react-icons/fa";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler
);

const Page = () => {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const getDashboard = async () => {
    try {
      setError("");

      const response = await axios.get(
        `${base_url}/subuser/auth/get_dashboard`,
        { withCredentials: true }
      );

      if (response.data.success) {
        setDashboard(response.data);
      }
    } catch (error) {
      console.error(error);
      setError(
        error.response?.data?.message || "Unable to load dashboard data"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getDashboard();
  }, []);

  const stats = dashboard?.stats;

  const statCards = [
    {
      title: "Total Leads",
      value: stats?.totalLeads ?? 0,
      icon: <FaUsers />,
      color: "blue",
      description: "Leads created by you",
    },
    {
      title: "Total Follow-ups",
      value: stats?.totalFollowups ?? 0,
      icon: <FaCalendarCheck />,
      color: "purple",
      description: "Follow-up notes created",
    },
    {
      title: "Upcoming Follow-ups",
      value: stats?.upcomingFollowups ?? 0,
      icon: <FaClock />,
      color: "orange",
      description: "Scheduled follow-ups",
    },
    {
      title: "Overdue Follow-ups",
      value: stats?.overdueFollowups ?? 0,
      icon: <FaExclamationCircle />,
      color: "red",
      description: "Pending follow-ups",
    },
  ];

  const colors = {
    blue: "bg-blue-50 text-blue-600",
    purple: "bg-purple-50 text-purple-600",
    orange: "bg-orange-50 text-orange-600",
    red: "bg-red-50 text-red-600",
  };

  const leadStatusOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          usePointStyle: true,
          padding: 20,
        },
      },
    },
    cutout: "70%",
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { precision: 0 },
        grid: { color: "#f1f5f9" },
      },
      x: {
        grid: { display: false },
      },
    },
  };

  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { precision: 0 },
        grid: { color: "#f1f5f9" },
      },
      x: {
        grid: { display: false },
      },
    },
  };

  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 p-6">
        <div className="animate-pulse space-y-6">
          <div className="h-9 w-56 rounded-lg bg-slate-200" />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="h-32 rounded-2xl bg-slate-200" />
            ))}
          </div>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <div className="h-80 rounded-2xl bg-slate-200" />
            <div className="h-80 rounded-2xl bg-slate-200" />
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 bg-slate-50 p-6">
        <FaExclamationCircle className="text-4xl text-red-500" />
        <p className="text-center text-slate-600">{error}</p>
        <button
          onClick={getDashboard}
          className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-7">

        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-800">
              Dashboard
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Welcome back! Here's your performance overview.
            </p>
          </div>

          <button
            onClick={getDashboard}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 shadow-sm transition hover:bg-slate-100"
          >
            <FaSyncAlt />
            Refresh
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {statCards.map((item, index) => (
            <div
              key={index}
              className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div className="text-sm font-semibold text-slate-500">
                  {item.title}
                </div>
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl text-xl ${colors[item.color]}`}
                >
                  {item.icon}
                </div>
              </div>

              <div className="mt-4 text-3xl font-bold text-slate-800">
                {item.value.toLocaleString("en-IN")}
              </div>

              <p className="mt-1 text-xs text-slate-400">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">

          {/* Lead Status */}
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="mb-5">
              <h2 className="text-lg font-bold text-slate-800">
                Lead Status
              </h2>
              <p className="text-sm text-slate-400">
                Overview of your lead pipeline
              </p>
            </div>

            <div className="relative h-[280px]">
              {dashboard?.charts?.leadStatus && (
                <Doughnut
                  data={dashboard.charts.leadStatus}
                  options={leadStatusOptions}
                />
              )}
            </div>
          </div>

          {/* Monthly Leads */}
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="mb-5">
              <h2 className="text-lg font-bold text-slate-800">
                Monthly Leads
              </h2>
              <p className="text-sm text-slate-400">
                New leads created over the last 6 months
              </p>
            </div>

            <div className="h-[280px]">
              {dashboard?.charts?.monthlyLeads && (
                <Bar
                  data={dashboard.charts.monthlyLeads}
                  options={barOptions}
                />
              )}
            </div>
          </div>

          {/* Monthly Followups */}
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm lg:col-span-2">
            <div className="mb-5">
              <h2 className="text-lg font-bold text-slate-800">
                Monthly Follow-ups
              </h2>
              <p className="text-sm text-slate-400">
                Follow-up activity over the last 6 months
              </p>
            </div>

            <div className="h-[280px]">
              {dashboard?.charts?.monthlyFollowups && (
                <Line
                  data={dashboard.charts.monthlyFollowups}
                  options={lineOptions}
                />
              )}
            </div>
          </div>
        </div>

        {/* Recent Leads */}
        <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5">
            <div>
              <h2 className="text-lg font-bold text-slate-800">
                Recent Leads
              </h2>
              <p className="text-sm text-slate-400">
                Your recently created leads
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm font-semibold text-blue-600">
              <FaChartLine />
              {dashboard?.recentLeads?.length ?? 0} Records
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left">
              <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-5 py-4">Lead Details</th>
                  <th className="px-5 py-4">Phone</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Next Follow-up</th>
                  <th className="px-5 py-4">Created</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {dashboard?.recentLeads?.length > 0 ? (
                  dashboard.recentLeads.map((lead) => (
                    <tr key={lead._id} className="transition hover:bg-slate-50">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                            <FaUser />
                          </div>
                          <div>
                            <p className="font-semibold text-slate-800">
                              {lead.fields?.["Full Name"] || "Unknown"}
                            </p>
                            <p className="flex items-center gap-1 text-xs text-slate-400">
                              <FaEnvelope />
                              {lead.fields?.Email || "-"}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4 text-sm text-slate-600">
                        <span className="flex items-center gap-2">
                          <FaPhone className="text-slate-400" />
                          {lead.fields?.["Phone Number"] || "-"}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                            lead.status === "converted"
                              ? "bg-green-50 text-green-600"
                              : lead.status === "lost"
                              ? "bg-red-50 text-red-600"
                              : lead.status === "interested"
                              ? "bg-amber-50 text-amber-600"
                              : lead.status === "contacted"
                              ? "bg-purple-50 text-purple-600"
                              : "bg-blue-50 text-blue-600"
                          }`}
                        >
                          {lead.status}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-sm text-slate-600">
                        {formatDate(lead.nextFollowup)}
                      </td>

                      <td className="px-5 py-4 text-sm text-slate-600">
                        {formatDate(lead.createdAt)}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="px-5 py-12 text-center text-sm text-slate-400">
                      No leads found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Page;
