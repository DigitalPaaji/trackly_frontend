
"use client";

import React, { Suspense, useCallback, useEffect, useState } from "react";
import axios from "axios";
import {
  FiSearch,
  FiRefreshCw,
  FiUsers,
  FiPhone,
  FiCalendar,
  FiUser,
  FiChevronLeft,
  FiChevronRight,
  FiLoader,
  FiShield,
  FiCheckCircle,
  FiAlertCircle,
} from "react-icons/fi";
import { toast } from "react-toastify";
import { base_url } from "@/components/utils";

const PAGE_LIMIT = 10;

const Page = () => {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[60vh] items-center justify-center">
          <FiLoader className="animate-spin text-3xl text-emerald-600" />
        </div>
      }
    >
      <UserCompo />
    </Suspense>
  );
};

const UserCompo = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [pageNo, setPageNo] = useState(1);

  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: PAGE_LIMIT,
    totalPages: 0,
    hasNextPage: false,
    hasPrevPage: false,
  });

  const [promotingId, setPromotingId] = useState(null);

  // Fetch users
  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);

      const res = await axios.get(
        `${base_url}/super-admin/users/get/user`,
        {
          params: {
            page: pageNo,
            limit: PAGE_LIMIT,
            search: search.trim(),
            role:"user"
          },
          withCredentials: true,
        }
      );

      if (res.data.success) {
        setUsers(res.data.data || []);

        setPagination(
          res.data.pagination || {
            total: 0,
            page: 1,
            limit: PAGE_LIMIT,
            totalPages: 0,
            hasNextPage: false,
            hasPrevPage: false,
          }
        );
      }
    } catch (error) {
      console.error(error);

      toast.error(
        error.response?.data?.message || "Failed to fetch users"
      );
    } finally {
      setLoading(false);
    }
  }, [pageNo, search]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  // Make user admin
  const handleMakeAdmin = async (user) => {
    if (!user?._id) { return toast.error("Invalid user");}

    if (user.role === "admin" || user.isAdmin === true) { return toast.info("This user is already an Admin");}

    const confirmed = window.confirm(
      `Are you sure you want to make ${user.name} an Admin?`
    );

    if (!confirmed) return;

    try {
      setPromotingId(user._id);

      const res = await axios.patch(
        `${base_url}/super-admin/users/make-admin/${user._id}`,
        {},
        {
          withCredentials: true,
        }
      );

      if (res.data.success) {
        toast.success(
          res.data.message || "User successfully converted to Admin"
        );

        await fetchUsers();
      } else {
        toast.error(res.data.message || "Unable to make Admin");
      }
    } catch (error) {
      console.error(error);

      toast.error(
        error.response?.data?.message || "Failed to make user Admin"
      );
    } finally {
      setPromotingId(null);
    }
  };

  // Helpers
  const formatDate = (date) => {
    if (!date) return "Not set";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatMoney = (amount) => {
    return `₹${Number(amount || 0).toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    })}`;
  };

  const getStatusStyle = (status) => {
    const value = String(status || "").toLowerCase();

    if (value === "active") {
      return "bg-emerald-50 text-emerald-700 ring-emerald-200";
    }

    if (value === "inactive" || value === "blocked") {
      return "bg-red-50 text-red-700 ring-red-200";
    }

    return "bg-amber-50 text-amber-700 ring-amber-200";
  };

  const isAdmin = (user) => {
    return user.role === "admin" || user.isAdmin === true;
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">

        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                <FiUsers size={24} />
              </div>

              <div>
                <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                  User Management
                </h1>

                <p className="mt-1 text-sm text-slate-500">
                  Manage users and promote users to Admin.
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={fetchUsers}
            disabled={loading}
            className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:opacity-50"
          >
            <FiRefreshCw
              size={17}
              className={loading ? "animate-spin" : ""}
            />
            Refresh Users
          </button>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Total Users
                </p>

                <h2 className="mt-2 text-3xl font-bold text-slate-900">
                  {pagination.total}
                </h2>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <FiUsers size={23} />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Current Page
                </p>

                <h2 className="mt-2 text-3xl font-bold text-slate-900">
                  {pagination.page || 1}
                </h2>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                <FiCalendar size={23} />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Total Pages
                </p>

                <h2 className="mt-2 text-3xl font-bold text-slate-900">
                  {pagination.totalPages || 0}
                </h2>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                <FiCalendar size={23} />
              </div>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <FiSearch
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                size={19}
              />

              <input
                type="text"
                placeholder="Search by name, email or phone..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPageNo(1);
                }}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
              />
            </div>
          </div>
        </div>

        {/* User Table */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <div>
              <h2 className="font-bold text-slate-900">
                All Users
              </h2>

              <p className="mt-1 text-xs text-slate-500">
                Showing {users.length} of {pagination.total} users
              </p>
            </div>
          </div>

          {loading ? (
            <div className="flex min-h-64 flex-col items-center justify-center gap-3">
              <FiLoader className="animate-spin text-3xl text-emerald-600" />
              <p className="text-sm text-slate-500">
                Loading users...
              </p>
            </div>
          ) : users.length === 0 ? (
            <div className="flex min-h-64 flex-col items-center justify-center px-4 text-center">
              <FiAlertCircle className="text-4xl text-slate-300" />

              <h3 className="mt-4 font-semibold text-slate-800">
                No users found
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Try another search.
              </p>
            </div>
          ) : (
            <>
              {/* Desktop Table */}
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full min-w-[1050px] text-left">

                  <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                    <tr>
                      <th className="px-5 py-4 font-semibold">
                        User
                      </th>

                      <th className="px-5 py-4 font-semibold">
                        Phone
                      </th>

                      <th className="px-5 py-4 font-semibold">
                        Category
                      </th>

                      <th className="px-5 py-4 font-semibold">
                        Wallet
                      </th>

                      <th className="px-5 py-4 font-semibold">
                        Validity
                      </th>

                      <th className="px-5 py-4 font-semibold">
                        Status
                      </th>

                      <th className="px-5 py-4 text-center font-semibold">
                        Action
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {users.map((user) => (
                      <tr
                        key={user._id}
                        className="transition hover:bg-slate-50/80"
                      >

                        {/* User */}
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 font-bold text-emerald-700">
                              {user.name?.charAt(0)?.toUpperCase() || "U"}
                            </div>

                            <div>
                              <p className="font-semibold text-slate-800">
                                {user.name || "Unnamed"}
                              </p>

                              <p className="mt-1 text-xs text-slate-500">
                                {user.email}
                              </p>
                            </div>
                          </div>
                        </td>

                        {/* Phone */}
                        <td className="px-5 py-4 text-sm text-slate-600">
                          {user.phone || "—"}
                        </td>

                        {/* Category */}
                        <td className="px-5 py-4 text-sm text-slate-600">
                          {user.bizcategory || "—"}
                        </td>

                        {/* Wallet */}
                        <td className="px-5 py-4">
                          <span className="font-semibold text-slate-800">
                            {formatMoney(user.wallet)}
                          </span>
                        </td>

                        {/* Validity */}
                        <td className="px-5 py-4 text-sm text-slate-600">
                          {formatDate(user.validity)}
                        </td>

                        {/* Status */}
                        <td className="px-5 py-4">
                          <span
                            className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ring-1 ring-inset ${getStatusStyle(
                              user.status
                            )}`}
                          >
                            {user.status || "Pending"}
                          </span>
                        </td>

                        {/* Action */}
                        <td className="px-5 py-4 text-center">
                          {isAdmin(user) ? (
                            <span className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700">
                              <FiCheckCircle size={15} />
                              Admin
                            </span>
                          ) : (
                            <button
                              onClick={() => handleMakeAdmin(user)}
                              disabled={promotingId === user._id}
                              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              {promotingId === user._id ? (
                                <FiLoader className="animate-spin" />
                              ) : (
                                <FiShield size={15} />
                              )}

                              Make Admin
                            </button>
                          )}
                        </td>

                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Cards */}
              <div className="grid gap-3 p-4 md:hidden">
                {users.map((user) => (
                  <div
                    key={user._id}
                    className="rounded-xl border border-slate-200 bg-white p-4"
                  >
                    <div className="flex items-start justify-between gap-3">

                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100 font-bold text-emerald-700">
                          {user.name?.charAt(0)?.toUpperCase() || "U"}
                        </div>

                        <div className="min-w-0">
                          <p className="truncate font-semibold text-slate-800">
                            {user.name || "Unnamed"}
                          </p>

                          <p className="truncate text-xs text-slate-500">
                            {user.email}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold capitalize ring-1 ring-inset ${getStatusStyle(
                          user.status
                        )}`}
                      >
                        {user.status || "Pending"}
                      </span>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-3 text-sm">

                      <div>
                        <p className="text-xs text-slate-400">
                          Phone
                        </p>

                        <p className="mt-1 font-medium text-slate-700">
                          {user.phone || "—"}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-slate-400">
                          Wallet
                        </p>

                        <p className="mt-1 font-semibold text-slate-800">
                          {formatMoney(user.wallet)}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-slate-400">
                          Category
                        </p>

                        <p className="mt-1 text-slate-700">
                          {user.bizcategory || "—"}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-slate-400">
                          Validity
                        </p>

                        <p className="mt-1 text-slate-700">
                          {formatDate(user.validity)}
                        </p>
                      </div>
                    </div>

                    {/* Mobile Admin Action */}
                    {isAdmin(user) ? (
                      <div className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-700">
                        <FiCheckCircle size={17} />
                        Already Admin
                      </div>
                    ) : (
                      <button
                        onClick={() => handleMakeAdmin(user)}
                        disabled={promotingId === user._id}
                        className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-50"
                      >
                        {promotingId === user._id ? (
                          <FiLoader className="animate-spin" />
                        ) : (
                          <FiShield size={17} />
                        )}

                        Make Admin
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </>
          )}

          {/* Pagination */}
          <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-100 px-5 py-4 sm:flex-row">

            <p className="text-xs text-slate-500">
              Page {pagination.page || 1} of {pagination.totalPages || 1}
            </p>

            <div className="flex items-center gap-2">
              <button
                disabled={!pagination.hasPrevPage || loading}
                onClick={() =>
                  setPageNo((prev) => Math.max(prev - 1, 1))
                }
                className="flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <FiChevronLeft size={17} />
                Previous
              </button>

              <span className="rounded-lg bg-emerald-50 px-3 py-2 text-sm font-bold text-emerald-700">
                {pagination.page || 1}
              </span>

              <button
                disabled={!pagination.hasNextPage || loading}
                onClick={() => setPageNo((prev) => prev + 1)}
                className="flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
                <FiChevronRight size={17} />
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Page;
