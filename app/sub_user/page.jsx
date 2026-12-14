
"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { base_url } from "@/components/utils";

import {
  FiUsers,
  FiUserPlus,
  FiCalendar,
  FiClock,
  FiAlertCircle,
  FiRefreshCw,
  FiTrendingUp,
  FiCheckCircle,
  FiActivity,
  FiArrowUpRight,
  FiPhone,
  FiMail,
  FiMessageSquare,
  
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
import { BiCalendarCheck } from "react-icons/bi";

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

  const fetchData = async () => {
    try {
      setError("");

      const response = await axios.get(
        `${base_url}/sub_user/auth/dashboard`,
        {
          withCredentials: true,
        }
      );

      if (response.data.success) {
        setDashboard(response.data.data);
      }
    } catch (error) {
      console.error(error);
      setError(
        error.response?.data?.message ||
        "Unable to load dashboard data"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatTime = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getLeadName = (lead) => {
    if (!lead?.fields) return "Unknown Lead";

    return (
      lead.fields.Name ||
      lead.fields["Full Name"] ||
      lead.fields["Full Name "] ||
      Object.values(lead.fields)[0] ||
      "Unknown Lead"
    );
  };

  const getLeadEmail = (lead) => {
    if (!lead?.fields) return "";

    return (
      lead.fields.Email ||
      lead.fields["Email Address"] ||
      ""
    );
  };

  const getLeadPhone = (lead) => {
    if (!lead?.fields) return "";

    return (
      lead.fields.Phone ||
      lead.fields["Phone Number"] ||
      lead.fields.Mobile ||
      ""
    );
  };

  const statusColors = {
    new: "bg-blue-100 text-blue-700",
    contacted: "bg-purple-100 text-purple-700",
    interested: "bg-amber-100 text-amber-700",
    converted: "bg-emerald-100 text-emerald-700",
    lost: "bg-red-100 text-red-700",
  };

  const statCards = dashboard
    ? [
        {
          title: "Total Leads",
          value: dashboard.cards.totalLeads,
          icon: FiUsers,
          color: "blue",
          description: "All leads created",
        },
        {
          title: "Total Follow-ups",
          value: dashboard.cards.totalFollowups,
          icon: FiActivity,
          color: "purple",
          description: "Follow-up activities",
        },
        {
          title: "Today's Follow-ups",
          value: dashboard.cards.todayFollowups,
          icon: FiCalendar,
          color: "amber",
          description: "Scheduled for today",
        },
        {
          title: "Upcoming Follow-ups",
          value: dashboard.cards.upcomingFollowups,
          icon: BiCalendarCheck,
          color: "emerald",
          description: "Scheduled after today",
        },
        {
          title: "Overdue Follow-ups",
          value: dashboard.cards.overdueFollowups,
          icon: FiAlertCircle,
          color: "red",
          description: "Pending previous follow-ups",
        },
      ]
    : [];

  const colorClasses = {
    blue: {
      icon: "bg-blue-50 text-blue-600",
      border: "hover:border-blue-200",
    },
    purple: {
      icon: "bg-purple-50 text-purple-600",
      border: "hover:border-purple-200",
    },
    amber: {
      icon: "bg-amber-50 text-amber-600",
      border: "hover:border-amber-200",
    },
    emerald: {
      icon: "bg-emerald-50 text-emerald-600",
      border: "hover:border-emerald-200",
    },
    red: {
      icon: "bg-red-50 text-red-600",
      border: "hover:border-red-200",
    },
  };

  // Chart: Leads by status
  const statusChartData = dashboard
    ? {
        labels: dashboard.charts.statusChart.labels.map(
          (item) =>
            item.charAt(0).toUpperCase() + item.slice(1)
        ),
        datasets: [
          {
            label: "Leads",
            data: dashboard.charts.statusChart.datasets[0].data,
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
      }
    : null;

  // Chart: Monthly leads
  const monthlyChartData = dashboard
    ? {
        labels: dashboard.charts.monthlyChart.labels,
        datasets: [
          {
            label: "Total Leads",
            data: dashboard.charts.monthlyChart.datasets[0].data,
            borderColor: "#6366F1",
            backgroundColor: "rgba(99, 102, 241, 0.10)",
            fill: true,
            tension: 0.4,
            borderWidth: 3,
            pointRadius: 4,
            pointHoverRadius: 7,
            pointBackgroundColor: "#6366F1",
          },
        ],
      }
    : null;

  const monthlyOptions = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      intersect: false,
      mode: "index",
    },
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: "#111827",
        padding: 12,
        cornerRadius: 8,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: "#9CA3AF",
          maxRotation: 0,
          autoSkip: true,
        },
      },
      y: {
        beginAtZero: true,
        ticks: {
          precision: 0,
          color: "#9CA3AF",
        },
        grid: {
          color: "#F1F5F9",
        },
      },
    },
  };

  const statusOptions = {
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
          font: {
            size: 12,
          },
        },
      },
    },
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 p-4 md:p-7">
        <div className="animate-pulse space-y-6">
          <div className="h-10 w-64 rounded-lg bg-slate-200" />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
            {[1, 2, 3, 4, 5].map((item) => (
              <div
                key={item}
                className="h-32 rounded-2xl bg-slate-200"
              />
            ))}
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            <div className="h-80 rounded-2xl bg-slate-200 lg:col-span-2" />
            <div className="h-80 rounded-2xl bg-slate-200" />
          </div>

          <div className="h-72 rounded-2xl bg-slate-200" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center bg-slate-50 p-6">
        <div className="rounded-2xl bg-red-50 p-5">
          <FiAlertCircle className="text-4xl text-red-500" />
        </div>

        <h2 className="mt-4 text-xl font-bold text-slate-800">
          Something went wrong
        </h2>

        <p className="mt-2 text-center text-sm text-slate-500">
          {error}
        </p>

        <button
          onClick={() => {
            setLoading(true);
            fetchData();
          }}
          className="mt-5 flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          <FiRefreshCw />
          Try Again
        </button>
      </div>
    );
  }

  if (!dashboard) return null;

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 md:p-6 lg:p-8">

      {/* Header */}
      <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

        <div>
          <div className="flex items-center gap-2 text-sm font-medium text-indigo-600">
            <FiActivity />
            Workspace Overview
          </div>

          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
            Dashboard
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Track your leads, follow-ups and performance.
          </p>
        </div>

        <button
          onClick={() => {
            setLoading(true);
            fetchData();
          }}
          className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
        >
          <FiRefreshCw />
          Refresh Data
        </button>
      </div>

      {/* Statistic Cards */}
      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">

        {statCards.map((card, index) => {
          const Icon = card.icon;
          const colors = colorClasses[card.color];

          return (
            <div
              key={index}
              className={`group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg ${colors.border}`}
            >
              <div className="flex items-center justify-between">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl text-xl ${colors.icon}`}
                >
                  <Icon />
                </div>

                <FiArrowUpRight className="text-lg text-slate-300 transition group-hover:text-indigo-500" />
              </div>

              <div className="mt-5">
                <p className="text-sm font-medium text-slate-500">
                  {card.title}
                </p>

                <h2 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
                  {card.value ?? 0}
                </h2>

                <p className="mt-2 text-xs text-slate-400">
                  {card.description}
                </p>
              </div>
            </div>
          );
        })}

      </div>

      {/* Charts */}
      <div className="mb-7 grid grid-cols-1 gap-5 lg:grid-cols-3">

        {/* Monthly Chart */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-2 md:p-6">

          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Leads Overview
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Monthly lead generation for the last 12 months
              </p>
            </div>

            <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
              <FiTrendingUp className="text-xl" />
            </div>
          </div>

          <div className="h-[300px] w-full">
            <Line
              data={monthlyChartData}
              options={monthlyOptions}
            />
          </div>

        </div>

        {/* Status Chart */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">

          <div className="mb-5">
            <h2 className="text-lg font-bold text-slate-900">
              Leads by Status
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Current lead distribution
            </p>
          </div>

          <div className="relative h-[300px]">
            <Doughnut
              data={statusChartData}
              options={statusOptions}
            />

            <div className="pointer-events-none absolute inset-x-0 top-[37%] flex flex-col items-center">
              <span className="text-3xl font-bold text-slate-900">
                {dashboard.cards.totalLeads}
              </span>

              <span className="text-xs text-slate-400">
                Total Leads
              </span>
            </div>
          </div>

        </div>
      </div>

      {/* Recent Leads & Followups */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">

        {/* Recent Leads */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          <div className="flex items-center justify-between border-b border-slate-100 p-5">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Recent Leads
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Your latest created leads
              </p>
            </div>

            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <FiUserPlus className="text-xl" />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Lead
                  </th>

                  <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Status
                  </th>

                  <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Created
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">

                {dashboard.recentLeads.length > 0 ? (
                  dashboard.recentLeads.map((lead) => {
                    const name = getLeadName(lead);
                    const email = getLeadEmail(lead);

                    return (
                      <tr
                        key={lead._id}
                        className="transition hover:bg-slate-50"
                      >
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-50 font-bold text-indigo-600">
                              {String(name).charAt(0).toUpperCase()}
                            </div>

                            <div className="min-w-0">
                              <p className="max-w-[150px] truncate text-sm font-semibold text-slate-800">
                                {name}
                              </p>

                              <p className="max-w-[150px] truncate text-xs text-slate-400">
                                {email || getLeadPhone(lead) || "No contact"}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${
                              statusColors[lead.status] ||
                              "bg-slate-100 text-slate-600"
                            }`}
                          >
                            {lead.status}
                          </span>
                        </td>

                        <td className="whitespace-nowrap px-5 py-4">
                          <p className="text-xs font-medium text-slate-700">
                            {formatDate(lead.createdAt)}
                          </p>

                          <p className="mt-1 text-xs text-slate-400">
                            {formatTime(lead.createdAt)}
                          </p>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan="3" className="py-12 text-center text-sm text-slate-400">
                      No leads found
                    </td>
                  </tr>
                )}

              </tbody>
            </table>
          </div>

          <div className="border-t border-slate-100 px-5 py-4">
            <p className="text-xs text-slate-400">
              Showing latest 5 leads
            </p>
          </div>

        </div>

        {/* Recent Followups */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          <div className="flex items-center justify-between border-b border-slate-100 p-5">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Recent Follow-ups
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Your latest follow-up activities
              </p>
            </div>

            <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
              <FiMessageSquare className="text-xl" />
            </div>
          </div>

          <div className="p-5">

            {dashboard.recentFollowups.length > 0 ? (
              <div className="space-y-5">

                {dashboard.recentFollowups.map((item) => {
                  const lead = item.lead_id;
                  const name = getLeadName(lead);

                  return (
                    <div
                      key={item._id}
                      className="flex gap-4"
                    >
                      <div className="relative">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-50 text-purple-600">
                          <FiMessageSquare />
                        </div>
                      </div>

                      <div className="min-w-0 flex-1 border-b border-slate-100 pb-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="text-sm font-semibold text-slate-800">
                            {name}
                          </h3>

                          <span className="text-xs text-slate-400">
                            {formatDate(item.createdAt)}
                          </span>
                        </div>

                        <p className="mt-2 break-words text-sm text-slate-600">
                          {item.note}
                        </p>

                        <div className="mt-2 flex items-center gap-2 text-xs text-slate-400">
                          <FiClock />
                          {formatTime(item.createdAt)}
                        </div>
                      </div>
                    </div>
                  );
                })}

              </div>
            ) : (
              <div className="flex min-h-[220px] flex-col items-center justify-center text-center">
                <div className="rounded-2xl bg-slate-50 p-5">
                  <FiMessageSquare className="text-3xl text-slate-300" />
                </div>

                <h3 className="mt-4 font-semibold text-slate-700">
                  No Follow-up Activity
                </h3>

                <p className="mt-1 max-w-[230px] text-sm text-slate-400">
                  Your recent follow-up notes will appear here.
                </p>
              </div>
            )}

          </div>

          <div className="border-t border-slate-100 px-5 py-4">
            <p className="text-xs text-slate-400">
              Showing latest 5 follow-ups
            </p>
          </div>

        </div>

      </div>

      {/* Footer */}
      <div className="mt-7 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
        <p>SubUser Workspace Dashboard</p>
        <p>Last refreshed: {formatTime(new Date())}</p>
      </div>

    </div>
  );
};

export default Page;
