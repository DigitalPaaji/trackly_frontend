
"use client";

import React, { useCallback, useEffect, useState } from "react";
import axios from "axios";

import { toast } from "react-toastify";

import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaBoxOpen,
  FaCheckCircle,
  FaTimesCircle,
  FaStar,
  FaSearch,
  FaSpinner,
  FaTimes,
  FaSave,
  FaLayerGroup,
  FaRupeeSign,
  FaRegClock,
  FaUserFriends,
} from "react-icons/fa";
import { base_url } from "@/components/utils";

const createApi = `${base_url}/leadpackage/create`;
const getApi = `${base_url}/leadpackage/get`;
const updateApi = `${base_url}/leadpackage/update`;
const deleteApi = `${base_url}/leadpackage/delete`;

const initialForm = {
  title: "",
  fields: 5,
  price: 0,
  description: "",
  active: true,
  bydefault: false,
  subusercreate:3
};

const Page = () => {
  const [packages, setPackages] = useState([]);
  const [form, setForm] = useState(initialForm);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");

  // GET ALL PACKAGES
  const getPackages = useCallback(async () => {
    try {
      setLoading(true);

      const { data } = await axios.get(getApi);

      if (data.success === false) {
        throw new Error(data.message || "Failed to fetch packages");
      }

      const packageList =
        data.package || 
        [];

      setPackages(Array.isArray(packageList) ? packageList : []);
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
        error.message ||
        "Failed to fetch packages"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    getPackages();
  }, [getPackages]);

  // HANDLE INPUT
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? checked
          : type === "number"
            ? Number(value)
            : value,
    }));
  };

  // OPEN CREATE FORM
  const openCreateForm = () => {
    setEditId(null);
    setForm({ ...initialForm });
    setShowForm(true);
  };

  // OPEN EDIT FORM
  const openEditForm = (item) => {
    setEditId(item._id);

    setForm({
      title: item.title || "",
      fields: item.fields ?? 5,
      price: item.price ?? 0,
      description: item.description || "",
      active: item.active ?? true,
      bydefault: item.bydefault ?? false,
      subusercreate:item.subusercreate
    });

    setShowForm(true);
  };

  // CREATE / UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title.trim()) {
      return toast.error("Package title is required");
    }

    if (
      !Number.isInteger(form.fields) ||
      (form.fields !== -1 && form.fields < 1)
    ) {
      return toast.error("Fields must be -1 or at least 1");
    }

    if (!Number.isFinite(form.price) || form.price < 0) {
      return toast.error("Enter a valid price");
    }

    try {
      setSaving(true);

      if (editId) {
        await axios.put(`${updateApi}/${editId}`, {
          ...form,
          title: form.title.trim(),
        });

        toast.success("Package updated successfully");
      } else {
        await axios.post(createApi, {
          ...form,
          title: form.title.trim(),
        });

        toast.success("Package created successfully");
      }

      setShowForm(false);
      setEditId(null);
      setForm({ ...initialForm });

      await getPackages();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Something went wrong"
      );
    } finally {
      setSaving(false);
    }
  };

  // DELETE PACKAGE
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this package?"
    );

    if (!confirmDelete) return;

    try {
      setDeletingId(id);

      await axios.delete(`${deleteApi}/${id}`);

      toast.success("Package deleted successfully");

      setPackages((prev) =>
        prev.filter((item) => item._id !== id)
      );
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Unable to delete package"
      );
    } finally {
      setDeletingId(null);
    }
  };

  // MAKE DEFAULT PACKAGE
  // const handleDefault = async (item) => {
  //   if (item.bydefault) return;

  //   try {
  //     await axios.put(`${updateApi}/${item._id}`, {
  //       bydefault: true,
  //     });

  //     toast.success("Default package updated");

  //     await getPackages();
  //   } catch (error) {
  //     toast.error(
  //       error.response?.data?.message ||
  //       "Unable to update default package"
  //     );
  //   }
  // };

  // FILTER
  const filteredPackages = packages.filter((item) =>
    item.title?.toLowerCase().includes(search.toLowerCase())
  );

  // STATISTICS
  const totalPackages = packages.length;
  const activePackages = packages.filter((p) => p.active).length;
  const inactivePackages = packages.filter((p) => !p.active).length;
  const defaultPackage = packages.find((p) => p.bydefault);

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">

      {/* HEADER */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <div className="rounded-xl bg-indigo-100 p-2 text-indigo-600">
              <FaBoxOpen size={22} />
            </div>
            <span className="text-sm font-semibold text-indigo-600">
              MANAGEMENT PANEL
            </span>
          </div>

          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Lead Packages
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Create, manage and customize your lead packages.
          </p>
        </div>

        <button
          onClick={openCreateForm}
          className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700"
        >
          <FaPlus />
          Create Package
        </button>
      </div>

      {/* STATISTICS */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <StatCard
          title="Total Packages"
          value={totalPackages}
          icon={<FaLayerGroup />}
          color="bg-indigo-500"
        />

        <StatCard
          title="Active Packages"
          value={activePackages}
          icon={<FaCheckCircle />}
          color="bg-emerald-500"
        />

        <StatCard
          title="Inactive Packages"
          value={inactivePackages}
          icon={<FaTimesCircle />}
          color="bg-rose-500"
        />

        <StatCard
          title="Default Package"
          value={defaultPackage?.title || "Not Set"}
          icon={<FaStar />}
          color="bg-amber-500"
          small
        />
      </div>

      {/* SEARCH */}
      <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-bold text-slate-800">
            All Packages
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            {filteredPackages.length} packages found
          </p>
        </div>

        <div className="relative w-full sm:max-w-xs">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

          <input
            type="text"
            placeholder="Search packages..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
        </div>
      </div>

      {/* PACKAGE CARDS */}
      {loading ? (
        <div className="flex min-h-64 items-center justify-center rounded-2xl bg-white">
          <div className="text-center">
            <FaSpinner className="mx-auto animate-spin text-3xl text-indigo-600" />
            <p className="mt-3 text-sm text-slate-500">
              Loading packages...
            </p>
          </div>
        </div>
      ) : filteredPackages.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-16 text-center">
          <FaBoxOpen className="mx-auto text-5xl text-slate-300" />

          <h3 className="mt-4 text-lg font-bold text-slate-800">
            No packages found
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            Create your first lead package to get started.
          </p>

          <button
            onClick={openCreateForm}
            className="mt-5 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            Create Package
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredPackages.map((item) => (
            <div
              key={item._id}
              className={`relative overflow-hidden rounded-2xl border bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl ${
                item.bydefault
                  ? "border-amber-400 ring-1 ring-amber-200"
                  : "border-slate-200"
              }`}
            >
              <div
                className={`h-2 ${
                  item.bydefault
                    ? "bg-gradient-to-r from-amber-400 to-orange-500"
                    : "bg-gradient-to-r from-indigo-500 to-purple-500"
                }`}
              />

              <div className="p-5">

                {/* TITLE */}
                <div className="mb-4 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="break-words text-xl font-bold text-slate-900 uppercase">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-400">
                      ID: {item._id.slice(-8)}
                    </p>
                  </div>

                  {item.bydefault && (
                    <span className="flex shrink-0 items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-700">
                      <FaStar />
                      Default
                    </span>
                  )}
                </div>

                {/* PRICE */}
                <div className="mb-5 rounded-xl bg-indigo-50 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-indigo-500">
                    Package Price
                  </p>

                  <div className="mt-1 flex items-center text-3xl font-bold text-indigo-700">
                    <FaRupeeSign size={23} />
                    {Number(item.price || 0).toLocaleString("en-IN")}
                  </div>
                </div>

                {/* DETAILS */}
                <div className="mb-5 space-y-3">

                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-sm text-slate-500">
                      <FaLayerGroup className="text-indigo-500" />
                      Field Limit
                    </span>

                    <span className="font-bold text-slate-800">
                      {item.fields === -1 ? "Unlimited" : item.fields}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-sm text-slate-500">
                      <FaRegClock className="text-indigo-500" />
                      Status
                    </span>

                    {item.active ? (
                      <span className="flex items-center gap-1 text-sm font-semibold text-emerald-600">
                        <FaCheckCircle />
                        Active
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-sm font-semibold text-rose-500">
                        <FaTimesCircle />
                        Inactive
                      </span>
                    )}
                  </div>
                    
                       <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-sm text-slate-500">
                      <FaUserFriends  className="text-indigo-500" />
                      Sub users
                    </span>
                         <span className="font-bold text-slate-800">
                      {item.subusercreate === -1 ? "Unlimited" : item.subusercreate}
                    </span>

                    
                  </div>



                  <div className="flex items-start justify-between gap-3">
                    <span className="text-sm text-slate-500">
                      Description
                    </span>

                    <span className="max-w-[65%] break-words text-right text-sm text-slate-700">
                      {item.description || "No description"}
                    </span>
                  </div>
                </div>

                {/* DEFAULT */}
                {/* {!item.bydefault && (
                  <button
                    onClick={() => handleDefault(item)}
                    className="mb-4 flex w-full items-center justify-center gap-2 rounded-lg border border-amber-200 bg-amber-50 py-2.5 text-sm font-semibold text-amber-700 transition hover:bg-amber-100"
                  >
                    <FaStar />
                    Make Default Package
                  </button>
                )} */}

                {/* ACTIONS */}
                <div className="flex gap-3 border-t border-slate-100 pt-4">

                  <button
                    onClick={() => openEditForm(item)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-indigo-50 py-2.5 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-100"
                  >
                    <FaEdit />
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(item._id)}
                    disabled={deletingId === item._id}
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-rose-50 py-2.5 text-sm font-semibold text-rose-600 transition hover:bg-rose-100 disabled:opacity-50"
                  >
                    {deletingId === item._id ? (
                      <FaSpinner className="animate-spin" />
                    ) : (
                      <FaTrash />
                    )}
                    Delete
                  </button>

                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* CREATE / EDIT MODAL */}
      {showForm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/60 p-3 backdrop-blur-sm sm:p-5"
          onClick={(e) => {
            if (e.target === e.currentTarget && !saving) {
              setShowForm(false);
            }
          }}
        >
          <div className="my-auto w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl">

            {/* HEADER */}
            <div className="flex items-center justify-between bg-gradient-to-r from-indigo-600 to-purple-600 px-5 py-5 text-white sm:px-7">
              <div>
                <h2 className="text-xl font-bold">
                  {editId ? "Edit Package" : "Create New Package"}
                </h2>
                <p className="mt-1 text-sm text-indigo-100">
                  Enter your package information below.
                </p>
              </div>

              <button
                type="button"
                disabled={saving}
                onClick={() => setShowForm(false)}
                className="rounded-lg bg-white/20 p-2 transition hover:bg-white/30"
              >
                <FaTimes size={18} />
              </button>
            </div>

            {/* FORM */}
            <form
              onSubmit={handleSubmit}
              className="space-y-5 p-5 sm:p-7"
            >

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Package Title *
                </label>

                <input
                  type="text"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="e.g. Premium Package"
                  required
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Price (₹) *
                  </label>

                  <input
                    type="number"
                    name="price"
                    min="0"
                    step="0.01"
                    value={form.price}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Field Limit *
                  </label>

                  <input
                    type="number"
                    name="fields"
                    min="-1"
                    step="1"
                    value={form.fields}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                  />

                  <p className="mt-1 text-xs text-slate-400">
                    Enter -1 for unlimited fields.
                  </p>
                </div>
              </div>
 <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                   Sub user Create *
                  </label>

                 <select name="subusercreate" id="" 
                 value={form.subusercreate} required
                    onChange={handleChange}        className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
>

                  {  Array.from({length:13}).map((_, index)=><option value={index+3}
                  
                  
                  key={index+3}>{index+3}</option>)}
                  {/* <option value=""></option> */}
                 </select>


                  {/* <input
                    type="number"
                    name="fields"
                    min="-1"
                    step="1"
                    value={form.fields}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                  /> */}

                  {/* <p className="mt-1 text-xs text-slate-400">
                    Enter -1 for unlimited fields.
                  </p> */}
                </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Description
                </label>

                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Describe your package..."
                  className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
              </div>

              {/* CHECKBOXES */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 p-4 transition hover:bg-slate-50">
                  <div>
                    <p className="text-sm font-semibold text-slate-800">
                      Package Active
                    </p>
                    <p className="text-xs text-slate-400">
                      Enable this package
                    </p>
                  </div>

                  <input
                    type="checkbox"
                    name="active"
                    checked={form.active}
                    onChange={handleChange}
                    className="h-5 w-5 accent-indigo-600"
                  />
                </label>

                <label className="flex cursor-pointer items-center justify-between rounded-xl border border-amber-200 bg-amber-50 p-4 transition hover:bg-amber-100">
                  <div>
                    <p className="text-sm font-semibold text-amber-800">
                      Default Package
                    </p>
                    <p className="text-xs text-amber-600">
                      Set as default
                    </p>
                  </div>

                  <input
                    type="checkbox"
                    name="bydefault"
                    checked={form.bydefault}
                    onChange={handleChange}
                    className="h-5 w-5 accent-amber-500"
                  />
                </label>

              </div>

              {/* FOOTER */}
              <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">

                <button
                  type="button"
                  disabled={saving}
                  onClick={() => setShowForm(false)}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving ? (
                    <>
                      <FaSpinner className="animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <FaSave />
                      {editId ? "Update Package" : "Create Package"}
                    </>
                  )}
                </button>

              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

// STAT CARD
const StatCard = ({ title, value, icon, color, small = false }) => {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div
        className={`${color} flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-xl text-white shadow-lg`}
      >
        {icon}
      </div>

      <div className="min-w-0">
        <p className="text-sm font-medium text-slate-500">
          {title}
        </p>

        <h3
          className={`mt-1 truncate font-bold text-slate-900 ${
            small ? "text-base" : "text-2xl"
          }`}
        >
          {value}
        </h3>
      </div>
    </div>
  );
};

export default Page;
