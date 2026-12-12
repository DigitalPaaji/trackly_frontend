
// "use client";

// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { base_url } from "@/components/utils";

// import {
//   Chart as ChartJS,
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   ArcElement,
//   PointElement,
//   LineElement,
//   Tooltip,
//   Legend,
//   Filler,
// } from "chart.js";

// import { Bar, Doughnut, Line } from "react-chartjs-2";

// import {
//   FaUsers,
//   FaUserFriends,
//   FaCalendarCheck,
//   FaClock,
//   FaExclamationCircle,
//   FaRupeeSign,
//   FaShoppingBag,
//   FaSyncAlt,
//   FaUser,
//   FaEnvelope,
//   FaPhone,
//   FaChartLine,
//   FaArrowUp,
//   FaArrowRight,
//   FaInbox,
// } from "react-icons/fa";

// ChartJS.register(
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   ArcElement,
//   PointElement,
//   LineElement,
//   Tooltip,
//   Legend,
//   Filler
// );

// const Page = () => {
//   const [dashboard, setDashboard] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   // Fetch Dashboard Data
//   const getDashboardData = async () => {
//     try {
//       setError("");

//       const response = await axios.get(
//         `${base_url}/admin/auth/get_dashboard`,
//         {
//           withCredentials: true,
//         }
//       );

//       if (response.data.success) {
//         setDashboard(response.data);
//       }
//     } catch (error) {
//       console.error(error);

//       setError(
//         error.response?.data?.message ||
//           "Unable to load dashboard data"
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     getDashboardData();
//   }, []);

//   // Date Formatter
//   const formatDate = (date) => {
//     if (!date) return "-";

//     return new Date(date).toLocaleDateString("en-IN", {
//       day: "2-digit",
//       month: "short",
//       year: "numeric",
//     });
//   };

//   // Currency Formatter
//   const formatCurrency = (amount) => {
//     return new Intl.NumberFormat("en-IN", {
//       style: "currency",
//       currency: "INR",
//       maximumFractionDigits: 0,
//     }).format(amount || 0);
//   };

//   const stats = dashboard?.stats;

//   // Dashboard Statistics
//   const statCards = [
//     {
//       title: "Total Leads",
//       value: stats?.totalLeads ?? 0,
//       description: "All organization leads",
//       icon: <FaUsers />,
//       color: "blue",
//       bg: "bg-blue-50",
//       text: "text-blue-600",
//     },
//     {
//       title: "Total Subusers",
//       value: stats?.totalSubUsers ?? 0,
//       description: "Team members",
//       icon: <FaUserFriends />,
//       color: "purple",
//       bg: "bg-purple-50",
//       text: "text-purple-600",
//     },
//     {
//       title: "Total Follow-ups",
//       value: stats?.totalFollowups ?? 0,
//       description: "Follow-up activities",
//       icon: <FaCalendarCheck />,
//       color: "indigo",
//       bg: "bg-indigo-50",
//       text: "text-indigo-600",
//     },
//     {
//       title: "Upcoming Follow-ups",
//       value: stats?.upcomingFollowups ?? 0,
//       description: "Scheduled follow-ups",
//       icon: <FaClock />,
//       color: "orange",
//       bg: "bg-orange-50",
//       text: "text-orange-600",
//     },
//     {
//       title: "Overdue Follow-ups",
//       value: stats?.overdueFollowups ?? 0,
//       description: "Follow-ups pending",
//       icon: <FaExclamationCircle />,
//       color: "red",
//       bg: "bg-red-50",
//       text: "text-red-600",
//     },
//     {
//       title: "Package Purchases",
//       value: stats?.totalPackagePurchases ?? 0,
//       description: "Total purchased packages",
//       icon: <FaShoppingBag />,
//       color: "green",
//       bg: "bg-green-50",
//       text: "text-green-600",
//     },
//     // {
//     //   title: "Total Spending",
//     //   value: formatCurrency(stats?.totalSpent),
//     //   description: "Total package investment",
//     //   icon: <FaRupeeSign />,
//     //   color: "emerald",
//     //   bg: "bg-emerald-50",
//     //   text: "text-emerald-600",
//     // },
//   ];

//   // Chart Options
//   const doughnutOptions = {
//     responsive: true,
//     maintainAspectRatio: false,
//     cutout: "68%",
//     plugins: {
//       legend: {
//         position: "bottom",
//         labels: {
//           usePointStyle: true,
//           padding: 20,
//           font: {
//             size: 12,
//           },
//         },
//       },
//     },
//   };

//   const barOptions = {
//     responsive: true,
//     maintainAspectRatio: false,
//     plugins: {
//       legend: {
//         display: false,
//       },
//     },
//     scales: {
//       y: {
//         beginAtZero: true,
//         ticks: {
//           precision: 0,
//         },
//         grid: {
//           color: "#f1f5f9",
//         },
//       },
//       x: {
//         grid: {
//           display: false,
//         },
//       },
//     },
//   };

//   const spendingOptions = {
//     ...barOptions,
//     scales: {
//       ...barOptions.scales,
//       y: {
//         beginAtZero: true,
//         ticks: {
//           callback: (value) =>
//             "₹" + Number(value).toLocaleString("en-IN"),
//         },
//         grid: {
//           color: "#f1f5f9",
//         },
//       },
//     },
//   };

//   const lineOptions = {
//     responsive: true,
//     maintainAspectRatio: false,
//     plugins: {
//       legend: {
//         display: false,
//       },
//     },
//     scales: {
//       y: {
//         beginAtZero: true,
//         ticks: {
//           precision: 0,
//         },
//         grid: {
//           color: "#f1f5f9",
//         },
//       },
//       x: {
//         grid: {
//           display: false,
//         },
//       },
//     },
//   };

//   // Loading Screen
//   if (loading) {
//     return (
//       <div className="min-h-screen bg-slate-50 p-6">
//         <div className="animate-pulse space-y-6">
//           <div className="h-9 w-56 rounded-lg bg-slate-200" />

//           <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
//             {[1, 2, 3, 4].map((item) => (
//               <div
//                 key={item}
//                 className="h-32 rounded-2xl bg-slate-200"
//               />
//             ))}
//           </div>

//           <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
//             <div className="h-80 rounded-2xl bg-slate-200" />
//             <div className="h-80 rounded-2xl bg-slate-200" />
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // Error Screen
//   if (error) {
//     return (
//       <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 bg-slate-50 p-6">
//         <FaExclamationCircle className="text-4xl text-red-500" />

//         <p className="text-center text-sm text-slate-600">
//           {error}
//         </p>

//         <button
//           onClick={getDashboardData}
//           className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
//         >
//           Try Again
//         </button>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
//       <div className="mx-auto max-w-7xl space-y-7">

//         {/* Header */}
//         <div className="flex flex-wrap items-center justify-between gap-4">
//           <div>
//             <h1 className="text-2xl font-bold tracking-tight text-slate-800 sm:text-3xl">
//               Admin Dashboard
//             </h1>

//             <p className="mt-1 text-sm text-slate-500">
//               Monitor your leads, team activity and package spending.
//             </p>
//           </div>

//           <button
//             onClick={getDashboardData}
//             className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 shadow-sm transition hover:bg-slate-100"
//           >
//             <FaSyncAlt />
//             Refresh
//           </button>
//         </div>

//         {/* Statistics */}
//         <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
//           {statCards.map((item, index) => (
//             <div
//               key={index}
//               className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
//             >
//               <div className="flex items-center justify-between gap-3">
//                 <p className="text-sm font-semibold text-slate-500">
//                   {item.title}
//                 </p>

//                 <div
//                   className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-xl ${item.bg} ${item.text}`}
//                 >
//                   {item.icon}
//                 </div>
//               </div>

//               <h2 className="mt-4 break-words text-2xl font-bold text-slate-800 sm:text-3xl">
//                 {item.value}
//               </h2>

//               <p className="mt-1 text-xs text-slate-400">
//                 {item.description}
//               </p>
//             </div>
//           ))}
//         </div>

//         {/* Charts Row 1 */}
//         <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">

//           {/* Lead Status */}
//           <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
//             <div className="mb-5">
//               <h2 className="text-lg font-bold text-slate-800">
//                 Lead Status
//               </h2>

//               <p className="mt-1 text-sm text-slate-400">
//                 Organization lead pipeline
//               </p>
//             </div>

//             <div className="relative h-[300px]">
//               {dashboard?.charts?.leadStatus && (
//                 <Doughnut
//                   data={dashboard.charts.leadStatus}
//                   options={doughnutOptions}
//                 />
//               )}
//             </div>
//           </div>

//           {/* Monthly Leads */}
//           <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
//             <div className="mb-5">
//               <h2 className="text-lg font-bold text-slate-800">
//                 Monthly Leads
//               </h2>

//               <p className="mt-1 text-sm text-slate-400">
//                 New leads created in the last 6 months
//               </p>
//             </div>

//             <div className="h-[300px]">
//               {dashboard?.charts?.monthlyLeads && (
//                 <Bar
//                   data={dashboard.charts.monthlyLeads}
//                   options={barOptions}
//                 />
//               )}
//             </div>
//           </div>
//         </div>

//         {/* Charts Row 2 */}
//         <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">

//           {/* Monthly Followups */}
//           <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
//             <div className="mb-5">
//               <h2 className="text-lg font-bold text-slate-800">
//                 Monthly Follow-ups
//               </h2>

//               <p className="mt-1 text-sm text-slate-400">
//                 Follow-up activity over the last 6 months
//               </p>
//             </div>

//             <div className="h-[300px]">
//               {dashboard?.charts?.monthlyFollowups && (
//                 <Line
//                   data={dashboard.charts.monthlyFollowups}
//                   options={lineOptions}
//                 />
//               )}
//             </div>
//           </div>

//           {/* Package Spending */}
//           <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
//             <div className="mb-5">
//               <h2 className="text-lg font-bold text-slate-800">
//                 Package Spending
//               </h2>

//               <p className="mt-1 text-sm text-slate-400">
//                 Monthly package purchase amount
//               </p>
//             </div>

//             <div className="h-[300px]">
//               {dashboard?.charts?.monthlyPurchases && (
//                 <Bar
//                   data={dashboard.charts.monthlyPurchases}
//                   options={spendingOptions}
//                 />
//               )}
//             </div>
//           </div>
//         </div>

//         {/* Recent Leads */}
//         <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">

//           <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5">
//             <div>
//               <h2 className="text-lg font-bold text-slate-800">
//                 Recent Leads
//               </h2>

//               <p className="mt-1 text-sm text-slate-400">
//                 Latest leads from your organization
//               </p>
//             </div>

//             <span className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-bold text-blue-600">
//               {dashboard?.recentLeads?.length || 0} Records
//             </span>
//           </div>

//           <div className="overflow-x-auto">
//             <table className="w-full min-w-[750px] text-left">
//               <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
//                 <tr>
//                   <th className="px-5 py-4">Lead Details</th>
//                   <th className="px-5 py-4">Phone</th>
//                   <th className="px-5 py-4">Created By</th>
//                   <th className="px-5 py-4">Status</th>
//                   <th className="px-5 py-4">Next Follow-up</th>
//                   <th className="px-5 py-4">Created Date</th>
//                 </tr>
//               </thead>

//               <tbody className="divide-y divide-slate-100">
//                 {dashboard?.recentLeads?.length > 0 ? (
//                   dashboard.recentLeads.map((lead) => (
//                     <tr
//                       key={lead._id}
//                       className="transition hover:bg-slate-50"
//                     >
//                       {/* Lead Details */}
//                       <td className="px-5 py-4">
//                         <div className="flex items-center gap-3">
//                           <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
//                             <FaUser />
//                           </div>

//                           <div className="min-w-0">
//                             <p className="font-semibold text-slate-800">
//                               {lead.fields?.["Full Name"] || "Unknown"}
//                             </p>

//                             <p className="mt-1 flex items-center gap-1 text-xs text-slate-400">
//                               <FaEnvelope className="shrink-0" />
//                               {lead.fields?.Email || "-"}
//                             </p>
//                           </div>
//                         </div>
//                       </td>

//                       {/* Phone */}
//                       <td className="px-5 py-4 text-sm text-slate-600">
//                         <div className="flex items-center gap-2">
//                           <FaPhone className="text-slate-400" />
//                           {lead.fields?.["Phone Number"] || "-"}
//                         </div>
//                       </td>

//                       {/* Created By */}
//                       <td className="px-5 py-4">
//                         <span
//                           className={`rounded-full px-3 py-1 text-xs font-semibold ${
//                             lead.createbyModel === "SubUser"
//                               ? "bg-purple-50 text-purple-600"
//                               : "bg-blue-50 text-blue-600"
//                           }`}
//                         >
//                           {lead.createbyModel === "SubUser"
//                             ? "SubUser"
//                             : "Admin"}
//                         </span>
//                       </td>

//                       {/* Status */}
//                       <td className="px-5 py-4">
//                         <span
//                           className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
//                             lead.status === "converted"
//                               ? "bg-green-50 text-green-600"
//                               : lead.status === "lost"
//                               ? "bg-red-50 text-red-600"
//                               : lead.status === "interested"
//                               ? "bg-amber-50 text-amber-600"
//                               : lead.status === "contacted"
//                               ? "bg-purple-50 text-purple-600"
//                               : "bg-blue-50 text-blue-600"
//                           }`}
//                         >
//                           {lead.status}
//                         </span>
//                       </td>

//                       {/* Next Followup */}
//                       <td className="px-5 py-4 text-sm text-slate-600">
//                         {formatDate(lead.nextFollowup)}
//                       </td>

//                       {/* Created Date */}
//                       <td className="px-5 py-4 text-sm text-slate-600">
//                         {formatDate(lead.createdAt)}
//                       </td>
//                     </tr>
//                   ))
//                 ) : (
//                   <tr>
//                     <td
//                       colSpan="6"
//                       className="px-5 py-14 text-center"
//                     >
//                       <div className="flex flex-col items-center gap-3 text-slate-400">
//                         <FaInbox className="text-4xl" />
//                         <p className="text-sm font-medium">
//                           No leads found
//                         </p>
//                       </div>
//                     </td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>

//         {/* Footer */}
//         <div className="pb-4 text-center text-xs text-slate-400">
//           Admin Dashboard · Organization Overview
//         </div>

//       </div>
//     </div>
//   );
// };

// export default Page;


import React from 'react'

const page = () => {
  return (
    <div>page</div>
  )
}

export default page
