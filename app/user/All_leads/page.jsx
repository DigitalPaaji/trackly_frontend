
"use client";

import React, { Suspense, useCallback, useEffect, useState } from "react";
import axios from "axios";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "react-toastify";
import { base_url } from "@/components/utils";

import {
  FiUsers,
  FiPlus,
  FiSearch,
  FiRefreshCw,
  FiEye,
  FiEdit2,
  FiCalendar,
  FiChevronLeft,
  FiChevronRight,
  FiFilter,
  FiLoader,
  FiUser,
  FiX,
  FiClock,
  FiAlertCircle,
} from "react-icons/fi";

const STATUS_OPTIONS = [
  { value: "", label: "All Status" },
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "interested", label: "Interested" },
  { value: "converted", label: "Converted" },
  { value: "lost", label: "Lost" },
];

const STATUS_STYLE = {
  new: "bg-blue-50 text-blue-700 border-blue-100",
  contacted: "bg-amber-50 text-amber-700 border-amber-100",
  interested: "bg-purple-50 text-purple-700 border-purple-100",
  converted: "bg-green-50 text-green-700 border-green-100",
  lost: "bg-red-50 text-red-700 border-red-100",
};

const formatDate = (date) => {
  if (!date) return "—";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "—";

  return parsed.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const formatValue = (value) => {
  if (value === null || value === undefined || value === "") return "—";

  if (Array.isArray(value)) return value.join(", ");

  if (typeof value === "object") {
    return JSON.stringify(value);
  }

  return String(value);
};

const LeadsContent = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [leads, setLeads] = useState([]);
  const [visibleFields, setVisibleFields] = useState([]);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");

  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 25,
    totalPages: 0,
    hasNextPage: false,
    hasPrevPage: false,
  });

  const fetchLeads = useCallback(async (page = 1, selectedStatus = status) => {
    try {
      setLoading(true);

      const { data } = await axios.get(
        `${base_url}/user/leads/get`,
        {
          params: {
            page,
            limit: pagination.limit,
            status: selectedStatus,
          },
          withCredentials: true,
        }
      );

      if (data.success) {
        setLeads(data.data || []);
        setPagination(data.pagination);

        // The controller returns only fields configured in showInTable.
        // Extract columns from the first lead's fields.
        const firstLead = data.data?.[0];

        if (firstLead?.fields) {
          setVisibleFields(Object.keys(firstLead.fields));
        } else if (data.pagination?.total === 0) {
          setVisibleFields([]);
        }
      } else {
        toast.error(data.message || "Unable to fetch leads");
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Unable to fetch leads"
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [status, pagination.limit]);

  useEffect(() => {
    fetchLeads(1, status);
  }, [status]);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchLeads(pagination.page, status);
  };

  const handleStatusChange = (value) => {
    setStatus(value);
    setSearch("");
  };

  // Search current page's records
  const filteredLeads = leads.filter((lead) => {
    const query = search.toLowerCase().trim();

    if (!query) return true;

    const fieldMatch = Object.values(lead.fields || {}).some((value) =>
      formatValue(value).toLowerCase().includes(query)
    );

    const idMatch = lead._id?.toLowerCase().includes(query);

    return fieldMatch || idMatch;
  });

  const goToPage = (page) => {
    if (page < 1 || page > pagination.totalPages) return;

    fetchLeads(page, status);
  };

  const openLead = (id) => {
    router.push(`/user/leads/${id}`);
  };

  const editLead = (id) => {
    router.push(`/user/leads/${id}/edit`);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-7">

      {/* HEADER */}
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">

        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-200">
            <FiUsers size={22} />
          </div>

          <div>
            <h1 className="text-2xl font-extrabold text-slate-800">
              My Leads
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Manage and track all your leads.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">

          <button
            onClick={handleRefresh}
            disabled={loading}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 shadow-sm hover:bg-slate-100"
          >
            <FiRefreshCw className={refreshing ? "animate-spin" : ""} />
            Refresh
          </button>

          <button
            onClick={() => router.push("/user/leads/create")}
            className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-indigo-100 transition hover:bg-indigo-700"
          >
            <FiPlus size={18} />
            Create Lead
          </button>

        </div>
      </div>

      {/* STATS */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">
              Total Leads
            </p>

            <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
              <FiUsers size={20} />
            </div>
          </div>

          <h2 className="mt-3 text-3xl font-extrabold text-slate-800">
            {pagination.total.toLocaleString("en-IN")}
          </h2>

          <p className="mt-1 text-xs text-slate-400">
            All registered leads
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">
              Current Page
            </p>

            <div className="rounded-xl bg-green-50 p-3 text-green-600">
              <FiFilter size={20} />
            </div>
          </div>

          <h2 className="mt-3 text-3xl font-extrabold text-slate-800">
            {pagination.page}
            <span className="text-lg text-slate-400">
              {" "}/ {pagination.totalPages}
            </span>
          </h2>

          <p className="mt-1 text-xs text-slate-400">
            {leads.length} records loaded
          </p>
        </div>

      </div>

      {/* TABLE CARD */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        {/* FILTERS */}
        <div className="flex flex-col gap-4 border-b border-slate-100 p-5 lg:flex-row lg:items-center lg:justify-between">

          <div>
            <h2 className="text-lg font-bold text-slate-800">
              All Leads
            </h2>

            <p className="mt-1 text-xs text-slate-400">
              Showing {leads.length} of {pagination.total} leads
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">

            {/* SEARCH */}
            <div className="relative">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />

              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search current page..."
                className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 sm:w-64"
              />
            </div>

            {/* STATUS */}
            <div className="relative">
              <select
                value={status}
                onChange={(e) => handleStatusChange(e.target.value)}
                className="h-11 w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 px-4 pr-10 text-sm font-medium text-slate-700 outline-none focus:border-indigo-500 sm:w-44"
              >
                {STATUS_OPTIONS.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>

              <FiFilter className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" />
            </div>

          </div>
        </div>

        {/* TABLE */}
        <div className="overflow-x-auto">

          <table className="w-full min-w-max text-left">

            <thead>
              <tr className="border-b border-slate-100 bg-slate-50">

                <th className="px-5 py-4 text-xs font-bold uppercase tracking-wide text-slate-500">
                  #
                </th>

                {visibleFields.map((field) => (
                  <th
                    key={field}
                    className="whitespace-nowrap px-5 py-4 text-xs font-bold uppercase tracking-wide text-slate-500"
                  >
                    {field}
                  </th>
                ))}

                <th className="whitespace-nowrap px-5 py-4 text-xs font-bold uppercase tracking-wide text-slate-500">
                  Status
                </th>

                <th className="whitespace-nowrap px-5 py-4 text-xs font-bold uppercase tracking-wide text-slate-500">
                  Next Follow-up
                </th>

                <th className="whitespace-nowrap px-5 py-4 text-xs font-bold uppercase tracking-wide text-slate-500">
                  Updated
                </th>

                <th className="sticky right-0 bg-slate-50 px-5 py-4 text-xs font-bold uppercase tracking-wide text-slate-500">
                  Actions
                </th>

              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">

              {loading ? (
                <tr>
                  <td
                    colSpan={visibleFields.length + 5}
                    className="py-20 text-center"
                  >
                    <FiLoader className="mx-auto animate-spin text-3xl text-indigo-600" />
                    <p className="mt-3 text-sm text-slate-500">
                      Loading leads...
                    </p>
                  </td>
                </tr>
              ) : filteredLeads.length === 0 ? (
                <tr>
                  <td
                    colSpan={visibleFields.length + 5}
                    className="py-20 text-center"
                  >
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                      <FiUsers size={25} />
                    </div>

                    <h3 className="mt-4 font-bold text-slate-700">
                      No Leads Found
                    </h3>

                    <p className="mt-1 text-sm text-slate-400">
                      {search
                        ? "Try another search keyword."
                        : "Create your first lead to get started."}
                    </p>

                    {!search && (
                      <button
                        onClick={() => router.push("/user/leads/create")}
                        className="mt-4 rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
                      >
                        Create Lead
                      </button>
                    )}
                  </td>
                </tr>
              ) : (
                filteredLeads.map((lead, index) => (
                  <tr
                    key={lead._id}
                    className="transition hover:bg-indigo-50/40"
                  >

                    <td className="px-5 py-4 text-sm font-medium text-slate-400">
                      {(pagination.page - 1) * pagination.limit + index + 1}
                    </td>

                    {visibleFields.map((field) => (
                      <td
                        key={field}
                        className="max-w-64 truncate px-5 py-4 text-sm font-medium text-slate-700"
                        title={formatValue(lead.fields?.[field])}
                      >
                        {formatValue(lead.fields?.[field])}
                      </td>
                    ))}

                    {/* STATUS */}
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full border px-3 py-1 text-xs font-bold capitalize ${
                          STATUS_STYLE[lead.status] ||
                          "border-slate-200 bg-slate-100 text-slate-600"
                        }`}
                      >
                        {lead.status || "new"}
                      </span>
                    </td>

                    {/* FOLLOWUP */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2 whitespace-nowrap text-sm text-slate-600">
                        <FiCalendar className="text-indigo-500" />
                        {formatDate(lead.nextFollowup)}
                      </div>
                    </td>

                    {/* UPDATED */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2 whitespace-nowrap text-sm text-slate-500">
                        <FiClock />
                        {formatDate(lead.updatedAt)}
                      </div>
                    </td>

                    {/* ACTIONS */}
                    <td className="sticky right-0 bg-white px-5 py-4">
                      <div className="flex items-center gap-2">

                        <button
                          onClick={() => openLead(lead._id)}
                          title="View lead"
                          className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600"
                        >
                          <FiEye size={16} />
                        </button>

                        <button
                          onClick={() => editLead(lead._id)}
                          title="Edit lead"
                          className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:border-green-200 hover:bg-green-50 hover:text-green-600"
                        >
                          <FiEdit2 size={16} />
                        </button>

                      </div>
                    </td>

                  </tr>
                ))
              )}

            </tbody>
          </table>
        </div>

        {/* PAGINATION */}
        <div className="flex flex-col gap-4 border-t border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">

          <p className="text-sm text-slate-500">
            Showing{" "}
            <span className="font-bold text-slate-800">
              {pagination.total === 0
                ? 0
                : (pagination.page - 1) * pagination.limit + 1}
            </span>
            {" "}to{" "}
            <span className="font-bold text-slate-800">
              {Math.min(
                pagination.page * pagination.limit,
                pagination.total
              )}
            </span>
            {" "}of{" "}
            <span className="font-bold text-slate-800">
              {pagination.total}
            </span>
            {" "}leads
          </p>

          <div className="flex items-center gap-2">

            <button
              onClick={() => goToPage(pagination.page - 1)}
              disabled={!pagination.hasPrevPage || loading}
              className="flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <FiChevronLeft />
              Previous
            </button>

            <span className="rounded-lg bg-indigo-50 px-4 py-2 text-sm font-bold text-indigo-700">
              {pagination.page} / {pagination.totalPages || 1}
            </span>

            <button
              onClick={() => goToPage(pagination.page + 1)}
              disabled={!pagination.hasNextPage || loading}
              className="flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
              <FiChevronRight />
            </button>

          </div>
        </div>

      </div>
    </div>
  );
};

const Page = () => {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-slate-50">
          <FiLoader className="animate-spin text-3xl text-indigo-600" />
        </div>
      }
    >
      <LeadsContent />
    </Suspense>
  );
};

export default Page;
