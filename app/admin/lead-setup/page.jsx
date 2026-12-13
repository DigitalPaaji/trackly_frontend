"use client";

import React, { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import { base_url } from "@/components/utils";

import {
  FiType,
  FiMail,
  FiAlignLeft,
  FiHash, 
  FiPhone,
  FiCalendar,
  FiChevronDown,
  FiCircle,
  FiCheckSquare,
  FiPlus,
  FiTrash2,
  FiSave,
  FiClock,
  FiLink,
  FiLock,
  FiMenu,
  FiCopy,
  FiX,
  FiAlertCircle,
  FiZap,
  FiArrowRight,
  FiUsers,
  FiUserPlus,
} from "react-icons/fi";
import { IoText } from "react-icons/io5";
import { MdOutlineMessage, MdUpdate, MdViewWeek } from "react-icons/md";
import { BsCalendar2MonthFill } from "react-icons/bs";
import { IoIosColorPalette } from "react-icons/io";
import { RxDividerHorizontal } from "react-icons/rx";
import Link from "next/link";

const FIELD_TYPES = [
  { type: "text", label: "Name", icon: FiType },
  { type: "text", label: "Single Line Text", icon: IoText },
  { type: "paragraph", label: "Paragraph", icon: FiAlignLeft },
  { type: "email", label: "Email", icon: FiMail },
  { type: "textarea", label: "Long Answer", icon: MdOutlineMessage },
  { type: "number", label: "Number", icon: FiHash },
  { type: "phone", label: "Phone", icon: FiPhone },
  { type: "date", label: "Date", icon: FiCalendar },
  { type: "time", label: "Time", icon: FiClock },
  { type: "datetime", label: "Date & Time", icon: MdUpdate },
  { type: "month", label: "Month", icon: BsCalendar2MonthFill },
  { type: "week", label: "Week", icon: MdViewWeek },
  { type: "select", label: "Dropdown", icon: FiChevronDown },
  { type: "radio", label: "Multiple Choice", icon: FiCircle },
  { type: "checkbox", label: "Checkboxes", icon: FiCheckSquare },
  { type: "color", label: "Color", icon: IoIosColorPalette },
  { type: "password", label: "Password", icon: FiLock },
  { type: "url", label: "Website URL", icon: FiLink },
  { type: "divider", label: "Divider", icon: RxDividerHorizontal },
];

// Fields that have a list of choices
const OPTIONS_TYPES = ["select", "radio", "checkbox"];

// Fields where a custom placeholder makes sense
const PLACEHOLDER_TYPES = [
  "text",
  "email",
  "textarea",
  "number",
  "phone",
  "password",
  "url",
];

// Layout-only blocks: no answer is collected
const STATIC_TYPES = ["paragraph", "divider"];

const INPUT =
  "w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-50";

const createId = () => crypto.randomUUID();

const createField = (item) => ({
  _key: createId(),
  label: item.label,
  type: item.type,
  placeholder: item.label,
  helpText: "",
  required: false,
  disabled: false,
  unique: false,
  showInTable: false,
  options: OPTIONS_TYPES.includes(item.type) ? ["Option 1", "Option 2"] : [],
});

// Make sure fields coming from the server have every property we need
const normalizeField = (field) => ({
  _key: field._id || createId(),
  label: field.label ?? "",
  type: field.type ?? "text",
  placeholder: field.placeholder ?? "",
  helpText: field.helpText ?? "",
  required: !!field.required,
  disabled: !!field.disabled,
  unique: !!field.unique,
  showInTable: !!field.showInTable,
  options: Array.isArray(field.options) ? field.options : [],
});

const SaveButton = ({ saving, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    disabled={saving}
    className="flex items-center gap-2 rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-gray-700 disabled:opacity-50"
  >
    <FiSave size={16} />
    {saving ? "Saving..." : "Save form"}
  </button>
);

const Toggle = ({ label, checked, onChange }) => (
  <label className="flex cursor-pointer items-center gap-1.5 text-xs text-gray-600">
    <input
      type="checkbox"
      checked={checked}
      onChange={(e) => onChange(e.target.checked)}
      className="h-4 w-4 accent-blue-600"
    />
    {label}
  </label>
);

const OptionsEditor = ({ field, onChange, onAdd, onDelete }) => {
  const title =
    field.type === "select"
      ? "Dropdown options"
      : field.type === "radio"
        ? "Answer choices"
        : "Checkbox choices";

  return (
    <div className="mb-4 rounded-lg bg-gray-50 p-3">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-xs font-semibold text-gray-600">{title}</p>
        <span className="text-xs text-gray-400">
          {field.options.length} choices
        </span>
      </div>

      <div className="space-y-2">
        {field.options.map((option, i) => (
          <div key={i} className="flex items-center gap-2">
            {field.type === "radio" && (
              <FiCircle size={15} className="text-gray-400" />
            )}
            {field.type === "checkbox" && (
              <FiCheckSquare size={15} className="text-gray-400" />
            )}
            {field.type === "select" && (
              <span className="w-4 text-xs text-gray-400">{i + 1}.</span>
            )}

            <input
              type="text"
              value={option}
              onChange={(e) => onChange(i, e.target.value)}
              placeholder={`Option ${i + 1}`}
              className="min-w-0 flex-1 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-400"
            />

            <button
              type="button"
              onClick={() => onDelete(i)}
              disabled={field.options.length <= 1}
              title="Delete option"
              className="rounded-lg p-2 text-gray-400 hover:bg-red-50 hover:text-red-500 disabled:opacity-30"
            >
              <FiTrash2 size={15} />
            </button>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={onAdd}
        className="mt-3 flex items-center gap-2 text-xs font-semibold text-blue-600 hover:text-blue-800"
      >
        <FiPlus size={15} />
        Add another option
      </button>
    </div>
  );
};

// Disabled preview for date/time style inputs
const FieldPreview = ({ field }) => {
  const inputType = field.type === "datetime" ? "datetime-local" : field.type;
  return <input type={inputType} disabled className={INPUT} />;
};

const Page = () => {
  const { admin } = useSelector((state) => state.admin);

  const [fields, setFields] = useState([]);
  const [pageTitle, setPageTitle] = useState("");
  const [assignUser, setAssignUser] = useState("");
  const [saving, setSaving] = useState(false);
  const [leadLimitPopup, setLimitLeadPopUp] = useState(false);
   const [mySubUser,setMySubUser]=useState([])
  const [draggingId, setDraggingId] = useState(null);
  const [dragOverId, setDragOverId] = useState(null);

   const fetchMySubUser = async()=>{
    try {
    const response = await axios.get(`${base_url}/admin/subuser/getall`)
   const data = await response.data;
   if(data.success){
    setMySubUser(data.subUser)
   }
   else{
    setMySubUser([ ])
  }
} catch (error) {
  setMySubUser([ ])
    }
   }


useEffect(()=>{
  fetchMySubUser()
},[])





  const addField = (item) => {
    const limit = admin?.filedsCreates;

    if (typeof limit === "number" && fields.length >= limit) {
      setLimitLeadPopUp(true);
      return;
    }

    setFields((prev) => [...prev, createField(item)]);
  };

  const updateField = (id, changes) =>
    setFields((prev) =>
      prev.map((f) => (f._key === id ? { ...f, ...changes } : f)),
    );

  const deleteField = (id) =>
    setFields((prev) => prev.filter((f) => f._key !== id));

  const duplicateField = (field) =>
    setFields((prev) => {
      const index = prev.findIndex((f) => f._key === field._key);
      const copy = { ...field, _key: createId(), options: [...field.options] };
      const next = [...prev];
      next.splice(index + 1, 0, copy);
      return next;
    });

  /* ----------------------------- OPTION ACTIONS ---------------------------- */

  const updateOptions = (id, updater) =>
    setFields((prev) =>
      prev.map((f) =>
        f._key === id ? { ...f, options: updater(f.options) } : f,
      ),
    );

  const updateOption = (id, index, value) =>
    updateOptions(id, (opts) => opts.map((o, i) => (i === index ? value : o)));

  const addOption = (id) =>
    updateOptions(id, (opts) => [...opts, `Option ${opts.length + 1}`]);

  const deleteOption = (id, index) =>
    updateOptions(id, (opts) => opts.filter((_, i) => i !== index));

  /* ------------------------------ DRAG & DROP ------------------------------ */

  const resetDrag = () => {
    setDraggingId(null);
    setDragOverId(null);
  };

  const handleDragStart = (e, id) => {
    setDraggingId(id);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", id);
  };

  const handleDragOver = (e, id) => {
    e.preventDefault();
    if (draggingId !== id) setDragOverId(id);
  };

  const handleDrop = (e, targetId) => {
    e.preventDefault();

    const sourceId = draggingId || e.dataTransfer.getData("text/plain");

    if (!sourceId || sourceId === targetId) {
      resetDrag();
      return;
    }

    setFields((prev) => {
      const next = [...prev];
      const from = next.findIndex((f) => f._key === sourceId);
      const to = next.findIndex((f) => f._key === targetId);
      if (from === -1 || to === -1) return prev;

      const [moved] = next.splice(from, 1);
      next.splice(to, 0, moved);
      return next;
    });

    resetDrag();
  };

  /* --------------------------------- SAVE ---------------------------------- */

  const saveForm = async () => {
    if (saving) return;
    if (!pageTitle.trim()) {
      toast.error("Title is required");
      return;
    }
    if (!assignUser.trim()) {
      toast.error("Assigne to a user");
      return;
    }
    if (fields.length === 0) {
      toast.error("Add at least one field");
      return;
    }

    const invalid = fields.find(
      (f) =>
        !f.label.trim() ||
        (OPTIONS_TYPES.includes(f.type) &&
          (!f.options.length || f.options.some((o) => !o.trim()))),
    );

    if (invalid) {
      toast.error("Please complete all questions and options");
      return;
    }

    const preparedFields = fields.map((f) => ({
      label: f.label.trim(),
      type: f.type,
      placeholder: (f.placeholder || "").trim(),
      helpText: (f.helpText || "").trim(),
      required: f.required,
      disabled: f.disabled,
      unique: f.unique,
      showInTable: f.showInTable,
      options: OPTIONS_TYPES.includes(f.type)
        ? f.options.map((o) => o.trim())
        : [],
    }));

    try {
      setSaving(true);

      const { data } = await axios.post(
        `${base_url}/admin/leadsetup/fields/create`,
        { title: pageTitle.trim(), preparedFields, assignto: assignUser },
        { withCredentials: true },
      );

      if (data?.success) {
        toast.success("Form Add successfully!");
        setPageTitle("");
        setAssignUser("");
        setFields([]);
      } else {
        toast.error(data?.message || "Something went wrong");
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Unable to save form");
    } finally {
      setSaving(false);
    }
  };

  /* --------------------------------- RENDER -------------------------------- */

  return (
    <div className="h-screen overflow-auto bg-gray-50 p-4 md:p-7">
      <div className="mx-auto max-w-7xl">
        {/* HEADER */}

        {leadLimitPopup && (
          <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <div className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl">
              {/* Top Gradient */}
              <div className="relative bg-gradient-to-r from-orange-500 to-red-500 px-6 py-8 text-center">
                <button
                  onClick={() => setLimitLeadPopUp(false)}
                  className="absolute right-4 top-4 rounded-full bg-white/20 p-2 text-white transition hover:bg-white/30"
                >
                  <FiX size={20} />
                </button>

                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white/20 text-white">
                  <FiAlertCircle size={35} />
                </div>

                <h2 className="text-2xl font-bold text-white">
                  Package Limit Reached!
                </h2>

                <p className="mt-2 text-sm text-white/90">
                  You've reached your current package limit.
                </p>
              </div>

              {/* Content */}
              <div className="px-6 py-7 text-center">
                <h3 className="text-lg font-semibold text-gray-800">
                  Upgrade Your Plan
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Your current package limit has been exceeded. Upgrade your
                  plan to unlock more features and continue growing your
                  business without interruptions.
                </p>

                <div className="mt-6 flex flex-col gap-3">
                  <Link
                    href="/admin/packages"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 px-5 py-3.5 font-semibold text-white shadow-lg shadow-orange-200 transition hover:scale-[1.02] hover:shadow-xl"
                  >
                    <FiZap size={19} />
                    Upgrade Your Plan
                    <FiArrowRight size={18} />
                  </Link>

                  <button
                    onClick={() => setLimitLeadPopUp(false)}
                    className="w-full rounded-xl border border-gray-200 px-5 py-3 font-semibold text-gray-600 transition hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                </div>

                <p className="mt-5 text-xs text-gray-400">
                  Choose a plan that fits your business needs.
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              Lead Form Builder
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Create your form with simple drag and drop
            </p>
          </div>

          <SaveButton saving={saving} onClick={saveForm} />
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[450px_minmax(0,1fr)]">
          {/* SIDEBAR */}
          <aside className="h-fit rounded-xl border border-gray-400 bg-gray-300 p-4 lg:sticky lg:top-4">
            <h2 className="font-semibold text-gray-800">Add a field</h2>
            <p className="mb-4 mt-1 text-xs text-gray-700">
              Select a field to add to your form
            </p>

            <div className="grid grid-cols-2 gap-2">
              {FIELD_TYPES.map((item, index) => {
                const Icon = item.icon;
                return (
                  <button
                    key={`${item.type}-${item.label}-${index}`}
                    type="button"
                    onClick={() => addField(item)}
                    className="flex cursor-pointer items-center gap-2 rounded-lg border border-gray-100 bg-white p-3 text-left transition hover:border-blue-600 hover:bg-blue-200"
                  >
                    <Icon size={17} className="shrink-0 text-gray-500" />
                    <span className="text-xs font-medium text-gray-700">
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>

       {mySubUser.length === 0 ? (
            <main className="flex min-h-[650px] items-center justify-center rounded-xl border border-gray-200 bg-white/60 p-6 shadow-xl md:p-8">
              <div className="mx-auto flex max-w-md flex-col items-center text-center">
        
                <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 ring-8 ring-blue-50/50">
                  <FiUsers size={38} />
                </div>

               
                <h2 className="text-2xl font-bold tracking-tight text-gray-900">
                  No Sub Users Found
                </h2>

              
                <p className="mt-3 text-sm leading-6 text-gray-500 md:text-base">
                  You don't have any sub users in your team yet. To assign
                  leads, you first need to create a sub user who can manage and
                  follow up with assigned leads.
                </p>

            
                <Link
                  href="/admin/subusers?create=true"
                  className="group mt-7 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-xl"
                >
                  <FiUserPlus size={18} />
                  Create Sub User
                  <FiArrowRight
                    size={17}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>

                <p className="mt-4 text-xs text-gray-400">
                  Add team members to start assigning and managing leads.
                </p>
              </div>
            </main>
          ) : ( 
            <main className="min-h-[650px] rounded-xl border border-gray-200 bg-white/40 p-5 shadow-2xl md:p-8">
              <div className="mx-auto max-w-2xl">
                <div className="space-y-4">
                  <div className="relative w-full group">
                    <span className="absolute -left-0.5 top-2 bottom-2 w-1.5 rounded bg-gradient-to-b from-indigo-500 to-purple-500 opacity-70 transition-all duration-300 group-focus-within:opacity-100"></span>
                    <input
                      type="text"
                      id="input"
                      placeholder=""
                      value={pageTitle}
                      onChange={(e) => setPageTitle(e.target.value)}
                      className="peer w-full pl-6 pr-4 pt-6 pb-2 text-sm text-gray-800 bg-white border border-gray-200 rounded-lg shadow-md focus:border-transparent focus:ring-2 focus:ring-indigo-300 focus:outline-none transition-all duration-300 delay-200 placeholder-transparent"
                    />
                    <label
                      for="input"
                      className="absolute left-6 top-3.5 text-sm text-gray-500 transition-all duration-200 ease-in-out peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-1 peer-focus:text-sm peer-focus:text-indigo-500 peer-focus:font-semibold cursor-text"
                    >
                      Page title
                    </label>
                  </div>

                  {fields.length === 0 && (
                    <div className="flex min-h-64 flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-200 text-center">
                      <FiPlus size={30} className="mb-3 text-gray-300" />
                      <p className="font-medium text-gray-700">
                        No fields added
                      </p>
                      <p className="mt-1 text-sm text-gray-400">
                        Choose a field type from the sidebar
                      </p>
                    </div>
                  )}

                  {/* FIELDS */}
                  {fields.map((field) => {
                    const isStatic = STATIC_TYPES.includes(field.type);
                    const hasOptions = OPTIONS_TYPES.includes(field.type);
                    const hasPlaceholder = PLACEHOLDER_TYPES.includes(
                      field.type,
                    );
                    const hasPreview =
                      !isStatic && !hasOptions && !hasPlaceholder;

                    return (
                      <div
                        key={field._key}
                        onDragOver={(e) => handleDragOver(e, field._key)}
                        onDrop={(e) => handleDrop(e, field._key)}
                        className={`rounded-xl border bg-white p-4 transition-all ${
                          draggingId === field._key
                            ? "scale-[0.98] border-blue-400 opacity-40"
                            : dragOverId === field._key
                              ? "border-dashed border-blue-500 bg-blue-50"
                              : "border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        {/* HEADER */}
                        <div className="mb-3 flex items-start gap-3">
                          <div
                            draggable
                            onDragStart={(e) => handleDragStart(e, field._key)}
                            onDragEnd={resetDrag}
                            title="Drag to reorder"
                            className="mt-1 cursor-grab touch-none rounded-md p-1 text-gray-400 hover:bg-gray-100 active:cursor-grabbing"
                          >
                            <FiMenu size={19} />
                          </div>

                          <div className="min-w-0 flex-1">
                            <span className="mb-1 inline-block rounded bg-gray-100 px-2 py-0.5 text-[10px] font-medium uppercase text-gray-500">
                              {field.type}
                            </span>

                            <div className="flex items-center">
                              <input
                                type="text"
                                value={field.label}
                                onChange={(e) =>
                                  updateField(field._key, {
                                    label: e.target.value,
                                  })
                                }
                                placeholder={
                                  field.type === "paragraph"
                                    ? "Enter text"
                                    : "Enter question"
                                }
                                className="min-w-0 flex-1 border-0 bg-transparent p-1 text-base font-semibold text-gray-800 outline-none focus:bg-gray-50"
                              />
                              {field.required && (
                                <span className="text-red-700">*</span>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => duplicateField(field)}
                              title="Duplicate field"
                              className="rounded-lg p-2 text-gray-400 hover:bg-blue-50 hover:text-blue-600"
                            >
                              <FiCopy size={16} />
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteField(field._key)}
                              title="Delete field"
                              className="rounded-lg p-2 text-gray-400 hover:bg-red-50 hover:text-red-500"
                            >
                              <FiTrash2 size={16} />
                            </button>
                          </div>
                        </div>

                        {/* DIVIDER */}
                        {field.type === "divider" && (
                          <div className="py-3">
                            <hr className="border-gray-300" />
                          </div>
                        )}

                        {/* PLACEHOLDER */}
                        {hasPlaceholder && (
                          <input
                            type="text"
                            value={field.placeholder}
                            onChange={(e) =>
                              updateField(field._key, {
                                placeholder: e.target.value,
                              })
                            }
                            placeholder="Placeholder (optional)"
                            className="mb-3 w-full rounded-lg border border-gray-100 bg-gray-50 px-3 py-2 text-sm text-gray-600/80 outline-none focus:border-gray-300"
                          />
                        )}

                        {/* PREVIEW (date, time, color...) */}
                        {hasPreview && (
                          <div className="mb-4">
                            <FieldPreview field={field} />
                          </div>
                        )}

                        {/* OPTIONS */}
                        {hasOptions && (
                          <OptionsEditor
                            field={field}
                            onChange={(i, v) => updateOption(field._key, i, v)}
                            onAdd={() => addOption(field._key)}
                            onDelete={(i) => deleteOption(field._key, i)}
                          />
                        )}

                        {/* SETTINGS */}
                        {!isStatic && (
                          <div className="flex flex-wrap items-center gap-x-7 gap-y-2 border-t border-gray-100 pt-3">
                            <Toggle
                              label="Required"
                              checked={field.required}
                              onChange={(v) =>
                                updateField(field._key, { required: v })
                              }
                            />
                            <Toggle
                              label="Disabled"
                              checked={field.disabled}
                              onChange={(v) =>
                                updateField(field._key, { disabled: v })
                              }
                            />
                            <Toggle
                              label="Unique"
                              checked={field.unique}
                              onChange={(v) =>
                                updateField(field._key, { unique: v })
                              }
                            />
                            <Toggle
                              label="Show in table"
                              checked={field.showInTable}
                              onChange={(v) =>
                                updateField(field._key, { showInTable: v })
                              }
                            />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {fields.length > 0 && (
                  <div className="mt-7 flex w-full flex-col gap-4 border-t border-gray-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <div className="w-full sm:max-w-xs">
                      <label
                        htmlFor="assignUser"
                        className="mb-2 block text-sm font-semibold text-gray-700"
                      >
                        Assign Form To
                      </label>

                      <select
                        id="assignUser"
                        name="assignUser"
                        value={assignUser}
                        onChange={(e) => setAssignUser(e.target.value)}
                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-700 shadow-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                      >
                        <option value="">Select a sub user</option>
                        {mySubUser.map((item) => (
                          <option key={item._id} value={item._id}>
                            {item.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="w-full sm:w-auto sm:self-end">
                      <SaveButton saving={saving} onClick={saveForm} />
                    </div>
                  </div>
                )}

                {/* DRAG HELP */}
                {fields.length > 1 && (
                  <p className="mt-5 text-center text-xs text-gray-400">
                    <FiMenu className="mr-1 inline" size={13} />
                    Drag the handle beside a field to change its order.
                  </p>
                )}
              </div>
            </main>
         )}


        </div>
      </div>
    </div>
  );
};

export default Page;
