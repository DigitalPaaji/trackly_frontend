
"use client";

import { base_url } from "@/components/utils";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { FaIndianRupeeSign } from "react-icons/fa6";
import {
  FiX,
  FiFileText,
  FiAlignLeft,
  FiCheck,
  FiLoader,
  FiLayers,
  FiEdit2,
  FiTrash2,
  FiPlus,
  FiPackage,
  FiRefreshCw,
} from "react-icons/fi";
import { toast } from "react-toastify";

// ================= POPUP =================

const CreateFormPopup = ({ onClose, onSubmit, initialData }) => {
  const isEdit = Boolean(initialData);

  const [formData, setFormData] = useState({
    title: initialData?.title || "",
    fields: initialData?.fields ?? 4,
    des: initialData?.des || "",
    price: initialData?.price ?? 0,
    color: initialData?.color || "#6366f1",
  });

  const [loading, setLoading] = useState(false);

  const colors = [
    "#6366f1",
    "#8b5cf6",
    "#ec4899",
    "#ef4444",
    "#f97316",
    "#eab308",
    "#10b981",
    "#06b6d4",
    "#3b82f6",
    "#64748b",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "fields" || name === "price"
          ? value === ""
            ? ""
            : Number(value)
          : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      toast.error("Package title is required");
      return;
    }

    if (formData.fields === "" || formData.fields < 1) {
      toast.error("Fields must be at least 1");
      return;
    }

    if (
      formData.price === "" ||
      !Number.isFinite(formData.price) ||
      formData.price < 0
    ) {
      toast.error("Price cannot be negative");
      return;
    }

    try {
      setLoading(true);

      await onSubmit({
        ...formData,
        title: formData.title.trim(),
        price: Number(formData.price),
        fields: Number(formData.fields),
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <FiPackage size={22} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-gray-900">
                {isEdit ? "Edit Package" : "Create New Package"}
              </h2>
              <p className="text-sm text-gray-500">
                Manage your subscription package
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
          >
            <FiX size={21} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5 p-6">

          {/* Title */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Package Title *
            </label>

            <div className="relative">
              <FiFileText className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g. Basic Package"
                maxLength={60}
                required
                className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50"
              />
            </div>
          </div>

          {/* Fields */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Field Count *
            </label>

            <div className="relative">
              <FiLayers className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

              <input
                type="number"
                name="fields"
                value={formData.fields}
                onChange={handleChange}
                min="1"
                max="100"
                required
                className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50"
              />
            </div>
          </div>

          {/* Price */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Price *
            </label>

            <div className="relative">
              <FaIndianRupeeSign className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                min="0"
                step="0.01"
                required
                className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50"
              />
            </div>
            <p className="mt-1 text-xs text-gray-400">
              Enter 0 for a free package.
            </p>
          </div>

          {/* Description */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Description
              <span className="ml-1 font-normal text-gray-400">(Optional)</span>
            </label>

            <div className="relative">
              <FiAlignLeft className="absolute left-3 top-3 text-gray-400" />

              <textarea
                name="des"
                value={formData.des}
                onChange={handleChange}
                rows={3}
                maxLength={300}
                placeholder="Describe this package..."
                className="w-full resize-none rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50"
              />
            </div>

            <p className="mt-1 text-right text-xs text-gray-400">
              {formData.des.length}/300
            </p>
          </div>

          {/* Colors */}
          <div>
            <label className="mb-3 block text-sm font-semibold text-gray-700">
              Package Color
            </label>

            <div className="flex flex-wrap items-center gap-3">
              {colors.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() =>
                    setFormData((prev) => ({ ...prev, color }))
                  }
                  style={{ backgroundColor: color }}
                  className={`flex h-9 w-9 items-center justify-center rounded-full transition ${
                    formData.color === color
                      ? "scale-110 ring-2 ring-gray-800 ring-offset-2"
                      : "hover:scale-110"
                  }`}
                >
                  {formData.color === color && (
                    <FiCheck className="text-white" size={18} />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 border-t border-gray-100 pt-5">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="flex-1 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
            >
              {loading ? (
                <>
                  <FiLoader className="animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <FiCheck size={18} />
                  {isEdit ? "Update Package" : "Create Package"}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// ================= MAIN PAGE =================

const Page = () => {
  const [allPackage, setAllPackage] = useState([]);
  const [showCreate, setShowCreate] = useState(false);
  const [editPackage, setEditPackage] = useState(null);
  const [deletePackage, setDeletePackage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  // GET PACKAGES
  const fetchPackage = async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        `${base_url}/super-admin/packages/get`
      );

      const data = response.data;

      if (data.success) {
        setAllPackage(data.packages || []);
      } else {
        setAllPackage([]);
      }
    } catch (error) {
      setAllPackage([]);
      toast.error(
        error?.response?.data?.message || "Failed to load packages"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPackage();
  }, []);

  // CREATE PACKAGE
  const onSubmit = async (info) => {
    try {
      const response = await axios.post(
        `${base_url}/super-admin/packages/create`,
        info
      );

      const data = response.data;

      if (data.success) {
        setAllPackage((prev) => [...prev, data.data]);
        toast.success(data.message || "Package created successfully");
        setShowCreate(false);
      } else {
        toast.error(data.message || "Unable to create package");
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Something went wrong"
      );
    }
  };

  // UPDATE PACKAGE
  const onUpdate = async (info) => {
    if (!editPackage?._id) return;

    try {
      const response = await axios.put(
        `${base_url}/super-admin/packages/update/${editPackage._id}`,
        info
      );

      const data = response.data;

      if (data.success) {
        setAllPackage((prev) =>
          prev.map((item) =>
            item._id === editPackage._id
              ? data.data
              : item
          )
        );

        toast.success(data.message || "Package updated successfully");
        setEditPackage(null);
      } else {
        toast.error(data.message || "Unable to update package");
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Update failed"
      );
    }
  };

  // DELETE PACKAGE
  const onDelete = async () => {
    if (!deletePackage?._id) return;

    try {
      setDeleteLoading(true);

      const response = await axios.delete(
        `${base_url}/super-admin/packages/delete/${deletePackage._id}`
      );

      const data = response.data;

      if (data.success) {
        setAllPackage((prev) =>
          prev.filter((item) => item._id !== deletePackage._id)
        );

        toast.success(data.message || "Package deleted successfully");
        setDeletePackage(null);
      } else {
        toast.error(data.message || "Unable to delete package");
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Delete failed"
      );
    } finally {
      setDeleteLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">

      {/* PAGE HEADER */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Package Management
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Create, update and manage your subscription packages.
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={fetchPackage}
            disabled={loading}
            className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-100"
          >
            <FiRefreshCw className={loading ? "animate-spin" : ""} />
            Refresh
          </button>

          <button
            onClick={() => setShowCreate(true)}
            className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700"
          >
            <FiPlus size={18} />
            Create Package
          </button>
        </div>
      </div>

      {/* STATS */}
      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Packages</p>
              <h2 className="mt-2 text-3xl font-bold text-gray-900">
                {allPackage.length}
              </h2>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <FiPackage size={24} />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Free Packages</p>
              <h2 className="mt-2 text-3xl font-bold text-gray-900">
                {allPackage.filter((item) => item.price === 0).length}
              </h2>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <FaIndianRupeeSign size={22} />
            </div>
          </div>
        </div>
      </div>

      {/* PACKAGE LIST */}
      <div className="mb-5">
        <h2 className="text-lg font-bold text-gray-900">
          All Packages
        </h2>
      </div>

      {loading && allPackage.length === 0 ? (
        <div className="flex justify-center py-20">
          <FiLoader className="animate-spin text-3xl text-indigo-600" />
        </div>
      ) : allPackage.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-white py-20 text-center">
          <FiPackage className="mx-auto mb-3 text-4xl text-gray-300" />
          <h3 className="font-semibold text-gray-800">
            No packages found
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Create your first subscription package.
          </p>

          <button
            onClick={() => setShowCreate(true)}
            className="mt-5 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            Create Package
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

          {allPackage.map((item) => (
            <div
              key={item._id}
              className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              {/* Color Header */}
              <div
                className="relative h-3"
                style={{ backgroundColor: item.color || "#6366f1" }}
              />

              <div className="p-6">

                {/* Title and actions */}
                <div className="flex items-start justify-between">
                  <div>
                    <span
                      className="inline-block rounded-lg px-3 py-1 text-xs font-semibold capitalize"
                      style={{
                        backgroundColor: `${item.color || "#6366f1"}15`,
                        color: item.color || "#6366f1",
                      }}
                    >
                      Subscription
                    </span>

                    <h3 className="mt-3 text-xl font-bold capitalize text-gray-900">
                      {item.title}
                    </h3>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => setEditPackage(item)}
                      title="Edit Package"
                      className="rounded-lg bg-blue-50 p-2.5 text-blue-600 transition hover:bg-blue-100"
                    >
                      <FiEdit2 size={17} />
                    </button>

                    <button
                      onClick={() => setDeletePackage(item)}
                      title="Delete Package"
                      className="rounded-lg bg-red-50 p-2.5 text-red-600 transition hover:bg-red-100"
                    >
                      <FiTrash2 size={17} />
                    </button>
                  </div>
                </div>

                {/* Price */}
                <div className="my-6">
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-bold text-gray-900">
                      ₹{Number(item.price).toLocaleString("en-IN")}
                    </span>

                    {item.price === 0 && (
                      <span className="text-sm font-medium text-emerald-600">
                        Free
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-gray-400">
                    Package price
                  </p>
                </div>

                {/* Fields */}
                <div className="flex items-center justify-between rounded-xl bg-gray-50 p-4">
                  <div className="flex items-center gap-3">
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-lg"
                      style={{
                        backgroundColor: `${item.color || "#6366f1"}15`,
                        color: item.color || "#6366f1",
                      }}
                    >
                      <FiLayers size={20} />
                    </div>

                    <span className="text-sm font-medium text-gray-600">
                      Allowed Fields
                    </span>
                  </div>

                  <span className="text-lg font-bold text-gray-900">
                    {item.fields}
                  </span>
                </div>

                {/* Description */}
                <div className="mt-5 min-h-12">
                  <p className="text-sm leading-6 text-gray-500">
                    {item.des || "No description available."}
                  </p>
                </div>

                {/* Footer */}
                <div className="mt-5 border-t border-gray-100 pt-4">
                  <p className="text-xs text-gray-400">
                    Created:{" "}
                    {item.createdAt
                      ? new Date(item.createdAt).toLocaleDateString("en-IN")
                      : "N/A"}
                  </p>
                </div>
              </div>
            </div>
          ))}

        </div>
      )}

      {/* CREATE POPUP */}
      {showCreate && (
        <CreateFormPopup
          onClose={() => setShowCreate(false)}
          onSubmit={onSubmit}
        />
      )}

      {/* EDIT POPUP */}
      {editPackage && (
        <CreateFormPopup
          key={editPackage._id}
          initialData={editPackage}
          onClose={() => setEditPackage(null)}
          onSubmit={onUpdate}
        />
      )}

      {/* DELETE CONFIRMATION */}
      {deletePackage && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-600">
              <FiTrash2 size={25} />
            </div>

            <h2 className="mt-4 text-center text-xl font-bold text-gray-900">
              Delete Package?
            </h2>

            <p className="mt-2 text-center text-sm leading-6 text-gray-500">
              Are you sure you want to delete{" "}
              <strong className="capitalize text-gray-800">
                {deletePackage.title}
              </strong>
              ? This action cannot be undone.
            </p>

            <div className="mt-7 flex gap-3">
              <button
                onClick={() => setDeletePackage(null)}
                disabled={deleteLoading}
                className="flex-1 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                onClick={onDelete}
                disabled={deleteLoading}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
              >
                {deleteLoading ? (
                  <>
                    <FiLoader className="animate-spin" />
                    Deleting...
                  </>
                ) : (
                  <>
                    <FiTrash2 />
                    Delete
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Page;
