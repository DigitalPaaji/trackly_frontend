"use client";

import React, {
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import axios from "axios";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { base_url } from "../utils";

import {
  FiUsers,
  FiRefreshCw,
  FiSearch,
  FiEye,
  FiEdit2,
  FiX,
  FiAlertCircle,
  FiLoader,
  FiInbox,
  FiChevronLeft,
  FiChevronRight,
  FiChevronsLeft,
  FiChevronsRight,
  FiCalendar,
  FiUser,
  FiPlus,
} from "react-icons/fi";
import Link from "next/link";

// Change this to match your edit page route
const EDIT_ROUTE = (id) => `/leads/edit/${id}`;
const CREATE_ROUTE = "/leads/create";

const PAGE_SIZES = [10, 25, 50, 100];
const DEFAULT_LIMIT = 25;

// "value" is sent to the API as ?status=  ("" = no filter)
const STATUS_FILTERS = [
  { value: "", label: "All" },
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "qualified", label: "Qualified" },
  { value: "converted", label: "Converted" },
  { value: "lost", label: "Lost" },
];

const STATUS_STYLES = {
  new: { pill: "bg-sky-100 text-sky-700", dot: "bg-sky-500" },
  contacted: { pill: "bg-amber-100 text-amber-700", dot: "bg-amber-500" },
  qualified: { pill: "bg-violet-100 text-violet-700", dot: "bg-violet-500" },
  converted: { pill: "bg-emerald-100 text-emerald-700", dot: "bg-emerald-500" },
  won: { pill: "bg-emerald-100 text-emerald-700", dot: "bg-emerald-500" },
  lost: { pill: "bg-rose-100 text-rose-700", dot: "bg-rose-500" },
};
const FALLBACK_STATUS = { pill: "bg-slate-100 text-slate-600", dot: "bg-slate-400" };

const AVATAR_COLORS = [
  "from-indigo-500 to-violet-500",
  "from-sky-500 to-cyan-500",
  "from-emerald-500 to-teal-500",
  "from-amber-500 to-orange-500",
  "from-rose-500 to-pink-500",
  "from-fuchsia-500 to-purple-500",
];

const hashString = (str = "") => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) hash = (hash * 31 + str.charCodeAt(i)) | 0;
  return Math.abs(hash);
};

const getInitials = (text = "") => {
  const parts = String(text).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
};

const formatDate = (value, withTime = false) => {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    ...(withTime ? { hour: "2-digit", minute: "2-digit" } : {}),
  });
};

// 1 … 4 5 [6] 7 8 … 20
const getPageNumbers = (current, total) => {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);

  const pages = new Set([1, total, current, current - 1, current + 1]);
  if (current <= 3) [2, 3, 4].forEach((p) => pages.add(p));
  if (current >= total - 2) [total - 1, total - 2, total - 3].forEach((p) => pages.add(p));

  const sorted = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);

  const result = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) result.push("...");
    result.push(p);
  });
  return result;
};

const StatusBadge = ({ status }) => {
  const style = STATUS_STYLES[String(status || "").toLowerCase()] || FALLBACK_STATUS;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${style.pill}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
      {status || "—"}
    </span>
  );
};

const Avatar = ({ name, size = "h-10 w-10", text = "text-sm" }) => (
  <span
    className={`flex ${size} shrink-0 items-center justify-center rounded-full bg-gradient-to-br font-bold text-white shadow-sm ${
      AVATAR_COLORS[hashString(name) % AVATAR_COLORS.length]
    } ${text}`}
  >
    {getInitials(name)}
  </span>
);

const ViewLeadsContent = () => {
  const router = useRouter();
  const pathname = usePathname();
  const queries = useSearchParams();

  // Filters live in the URL, so a refresh (or a shared link) keeps them
  const page = Math.max(Number(queries.get("page")) || 1, 1);
  const rawLimit = Number(queries.get("limit"));
  const limit = PAGE_SIZES.includes(rawLimit) ? rawLimit : DEFAULT_LIMIT;
  const status = queries.get("status") || "";
  const search = queries.get("search") || "";

  const [searchInput, setSearchInput] = useState(search);
  const [leads, setLeads] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
 

  const fetchData = useCallback(
    async (signal) => {
      try {
        setLoading(true);
        setError("");

        const params = new URLSearchParams({
          page: String(page),
          limit: String(limit),
        });
        if (status) params.set("status", status);

        const response = await axios.get(
          `${base_url}/leads/getleads/all?${params}`,
          { signal }
        );
        const data = response.data;

        if (data.success) {
          setLeads(data.data || []);
          setPagination(data.pagination || null);
        } else {
          setError(data.message || "Unable to load leads");
        }
      } catch (err) {
        if (axios.isCancel(err)) return;
        console.error("Fetch leads error:", err);
        setError(err.response?.data?.message || "Unable to load leads");
      } finally {
        if (!signal?.aborted) setLoading(false);
      }
    },
    [page, limit, status]
  );


  useEffect(() => {
    const controller = new AbortController();
    fetchData(controller.signal);
    return () => controller.abort();
  }, [fetchData]);

  // Write filter changes into the URL (defaults are left out to keep it clean)
  const updateQuery = useCallback(
    (updates, { replace = false } = {}) => {
      const params = new URLSearchParams(queries.toString());

      Object.entries(updates).forEach(([key, value]) => {
        if (value === "" || value === null || value === undefined) {
          params.delete(key);
        } else {
          params.set(key, String(value));
        }
      });

      if (params.get("page") === "1") params.delete("page");
      if (params.get("limit") === String(DEFAULT_LIMIT)) params.delete("limit");

      const qs = params.toString();
      const url = qs ? `${pathname}?${qs}` : pathname;

      if (replace) router.replace(url, { scroll: false });
      else router.push(url, { scroll: false });
    },
    [queries, pathname, router]
  );

  // Debounce the search box into the URL
  useEffect(() => {
    const trimmed = searchInput.trim();
    if (trimmed === search) return;

    const timer = setTimeout(() => {
      updateQuery({ search: trimmed }, { replace: true });
    }, 400);

    return () => clearTimeout(timer);
  }, [searchInput, search, updateQuery]);



  useEffect(() => {
    if (pagination && page > pagination.totalPages && pagination.totalPages > 0) {
      updateQuery({ page: pagination.totalPages }, { replace: true });
    }
  }, [pagination, page, updateQuery]);

  const goToPage = (p) => {
    updateQuery({ page: p });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const changeStatus = (value) => updateQuery({ status: value, page: 1 });

  const changeLimit = (value) => updateQuery({ limit: value, page: 1 });

  // Dynamic columns from every key found in lead.fields
  const columns = useMemo(() => {
    const seen = new Set();
    leads.forEach((lead) =>
      Object.keys(lead.fields || {}).forEach((key) => seen.add(key))
    );
    return [...seen];
  }, [leads]);

  // Search filters the rows already loaded on this page
  const filteredLeads = useMemo(() => {
    const q = searchInput.trim().toLowerCase();
    if (!q) return leads;
    return leads.filter((lead) =>
      Object.values(lead.fields || {}).some((v) =>
        String(v).toLowerCase().includes(q)
      )
    );
  }, [leads, searchInput]);

  const handleEdit = (lead) => router.push(EDIT_ROUTE(lead._id));

  const getLeadName = (lead) => {
    const values = Object.values(lead.fields || {});
    return values.length ? String(values[0]) : "Lead";
  };



  const total = pagination?.total ?? 0;
  const totalPages = pagination?.totalPages ?? 1;
  const from = total === 0 ? 0 : (page - 1) * limit + 1;
  const to = Math.min(page * limit, total);

  const pageBtn =
    "flex h-9 min-w-[2.25rem] items-center justify-center rounded-lg border px-2 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/40 to-violet-50/40">
      {/* Hero */}
      <div className="bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 px-4 pb-24 pt-8 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 text-white backdrop-blur">
              <FiUsers size={22} />
            </span>

            <div>
              <h1 className="text-2xl font-bold text-white sm:text-3xl">
                All Leads
              </h1>
              <p className="mt-0.5 text-sm text-indigo-100">
                {pagination
                  ? `${total} lead${total === 1 ? "" : "s"}${
                      status ? ` with status "${status}"` : " in total"
                    }`
                  : "View and manage your leads"}
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => fetchData()}
              disabled={loading}
              className="flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-4 py-2.5 text-sm font-medium text-white backdrop-blur transition hover:bg-white/20 disabled:opacity-60"
            >
              <FiRefreshCw size={15} className={loading ? "animate-spin" : ""} />
              Refresh
            </button>

            <button
              type="button"
              onClick={() => router.push(CREATE_ROUTE)}
              className="flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-indigo-700 shadow-lg shadow-indigo-900/20 transition hover:bg-indigo-50"
            >
              <FiPlus size={16} />
              New lead
            </button>
          </div>
        </div>
      </div>

      {/* Card overlapping hero */}
      <div className="mx-auto -mt-16 max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-white bg-white shadow-xl shadow-indigo-900/5">
          {/* Toolbar */}
          <div className="space-y-4 border-b border-slate-100 px-5 py-5 sm:px-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="relative w-full max-w-sm">
                <FiSearch
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-indigo-400"
                  size={16}
                />
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Search name, email, phone on this page"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                />
              </div>

              <label className="flex items-center gap-2 text-sm text-slate-500">
                Rows per page
                <select
                  value={limit}
                  onChange={(e) => changeLimit(e.target.value)}
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-sm font-medium text-slate-700 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                >
                  {PAGE_SIZES.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {/* Status filter */}
            <div className="flex flex-wrap gap-2">
              {STATUS_FILTERS.map((item) => {
                const active = status === item.value;
                return (
                  <button
                    key={item.value || "all"}
                    type="button"
                    onClick={() => changeStatus(item.value)}
                    className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                      active
                        ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-500/30"
                        : "bg-slate-100 text-slate-600 hover:bg-indigo-50 hover:text-indigo-600"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* States */}
          {loading && leads.length === 0 ? (
            <div className="flex flex-col items-center gap-3 py-24">
                <FiLoader className="animate-spin text-3xl text-indigo-600" />
              <p className="text-sm text-slate-500">Loading leads...</p>
            </div>
          ) : error ? (
            <div className="flex flex-col items-center gap-3 py-24 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-rose-100 text-rose-500">
                  <FiAlertCircle size={26} />
              </span>
                 <p className="text-sm text-rose-600">{error}</p>
              <button
                type="button"
                onClick={() => fetchData()}
                className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/30 transition hover:opacity-90"
              >
                Try again
              </button>
            </div>
          ) : filteredLeads.length === 0 ? (
            <div className="flex flex-col items-center gap-3 py-24 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-indigo-50 text-indigo-400">
                <FiInbox size={26} />
              </span>
              <p className="text-sm text-slate-500">
                {search
                  ? "No leads on this page match your search."
                  : status
                  ? `No leads with status "${status}".`
                  : "No leads yet."}
              </p>
            </div>
          ) : (
            <div
              className={`overflow-x-auto transition-opacity ${
                loading ? "opacity-50" : "opacity-100"
              }`}
            >
              <table className="w-full min-w-[860px] text-left text-sm">
                <thead>
                  <tr className="bg-gradient-to-r from-indigo-50 via-violet-50 to-fuchsia-50 text-xs font-semibold text-indigo-700">
                    <th className="px-5 py-3.5">#</th>
                    {columns.map((col, i) => (
                      <th key={col} className="whitespace-nowrap px-5 py-3.5">
                        {col}
                      </th>
                    ))}
                    <th className="px-5 py-3.5">Status</th>
                    <th className="whitespace-nowrap px-5 py-3.5">Next follow-up</th>
                    <th className="whitespace-nowrap px-5 py-3.5">Updated</th>
                    <th className="px-5 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {filteredLeads.map((lead, index) => (
                    <tr 
                      key={lead._id}
                      className="transition hover:bg-indigo-50/40"
                    >
                      <td className="px-5 py-4 text-slate-400">
                        {(page - 1) * limit + index + 1}
                      </td>

                      {columns.map((col, colIndex) => {
                        const value = lead.fields?.[col];

                        // First column gets an avatar
                        if (colIndex === 0) {
                          return (
                            <td key={col} className="px-5 py-4">
                              <div className="flex items-center gap-3">
                                <Avatar name={String(value || "")} />
                                <span className="max-w-[180px] truncate font-semibold text-slate-800">
                                  {value || <span className="text-slate-300">—</span>}
                                </span>
                              </div>
                            </td>
                          );
                        }

                        return (
                          <td
                            key={col}
                            className="max-w-[220px] truncate px-5 py-4 text-slate-600"
                            title={value}
                          >
                            {value || <span className="text-slate-300">—</span>}
                          </td>
                        );
                      })}

                      <td className="px-5 py-4">
                        <StatusBadge status={lead.status} />
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-slate-500">
                        {formatDate(lead.nextFollowup)}
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-slate-500">
                        {formatDate(lead.updatedAt)}
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                         
                              href={`viewleads/${lead._id}/view`}
                            title="View lead"
                            aria-label="View lead"
                            className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-50 text-sky-600 transition hover:bg-sky-500 hover:text-white"
                          >
                            <FiEye size={16} />
                          </Link>

                          <Link
                            href={`viewleads/${lead._id}/edit`}
                            title="Edit lead"
                            aria-label="Edit lead"
                            className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-50 text-amber-600 transition hover:bg-amber-500 hover:text-white"
                          >
                            <FiEdit2 size={16} />
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}


          {pagination && total > 0 && (
            <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-100 bg-slate-50/60 px-5 py-4 sm:flex-row sm:px-6">
              <p className="text-sm text-slate-500">
                Showing{" "}
                <span className="font-semibold text-slate-800">{from}</span> to{" "}
                <span className="font-semibold text-slate-800">{to}</span> of{" "}
                <span className="font-semibold text-slate-800">{total}</span>{" "}
                leads
              </p>

              {totalPages > 1 && (
                <nav className="flex flex-wrap items-center justify-center gap-1.5" aria-label="Pagination">
                  <button
                    type="button"
                    onClick={() => goToPage(1)}
                    disabled={!pagination.hasPrevPage || loading}
                    aria-label="First page"
                    className={`${pageBtn} border-slate-200 bg-white text-slate-600 hover:bg-indigo-50 hover:text-indigo-600`}
                  >
                    <FiChevronsLeft size={16} />
                  </button>

                  <button
                    type="button"
                    onClick={() => goToPage(page - 1)}
                    disabled={!pagination.hasPrevPage || loading}
                    aria-label="Previous page"
                    className={`${pageBtn} border-slate-200 bg-white text-slate-600 hover:bg-indigo-50 hover:text-indigo-600`}
                  >
                    <FiChevronLeft size={16} />
                  </button>

                  {getPageNumbers(page, totalPages).map((p, i) =>
                    p === "..." ? (
                      <span key={`dots-${i}`} className="px-1.5 text-slate-400">
                        …
                      </span>
                    ) : (
                      <button
                        key={p}
                        type="button"
                        onClick={() => goToPage(p)}
                        disabled={loading}
                        aria-current={p === page ? "page" : undefined}
                        className={`${pageBtn} ${
                          p === page
                            ? "border-transparent bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-500/30"
                            : "border-slate-200 bg-white text-slate-600 hover:bg-indigo-50 hover:text-indigo-600"
                        }`}
                      >
                        {p}
                      </button>
                    )
                  )}

                  <button
                    type="button"
                    onClick={() => goToPage(page + 1)}
                    disabled={!pagination.hasNextPage || loading}
                    aria-label="Next page"
                    className={`${pageBtn} border-slate-200 bg-white text-slate-600 hover:bg-indigo-50 hover:text-indigo-600`}
                  >
                    <FiChevronRight size={16} />
                  </button>

                  <button
                    type="button"
                    onClick={() => goToPage(totalPages)}
                    disabled={!pagination.hasNextPage || loading}
                    aria-label="Last page"
                    className={`${pageBtn} border-slate-200 bg-white text-slate-600 hover:bg-indigo-50 hover:text-indigo-600`}
                  >
                    <FiChevronsRight size={16} />
                  </button>
                </nav>
              )}
            </div>
          )}
        </div>
      </div>

    
    </div>
  );
};

// useSearchParams needs a Suspense boundary in the Next.js app router
const ViewLeads = () => (
  
    <ViewLeadsContent />
);

export default ViewLeads;