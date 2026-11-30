
"use client";

import Loder from "@/components/Loder";
import { base_url } from "@/components/utils";
import axios from "axios";
import {
  Suspense,
  useCallback,
  useEffect,
  useState,
} from "react";

import {
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";

import {
  FiSearch,
  FiChevronLeft,
  FiChevronRight,
  FiEye,
  FiEyeOff,
  FiRefreshCw,
  FiUsers,
  FiFilter,
  FiCalendar,
  FiPhone,
  FiMail,
} from "react-icons/fi";

import { toast } from "react-toastify";
import Link from "next/link";


const Clients = () => {
  const router = useRouter();
  const pathname = usePathname();
  const query = useSearchParams();

  const page = Math.max(1, Number(query.get("page")) || 1);
  const limit = Number(query.get("limit")) || 25;
  const search = query.get("search") || "";
  const active = query.get("active") || "all";

  const [admins, setAdmins] = useState([]);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 25,
    totalPages: 0,
    hasNextPage: false,
    hasPrevPage: false,
  });

  const [searchInput, setSearchInput] = useState(search);
  const [loading, setLoading] = useState(true);
  const [revealedPhones, setRevealedPhones] = useState([]);


  const updateQuery = useCallback(
    (updates) => {
      const params = new URLSearchParams(query.toString());

      Object.entries(updates).forEach(([key, value]) => {
        if (!value || value === "all") {
          params.delete(key);
        } else {
          params.set(key, value);
        }
      });

      router.push(`${pathname}?${params.toString()}`);
    },
    [query, pathname, router]
  );


  const getAdmins = useCallback(async () => {
    try {
      setLoading(true);

      const params = new URLSearchParams();

      params.set("page", String(page));
      params.set("limit", String(limit));

      if (search) params.set("search", search);

      if (active !== "all") {
        params.set("active", active);
      }

      const response = await axios.get(
        `${base_url}/admin/auth/getall?${params.toString()}`
      );

      setAdmins(response.data.data);
      setPagination(response.data.pagination);
      setRevealedPhones([]);

    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch clients");
      setAdmins([]);
    } finally {
      setLoading(false);
    }
  }, [page, limit, search, active]);


  useEffect(() => {
    getAdmins();
  }, [getAdmins]);

  // Sync search input with URL
  useEffect(() => {
    setSearchInput(search);
  }, [search]);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchInput.trim() !== search) {
        updateQuery({
          search: searchInput.trim(),
          page: "1",
        });
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [searchInput, search, updateQuery]);

  // Reveal / hide phone
  const togglePhone = (id) => {
    setRevealedPhones((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  // Mask phone number
  const maskPhone = (phone) => {
    if (!phone) return "N/A";

    if (phone.length <= 4) return "••••";

    return phone.slice(0, 2) +
      "•".repeat(Math.max(0, phone.length - 4)) +
      phone.slice(-2);
  };

  const formatDate = (date) => {
    if (!date) return "Never";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatDateTime = (date) => {
    if (!date) return "Never";

    return new Date(date).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">

      {/* Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Clients
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage and monitor all registered clients.
          </p>
        </div>

        <button
          onClick={getAdmins}
          disabled={loading}
          className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100 disabled:opacity-50"
        >
          <FiRefreshCw className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {/* Stats */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">
                Total Clients
              </p>
              <h2 className="mt-2 text-2xl font-bold text-gray-900">
                {pagination.total}
              </h2>
            </div>
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <FiUsers size={23} />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">
                Showing Records
              </p>
              <h2 className="mt-2 text-2xl font-bold text-gray-900">
                {admins.length}
              </h2>
            </div>
            <div className="rounded-xl bg-green-50 p-3 text-green-600">
              <FiFilter size={23} />
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="mb-5 rounded-xl border border-gray-200 bg-white p-4">
        <div className="flex flex-col gap-3 md:flex-row">

          {/* Search */}
          <div className="relative flex-1">
            <FiSearch
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              size={18}
            />

            <input
              type="text"
              placeholder="Search name, email or phone..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 text-sm text-gray-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* Active filter */}
          <select
            value={active}
            onChange={(e) =>
              updateQuery({
                active: e.target.value,
                page: "1",
              })
            }
            className="rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-500"
          >
            <option value="all">All Clients</option>
            <option value="true">Active</option>
            <option value="false">Inactive</option>
          </select>

          {/* Limit */}
          <select
            value={limit}
            onChange={(e) =>
              updateQuery({
                limit: e.target.value,
                page: "1",
              })
            }
            className="rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-500"
          >
            <option value="10">10 per page</option>
            <option value="25">25 per page</option>
            <option value="50">50 per page</option>
            <option value="100">100 per page</option>
          </select>

        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">

        <div className="overflow-x-auto">

          <table className="w-full min-w-[1050px] text-left">

            <thead className="bg-gray-50">
              <tr className="border-b border-gray-200 text-xs font-semibold uppercase tracking-wide text-gray-500">
                <th className="px-5 py-4">Client</th>
                <th className="px-5 py-4">Phone</th>
                <th className="px-5 py-4">Sub Users</th>
                <th className="px-5 py-4">Validity</th>
                <th className="px-5 py-4">Last Login</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Created At</th>
                <th className="px-5 py-4">Edit</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">

              {loading ? (
                <tr>
                  <td colSpan={7} className="py-16 text-center">
                    <Loder />
                  </td>
                </tr>
              ) : admins.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-16 text-center">
                    <FiUsers
                      size={35}
                      className="mx-auto mb-3 text-gray-300"
                    />
                    <p className="font-medium text-gray-700">
                      No clients found
                    </p>
                    <p className="mt-1 text-sm text-gray-400">
                      Try changing your search or filters.
                    </p>
                  </td>
                </tr>
              ) : (
                admins.map((admin) => {
                  const isRevealed = revealedPhones.includes(admin._id);

                  return (
                    <tr
                      key={admin._id}
                      className="transition hover:bg-gray-50"
                    >

                      {/* Client */}
                      <td className="px-5 py-4">
                        <div className="font-semibold text-gray-800">
                          {admin.name}
                        </div>
                        <div className="mt-1 flex items-center gap-1.5 text-xs text-gray-500">
                          <FiMail size={12} />
                          {admin.email}
                        </div>
                      </td>

                      {/* Phone */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <FiPhone className="text-gray-400" size={14} />

                          <span className="font-medium text-gray-700">
                            {isRevealed
                              ? admin.phone
                              : maskPhone(admin.phone)}
                          </span>

                          <button
                            type="button"
                            onClick={() => togglePhone(admin._id)}
                            title={isRevealed ? "Hide phone" : "Show phone"}
                            className="rounded-md p-1.5 text-gray-400 hover:bg-gray-100 hover:text-blue-600"
                          >
                            {isRevealed ? (
                              <FiEyeOff size={15} />
                            ) : (
                              <FiEye size={15} />
                            )}
                          </button>
                        </div>
                      </td>

                      {/* Sub Users */}
                      <td className="px-5 py-4">
                        <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-sm font-semibold text-blue-700">
                          {admin.subusercreate}
                        </span>
                      </td>

                      {/* Validity */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <FiCalendar className="text-gray-400" />
                          {formatDate(admin.validity)}
                        </div>
                      </td>

                      {/* Last Login */}
                      <td className="px-5 py-4">
                        <span className="text-sm text-gray-600">
                          {formatDateTime(admin.lastLogin)}
                        </span>
                      </td>

                      {/* Status */}
                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                            admin.active
                              ? "bg-green-50 text-green-700"
                              : "bg-red-50 text-red-600"
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              admin.active
                                ? "bg-green-500"
                                : "bg-red-500"
                            }`}
                          />
                          {admin.active ? "Active" : "Inactive"}
                        </span>
                      </td>

                     
                      <td className="px-5 py-4">
                        <span className="text-sm text-gray-600">
                          {formatDate(admin.createdAt)}
                        </span>
                      </td>
  <td className="px-5 py-4">
                      <Link href={`/super-admin/clients/${admin._id}/edit`} className="bg-blue-600 px-3 text-white py-0.5" >Edit</Link>
                      </td>
                    </tr>
                  );
                })
              )}

            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-gray-200 px-5 py-4 sm:flex-row">

          <p className="text-sm text-gray-500">
            Showing{" "}
            <span className="font-semibold text-gray-800">
              {pagination.total === 0
                ? 0
                : (page - 1) * limit + 1}
              {" - "}
              {Math.min(page * limit, pagination.total)}
            </span>
            {" "}of{" "}
            <span className="font-semibold text-gray-800">
              {pagination.total}
            </span>
            {" "}clients
          </p>

          <div className="flex items-center gap-2">

            <button
              disabled={!pagination.hasPrevPage || loading}
              onClick={() =>
                updateQuery(page - 1)
              }
              className="flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <FiChevronLeft />
              Previous
            </button>

            <span className="rounded-lg bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
              {page} / {pagination.totalPages || 1}
            </span>

            <button
              disabled={!pagination.hasNextPage || loading}
              onClick={() =>
                updateQuery(page + 1)
              }
              className="flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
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
    <Suspense fallback={<Loder />}>
      <Clients />
    </Suspense>
  );
};


export default Page;
