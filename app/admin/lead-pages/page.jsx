
"use client";

import { base_url } from "@/components/utils";
import axios from "axios";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import {
  FiFileText,
  FiUser,
  FiCalendar,
  FiLayers,
  FiRefreshCw,
  FiSearch,
  FiEye,
  FiEdit,
  FiMoreVertical,
  FiClipboard,
} from "react-icons/fi";
import { IoAddCircleSharp } from "react-icons/io5";
import { MdLeaderboard } from "react-icons/md";
import { toast } from "react-toastify";



const Page = () => {
  const [forms, setForms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const fetchFormPages = async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        `${base_url}/admin/leadsetup/fields/get`
      );

      if (response.data.success) {
        setForms(response.data.forms || []);
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch forms");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFormPages();
  }, []);

  const filteredForms = forms.filter((form) =>
    `${form.title} ${form.assignto || ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };


console.log(forms)


  return (
    <div className="h-screen overflow-auto bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">

        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <FiFileText />
              <span>CRM / Form Pages</span>
            </div>

            <h1 className="mt-2 text-2xl font-bold tracking-tight text-gray-900">
              Form Pages
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Manage and monitor all your created form pages.
            </p>
          </div>

          <button
            onClick={fetchFormPages}
            disabled={loading}
            className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-100 disabled:opacity-50"
          >
            <FiRefreshCw className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

      
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Total Forms
                </p>
                <h2 className="mt-2 text-2xl font-bold text-gray-900">
                  {forms.length}
                </h2>
              </div>
              <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                <FiFileText size={22} />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Total Fields
                </p>
                <h2 className="mt-2 text-2xl font-bold text-gray-900">
                  {forms.reduce((total, form) => total + form.fieldsLength, 0)}
                </h2>
              </div>
              <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
                <FiLayers size={22} />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Assigned Forms
                </p>
                <h2 className="mt-2 text-2xl font-bold text-gray-900">
                  {forms.filter((form) => form.assignto).length}
                </h2>
              </div>
              <div className="rounded-xl bg-green-50 p-3 text-green-600">
                <FiUser size={22} />
              </div>
            </div>
          </div>

        </div>

       
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

          {/* Table Header */}
          <div className="flex flex-col justify-between gap-3 border-b border-gray-100 p-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                All Form Pages
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                {filteredForms.length} forms found
              </p>
            </div>

            <div className="relative w-full sm:max-w-xs">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search forms or users..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left">
              <thead>
                <tr className="bg-gray-50 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  <th className="px-6 py-4">Form Details</th>
                  <th className="px-6 py-4">Assigned To</th>
                  <th className="px-6 py-4">Fields</th>
                  <th className="px-6 py-4">All Leads</th>
                  <th className="px-6 py-4">View Leads</th>
                  <th className="px-6 py-4">Created Date</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {loading ? (
                  <tr>
                    <td colSpan={5} className="py-16 text-center">
                      <FiRefreshCw className="mx-auto animate-spin text-2xl text-blue-600" />
                      <p className="mt-3 text-sm text-gray-500">
                        Loading forms...
                      </p>
                    </td>
                  </tr>
                ) : filteredForms.length > 0 ? (
                  filteredForms.map((form, index) => (
                    <tr
                      key={form._id}
                      className="transition hover:bg-gray-50/80"
                    >

                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                            <FiClipboard size={19} />
                          </div>
                          <div>
                            <p className="font-semibold text-gray-800">
                              {form.title}
                            </p>
                            <p className="mt-1 text-xs text-gray-400">
                              ID: {form._id.slice(-8)}
                            </p>
                          </div>
                        </div>
                      </td>


                      <td className="px-6 py-4">
                        {form.assign_sub_user.name ? (
                          <div className="flex items-center gap-2.5">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-100 text-xs font-bold text-purple-700">
                              {form.assign_sub_user.name.charAt(0).toUpperCase()}
                            </div>
                            <span className="text-sm font-medium text-gray-700">
                              {form.assign_sub_user.name}
                            </span>
                          </div>
                        ) : (
                          <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-500">
                            Not Assigned
                          </span>
                        )}
                      </td>


                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-1.5 text-sm font-semibold text-blue-700">
                          <FiLayers size={14} />
                          {form.fieldsLength}
                        </span>
                      </td>

                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-1.5 rounded-lg bg-red-50 px-3 py-1.5 text-sm font-semibold text-red-700">
                          <MdLeaderboard size={14} />
                          {form.leadCount ?? 0}
                        </span>
                      </td>

                      <td className="px-6 py-4 text-center">
                          <Link
                            title="View Leads"
                            // onClick={() =>
                            //   console.log("View form:", form._id)
                            // }
                            href={`/admin/viewleads/${form._id}`}
                            className=" cursor-pointer  rounded-lg border border-gray-200 p-2 text-gray-500 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
                          >
                            <FiEye size={17} />
                          </Link>
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <FiCalendar className="text-gray-400" />
                          {formatDate(form.createdAt)}
                        </div>
                      </td>

                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                        

                          <Link
                          href={`/admin/lead-pages/${form._id}`}

                          title="Edit Form"
                          
                            className="rounded-lg border border-gray-200 p-2 text-gray-500 transition hover:border-green-200 hover:bg-green-50 hover:text-green-600"
                          >
                            <FiEdit size={17} />
                          </Link>
                          <Link
                          href={`/admin/lead-pages/${form._id}/create`}
                          title="Create Lead"
                           className="rounded-lg border bg-blue-800 border-gray-200 p-2 text-white transition hover:border-green-200 hover:bg-blue-50 hover:text-blue-600"
                          >
                            <IoAddCircleSharp size={17} />
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="px-6 py-16 text-center">
                      <FiFileText className="mx-auto text-4xl text-gray-300" />
                      <h3 className="mt-3 font-semibold text-gray-700">
                        No forms found
                      </h3>
                      <p className="mt-1 text-sm text-gray-400">
                        {search
                          ? "Try searching with another keyword."
                          : "You haven't created any form pages yet."}
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Footer */}
          <div className="border-t border-gray-100 px-6 py-4">
            <p className="text-xs text-gray-500">
              Showing {filteredForms.length} of {forms.length} forms
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Page;
