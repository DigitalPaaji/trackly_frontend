"use client";

import React, { useEffect, useState, useCallback, useMemo } from "react";
import axios from "axios";
import Link from "next/link";
import {
  FaCalendarDay,
  FaCalendarAlt,
  FaClock,
  FaPhone,
  FaEnvelope,
  FaSyncAlt,
  FaExclamationCircle,
  FaSearch,
  FaChevronRight,
  FaColumns,
  FaCheck,
} from "react-icons/fa";
import { base_url } from "@/components/utils";

const tabs = [
  { label: "Today", value: "today", icon: <FaCalendarDay /> },
  { label: "Tomorrow", value: "tomorrow", icon: <FaCalendarAlt /> },
  { label: "This Week", value: "this_week", icon: <FaClock /> },
];

const norm = (k) => String(k).toLowerCase().replace(/[\s_-]/g, "");

const NAME_KEYS = ["name", "fullname"];
const PHONE_KEYS = ["phone", "mobile", "contact", "phonenumber"];
const EMAIL_KEYS = ["email", "emailaddress"];
const CORE_KEYS = [...NAME_KEYS, ...PHONE_KEYS, ...EMAIL_KEYS];

const DEFAULT_VISIBLE_COLUMNS = 3;

const isEmpty = (v) => v === "" || v === null || v === undefined;

const pick = (fields, aliases) => {
  const hit = Object.entries(fields).find(
    ([k, v]) => aliases.includes(norm(k)) && !isEmpty(v)
  );
  return hit ? String(hit[1]) : "";
};

// "lead_source" / "leadSource" -> "Lead source"
const prettyKey = (key) => {
  const spaced = String(key)
    .replace(/[_-]+/g, " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .trim();
  return spaced.charAt(0).toUpperCase() + spaced.slice(1).toLowerCase();
};

const displayValue = (v) => {
  if (isEmpty(v)) return "";
  if (Array.isArray(v)) return v.join(", ");
  if (typeof v === "object") return JSON.stringify(v);
  if (typeof v === "boolean") return v ? "Yes" : "No";
  return String(v);
};

const Page = () => {
  const [activeTab, setActiveTab] = useState("today");
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [selectedCols, setSelectedCols] = useState(null); // null = defaults
  const [colsOpen, setColsOpen] = useState(false);

  const fetchFollowups = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        `${base_url}/sub_user/followups/upcoming-followups`,
        {
          params: { type: activeTab },
          withCredentials: true,
        }
      );

      if (response.data.success) {
        setLeads(response.data.data || []);
      } else {
        setLeads([]);
        setError(response.data.message || "Unable to fetch follow-ups");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
      setLeads([]);
    } finally {
      setLoading(false);
    }
  }, [activeTab]);

  useEffect(() => {
    fetchFollowups();
  }, [fetchFollowups]);

  /* ---------- helpers ---------- */

  const formatDate = (date) => {
    if (!date) return "-";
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
      hour12: true,
    });
  };

  const statusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case "new":
        return { pill: "bg-sky-50 text-sky-700 ring-sky-200", dot: "bg-sky-500" };
      case "read":
        return { pill: "bg-emerald-50 text-emerald-700 ring-emerald-200", dot: "bg-emerald-500" };
      case "archived":
        return { pill: "bg-slate-100 text-slate-600 ring-slate-200", dot: "bg-slate-400" };
      default:
        return { pill: "bg-amber-50 text-amber-700 ring-amber-200", dot: "bg-amber-500" };
    }
  };

  const getLeadName = (f) => pick(f, NAME_KEYS) || "Unnamed Lead";
  const getLeadPhone = (f) => pick(f, PHONE_KEYS);
  const getLeadEmail = (f) => pick(f, EMAIL_KEYS);

  // Every dynamic key found across the leads (first-seen order)
  const dynamicKeys = useMemo(() => {
    const seen = new Map(); // normalised -> original label
    leads.forEach((lead) => {
      Object.entries(lead.fields || {}).forEach(([key, value]) => {
        const n = norm(key);
        if (CORE_KEYS.includes(n) || isEmpty(value)) return;
        if (!seen.has(n)) seen.set(n, key);
      });
    });
    return Array.from(seen.entries()).map(([n, label]) => ({ id: n, label }));
  }, [leads]);

  const visibleCols = useMemo(() => {
    if (selectedCols === null) return dynamicKeys.slice(0, DEFAULT_VISIBLE_COLUMNS);
    return dynamicKeys.filter((c) => selectedCols.includes(c.id));
  }, [dynamicKeys, selectedCols]);

  const toggleCol = (id) => {
    const current = selectedCols ?? visibleCols.map((c) => c.id);
    setSelectedCols(
      current.includes(id) ? current.filter((x) => x !== id) : [...current, id]
    );
  };

  const getFieldValue = (fields, colId) => {
    const hit = Object.entries(fields).find(([k]) => norm(k) === colId);
    return hit ? displayValue(hit[1]) : "";
  };

  const currentTab = tabs.find((t) => t.value === activeTab);

  const filteredLeads = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return leads;
    return leads.filter((lead) => {
      const f = lead.fields || {};
      return [getLeadName(f), getLeadPhone(f), getLeadEmail(f)]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [leads, query]);

  /* ---------- UI ---------- */

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-10">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              Follow-up schedule
            </h1>
            <p className="mt-1.5 text-sm text-slate-500">
              Every lead you need to reach, in one place.
            </p>
          </div>

          <button
            onClick={fetchFollowups}
            disabled={loading}
            className="inline-flex w-fit items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 disabled:opacity-50"
          >
            <FaSyncAlt className={`text-xs ${loading ? "animate-spin" : ""}`} />
            Refresh
          </button>
        </div>

        {/* Table card */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {/* Toolbar: segmented tabs + search */}
          <div className="flex flex-col gap-4 border-b border-slate-200 px-5 py-4 md:flex-row md:items-center md:justify-between">
            <div className="inline-flex w-fit rounded-lg bg-slate-100 p-1">
              {tabs.map((tab) => (
                <button
                  key={tab.value}
                  onClick={() => setActiveTab(tab.value)}
                  className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 ${
                    activeTab === tab.value
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  <span className="text-xs">{tab.icon}</span>
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <div className="relative w-full md:w-64">
                <FaSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xs text-slate-400" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search name, phone or email"
                  className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900/10"
                />
              </div>
              {dynamicKeys.length > 0 && (
                <div className="relative">
                  <button
                    onClick={() => setColsOpen((o) => !o)}
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
                  >
                    <FaColumns className="text-xs text-slate-400" />
                    Columns
                  </button>
                  {colsOpen && (
                    <>
                      <div className="fixed inset-0 z-10" onClick={() => setColsOpen(false)} />
                      <div className="absolute right-0 z-20 mt-2 max-h-72 w-60 overflow-y-auto rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg">
                        {dynamicKeys.map((col) => {
                          const on = visibleCols.some((c) => c.id === col.id);
                          return (
                            <button
                              key={col.id}
                              onClick={() => toggleCol(col.id)}
                              className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-50"
                            >
                              <span className="truncate">{prettyKey(col.label)}</span>
                              {on && <FaCheck className="ml-2 shrink-0 text-xs text-slate-900" />}
                            </button>
                          );
                        })}
                      </div>
                    </>
                  )}
                </div>
              )}
              <span className="whitespace-nowrap text-sm text-slate-500">
                <span className="font-semibold text-slate-900">
                  {loading ? "–" : filteredLeads.length}
                </span>{" "}
                {filteredLeads.length === 1 ? "lead" : "leads"}
              </span>
            </div>
          </div>

          {/* States */}
          {loading ? (
            <div className="flex flex-col items-center justify-center py-28">
              <FaSyncAlt className="animate-spin text-2xl text-slate-400" />
              <p className="mt-4 text-sm font-medium text-slate-700">Loading follow-ups</p>
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center px-4 py-24">
              <div className="rounded-full bg-red-50 p-4">
                <FaExclamationCircle className="text-2xl text-red-500" />
              </div>
              <h3 className="mt-4 font-semibold text-slate-900">Couldn’t load follow-ups</h3>
              <p className="mt-1 max-w-sm text-center text-sm text-slate-500">{error}</p>
              <button
                onClick={fetchFollowups}
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-700"
              >
                <FaSyncAlt className="text-xs" />
                Try again
              </button>
            </div>
          ) : filteredLeads.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-4 py-28">
              <div className="rounded-full bg-slate-100 p-5 text-2xl text-slate-400">
                <FaCalendarDay />
              </div>
              <h3 className="mt-5 font-semibold text-slate-900">
                {query ? "No matching leads" : "Nothing scheduled"}
              </h3>
              <p className="mt-1 max-w-sm text-center text-sm text-slate-500">
                {query
                  ? "Try a different name, phone number or email."
                  : `You have no follow-ups for ${currentTab?.label?.toLowerCase()}.`}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-500">
                    <th className="px-5 py-3 font-medium">Lead</th>
                    <th className="px-5 py-3 font-medium">Contact</th>
                    {visibleCols.map((col) => (
                      <th key={col.id} className="whitespace-nowrap px-5 py-3 font-medium">
                        {prettyKey(col.label)}
                      </th>
                    ))}
                    <th className="px-5 py-3 font-medium">Last follow-up</th>
                    <th className="px-5 py-3 font-medium">Next follow-up</th>
                    <th className="px-5 py-3" aria-label="Actions" />
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {filteredLeads.map((lead) => {
                    const fields = lead.fields || {};
                    const name = getLeadName(fields);
                    const phone = getLeadPhone(fields);
                    const email = getLeadEmail(fields);
                    const status = statusStyle(lead.status);
                    const last = lead.lastFollowup;

                    return (
                      <tr
                        key={lead._id}
                        className="group align-top transition-colors hover:bg-slate-50/80"
                      >
                        {/* Lead */}
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-900 text-sm font-semibold text-white">
                              {String(name).charAt(0).toUpperCase()}
                            </div>
                            <div className="min-w-0">
                              <p className="truncate text-sm font-semibold text-slate-900">
                                {name}
                              </p>
                              <span
                                className={`mt-1 inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ring-1 ring-inset ${status.pill}`}
                              >
                                <span className={`h-1.5 w-1.5 rounded-full ${status.dot}`} />
                                {lead.status || "Pending"}
                              </span>
                            </div>
                          </div>
                        </td>

                        {/* Contact */}
                        <td className="px-5 py-4">
                          <div className="flex flex-col gap-1.5 text-sm">
                            {phone ? (
                              <a
                                href={`tel:${phone}`}
                                className="inline-flex items-center gap-2 text-slate-700 transition hover:text-slate-950"
                              >
                                <FaPhone className="text-[11px] text-slate-400" />
                                {phone}
                              </a>
                            ) : null}
                            {email ? (
                              <a
                                href={`mailto:${email}`}
                                className="inline-flex items-center gap-2 break-all text-slate-500 transition hover:text-slate-900"
                              >
                                <FaEnvelope className="shrink-0 text-[11px] text-slate-400" />
                                {email}
                              </a>
                            ) : null}
                            {!phone && !email && (
                              <span className="text-slate-300">–</span>
                            )}
                          </div>
                        </td>

                        {/* Dynamic fields */}
                        {visibleCols.map((col) => {
                          const value = getFieldValue(fields, col.id);
                          return (
                            <td key={col.id} className="px-5 py-4 text-sm">
                              {value ? (
                                <span
                                  className="line-clamp-2 max-w-[200px] text-slate-700"
                                  title={value}
                                >
                                  {value}
                                </span>
                              ) : (
                                <span className="text-slate-300">–</span>
                              )}
                            </td>
                          );
                        })}

                        {/* Last follow-up */}
                        <td className="px-5 py-4">
                          {last ? (
                            <div className="max-w-[220px]">
                              <p className="line-clamp-2 text-sm text-slate-700">
                                {last.note || "No note added"}
                              </p>
                              <p className="mt-1 text-xs text-slate-400">
                                {formatDate(last.createdAt)}, {formatTime(last.createdAt)}
                              </p>
                            </div>
                          ) : (
                            <span className="text-sm text-slate-400">No previous follow-up</span>
                          )}
                        </td>

                        {/* Next follow-up */}
                        <td className="px-5 py-4">
                          <p className="text-sm font-semibold text-slate-900">
                            {formatDate(lead.nextFollowup)}
                          </p>
                          <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs text-slate-500">
                            <FaClock className="text-[10px] text-slate-400" />
                            {formatTime(lead.nextFollowup) || "-"}
                          </p>
                        </td>

                        {/* Action */}
                        <td className="px-5 py-4 text-right">
                          <Link
                            href={`/admin/viewleads/${lead._id}/edit`}
                            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-900 hover:bg-slate-900 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
                          >
                            View lead
                            <FaChevronRight className="text-[10px]" />
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* Table footer */}
          {!loading && !error && filteredLeads.length > 0 && (
            <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50/70 px-5 py-3 text-xs text-slate-500">
              <span>
                Showing {filteredLeads.length} of {leads.length} follow-ups for{" "}
                {currentTab?.label?.toLowerCase()}
              </span>
              <button
                onClick={fetchFollowups}
                className="inline-flex items-center gap-1.5 font-medium text-slate-600 transition hover:text-slate-900"
              >
                <FaSyncAlt className="text-[10px]" />
                Update schedule
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Page;