
"use client";

import React, { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { useParams, useRouter } from "next/navigation";
import { base_url } from "@/components/utils";

import {
  FiUser,
  FiMail,
  FiPhone,
  FiMessageSquare,
  FiRefreshCw,
  FiAlertCircle,
  FiCheckCircle,
  FiLoader,
  FiLock,
  FiKey,
  FiHash,
  FiLink,
  FiCalendar,
  FiClock,
  FiDroplet,
  FiList,
  FiSend,
  FiX,
  FiEye,
  FiEyeOff,
  FiArrowLeft,
  FiEdit,
  FiUserCheck,
  FiActivity,
} from "react-icons/fi";
import { useSelector } from "react-redux";
import FollowUp from "@/components/LeadsFol/FollowUpUser";

// Supported field types
const ALLOWED_TYPES = [
  "text", "textarea", "email", "number", "phone",
  "password", "url", "date", "time", "datetime",
  "month", "week", "color", "select", "radio",
  "checkbox", "paragraph", "divider",
];

const LAYOUT_TYPES = ["paragraph", "divider"];

const isLayout = (field) => LAYOUT_TYPES.includes(field.type);

const NATIVE_INPUT_TYPE = {
  text: "text",
  email: "email",
  number: "number",
  phone: "tel",
  password: "password",
  url: "url",
  date: "date",
  time: "time",
  datetime: "datetime-local",
  month: "month",
  week: "week",
  color: "color",
};

const normalizeOption = (option) =>
  typeof option === "string"
    ? { value: option, label: option }
    : { value: option.value, label: option.label ?? option.value };

// Convert saved date to input-compatible value
const formatInputDate = (value, type) => {
  if (!value) return "";

  if (type === "datetime") {
    const date = new Date(value);

    if (isNaN(date.getTime())) return "";

    const offset = date.getTimezoneOffset() * 60000;

    return new Date(date.getTime() - offset)
      .toISOString()
      .slice(0, 16);
  }

  if (type === "date") {
    return String(value).slice(0, 10);
  }

  return value;
};

const toISOStringOrNull = (value) => {
  if (!value) return null;

  const date = new Date(value);

  return isNaN(date.getTime()) ? null : date.toISOString();
};

const getStatusStyle = (status) => {
  const styles = {
    new: "bg-blue-50 text-blue-700 border-blue-200",
    read: "bg-amber-50 text-amber-700 border-amber-200",
    archived: "bg-gray-100 text-gray-600 border-gray-200",
  };

  return styles[status?.toLowerCase()] ||
    "bg-purple-50 text-purple-700 border-purple-200";
};

const formatDate = (date) => {
  if (!date) return "Not scheduled";

  const parsed = new Date(date);

  if (isNaN(parsed.getTime())) return "Not scheduled";

  return parsed.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

// Build initial form values from dynamic setup and saved lead
const buildLeadFormData = (fields, leadFields = {}) => {
  const initial = {};

  fields.forEach((field) => {
    if (isLayout(field)) return;

    const savedValue = leadFields[field.label];

    if (field.type === "checkbox") {
      initial[field._id] = savedValue
        ? String(savedValue).split(",").map((v) => v.trim()).filter(Boolean)
        : [];
    } else if (field.type === "datetime" || field.type === "date") {
      initial[field._id] = formatInputDate(savedValue, field.type);
    } else if (field.type === "color") {
      initial[field._id] = savedValue || "#000000";
    } else {
      initial[field._id] = savedValue ?? "";
    }
  });

  return initial;
};

const Page = () => {
  const { id } = useParams();
  const router = useRouter();
    const { subUser } = useSelector((state) => state.subUser);
  const [lead, setLead] = useState(null);
  const [allFields, setAllFields] = useState([]);
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [visiblePasswords, setVisiblePasswords] = useState({});

  // Lead additional information
  const [status, setStatus] = useState("new");
  const [lastFollowup, setLastFollowup] = useState("");
  const [nextFollowup, setNextFollowup] = useState("");

  const inputFields = allFields.filter((field) => !isLayout(field));

  // Fetch lead + dynamic setup
  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setErrors({});

      const [leadResponse, setupResponse] = await Promise.all([
        axios.get(`${base_url}/leads/getlead/${id}?apitype=edit`),
        axios.get(`${base_url}/leads/getleads/setup`),
      ]);

      if (!leadResponse.data.success) {
        throw new Error(leadResponse.data.message || "Unable to fetch lead");
      }

      if (!setupResponse.data.success) {
        throw new Error("Unable to fetch lead setup");
      }

      const leadData = leadResponse.data.lead;

      const fields = (setupResponse.data.setup?.fields || []).filter(
        (field) => ALLOWED_TYPES.includes(field.type)
      );

      setLead(leadData);
      setAllFields(fields);

      setFormData(buildLeadFormData(fields, leadData.fields || {}));

      setStatus(leadData.status || "new");

      setLastFollowup(
        formatInputDate(leadData.lastFollowup, "datetime")
      );

      setNextFollowup(
        formatInputDate(leadData.nextFollowup, "datetime")
      );

    } catch (error) {
      console.error("Fetch lead error:", error);

      setErrors({
        submit:
          error.response?.data?.message ||
          error.message ||
          "Unable to load lead details",
      });
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    if (id) fetchData();
  }, [id, fetchData]);

  // Input change
  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field._id]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [field._id]: "",
      submit: "",
    }));

    setSuccess(false);
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    inputFields.forEach((field) => {
      const value = formData[field._id];

      const empty =
        value === undefined ||
        value === null ||
        value === "" ||
        (Array.isArray(value) && value.length === 0);

      if (field.required && empty) {
        newErrors[field._id] = `${field.label} is required`;
        return;
      }

      if (empty) return;

      if (
        field.type === "email" &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
      ) {
        newErrors[field._id] = "Enter a valid email address";
      }

      if (
        field.type === "phone" &&
        !/^[0-9+\-\s()]{7,20}$/.test(value)
      ) {
        newErrors[field._id] = "Enter a valid phone number";
      }

      if (field.type === "number") {
        const num = Number(value);

        if (Number.isNaN(num)) {
          newErrors[field._id] = "Enter a valid number";
        } else if (field.min !== undefined && num < Number(field.min)) {
          newErrors[field._id] = `Minimum value is ${field.min}`;
        } else if (field.max !== undefined && num > Number(field.max)) {
          newErrors[field._id] = `Maximum value is ${field.max}`;
        }
      }

      if (field.type === "url") {
        try {
          const parsed = new URL(value);

          if (!["http:", "https:"].includes(parsed.protocol)) {
            throw new Error();
          }
        } catch {
          newErrors[field._id] = "Enter a valid URL";
        }
      }

      if (["select", "radio"].includes(field.type)) {
        const allowed = (field.options || []).map(
          (option) => normalizeOption(option).value
        );

        if (allowed.length && !allowed.includes(value)) {
          newErrors[field._id] = "Select a valid option";
        }
      }
    });

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Reset form to original lead data
  const resetForm = () => {
    if (!lead) return;

    setFormData(
      buildLeadFormData(allFields, lead.fields || {})
    );

    setStatus(lead.status || "new");

    setLastFollowup(
      formatInputDate(lead.lastFollowup, "datetime")
    );

    setNextFollowup(
      formatInputDate(lead.nextFollowup, "datetime")
    );

    setErrors({});
    setSuccess(false);
    setVisiblePasswords({});
  };

  // Submit updated lead
  const handleSubmit = async (e) => {
    e.preventDefault();

    setSuccess(false);
    setErrors({});

    if (!validateForm()) return;

    try {
      setSubmitting(true);

      const fields = {};

      inputFields.forEach((field) => {
        let value = formData[field._id];

        // Keep existing password if the password field is left blank
        if (field.type === "password" && !value) {
          value = lead.fields?.[field.label] ?? "";
        }

        if (Array.isArray(value)) {
          value = value.join(", ");
        }

        fields[field.label] = value ?? "";
      });

      const uniqueFields = inputFields
        .filter((field) => field.unique === true)
        .map((field) => field.label);

      const payload = {
        fields,
        uniqueFields,
        status,
        lastFollowup: toISOStringOrNull(lastFollowup),
        nextFollowup: toISOStringOrNull(nextFollowup),
      };

      // Change this URL/method if your backend uses a different update route
      const response = await axios.put(
        `${base_url}/leads/update/${id}`,
        payload
      );

      if (response.data.success) {
        setSuccess(true);

        // Refresh updated data
        await fetchData();

      } else {
        setErrors({
          submit: response.data.message || "Unable to update lead",
        });
      }

    } catch (error) {
      console.error("Update lead error:", error);

      setErrors({
        submit:
          error.response?.data?.message ||
          "Something went wrong while updating lead",
      });
    } finally {
      setSubmitting(false);
    }
  };

  // Field icon
  const getFieldIcon = (type) => {
    switch (type) {
      case "email": return <FiMail />;
      case "phone": return <FiPhone />;
      case "textarea": return <FiMessageSquare />;
      case "number": return <FiHash />;
      case "password": return <FiKey />;
      case "url": return <FiLink />;
      case "date":
      case "month":
      case "week":
      case "datetime": return <FiCalendar />;
      case "time": return <FiClock />;
      case "color": return <FiDroplet />;
      case "select":
      case "radio":
      case "checkbox": return <FiList />;
      default: return <FiUser />;
    }
  };

  // Render layout fields
  const renderLayoutField = (field) => {
    if (field.type === "divider") {
      return (
        <div className="flex items-center gap-3" role="separator">
          <div className="h-px flex-1 bg-gray-200" />
          {field.label && (
            <span className="text-xs font-semibold text-gray-400">
              {field.label}
            </span>
          )}
          {field.label && <div className="h-px flex-1 bg-gray-200" />}
        </div>
      );
    }

    return (
      <div className="rounded-xl bg-gray-50 px-4 py-3">
        {field.label && (
          <p className="mb-1 text-sm font-semibold text-gray-700">
            {field.label}
          </p>
        )}

        <p className="whitespace-pre-line text-sm text-gray-500">
          {field.content || field.placeholder || ""}
        </p>
      </div>
    );
  };

  // Render dynamic inputs
  const renderField = (field) => {
    const value = formData[field._id] ?? "";
    const hasError = errors[field._id];

    const baseClass = `
      w-full rounded-xl border bg-white px-4 py-3
      text-sm text-gray-800 outline-none transition
      placeholder:text-gray-400
      ${
        hasError
          ? "border-red-400 focus:ring-4 focus:ring-red-50"
          : "border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
      }
      ${field.disabled ? "cursor-not-allowed bg-gray-100" : ""}
    `;

    const sharedProps = {
      id: field._id,
      name: field._id,
      disabled: field.disabled,
      value,
      onChange: (e) => handleChange(field, e.target.value),
    };

    const placeholder = field.placeholder || `Enter ${field.label}`;

    switch (field.type) {
      case "textarea":
        return (
          <textarea
            {...sharedProps}
            placeholder={placeholder}
            rows={4}
            maxLength={field.maxLength}
            className={`${baseClass} resize-none`}
          />
        );

      case "select":
        return (
          <select {...sharedProps} className={baseClass}>
            <option value="">Select {field.label}</option>

            {(field.options || []).map((option, index) => {
              const opt = normalizeOption(option);

              return (
                <option key={index} value={opt.value}>
                  {opt.label}
                </option>
              );
            })}
          </select>
        );

      case "radio":
        return (
          <div className="flex flex-wrap gap-4" role="radiogroup">
            {(field.options || []).map((option, index) => {
              const opt = normalizeOption(option);

              return (
                <label
                  key={index}
                  className="flex cursor-pointer items-center gap-2 text-sm text-gray-700"
                >
                  <input
                    type="radio"
                    name={field._id}
                    value={opt.value}
                    checked={value === opt.value}
                    disabled={field.disabled}
                    onChange={(e) =>
                      handleChange(field, e.target.value)
                    }
                    className="h-4 w-4 accent-blue-600"
                  />
                  {opt.label}
                </label>
              );
            })}
          </div>
        );

      case "checkbox":
        return (
          <div className="flex flex-wrap gap-4">
            {(field.options || []).map((option, index) => {
              const opt = normalizeOption(option);
              const current = Array.isArray(value) ? value : [];

              return (
                <label
                  key={index}
                  className="flex cursor-pointer items-center gap-2 text-sm text-gray-700"
                >
                  <input
                    type="checkbox"
                    value={opt.value}
                    checked={current.includes(opt.value)}
                    disabled={field.disabled}
                    onChange={(e) =>
                      handleChange(
                        field,
                        e.target.checked
                          ? [...current, opt.value]
                          : current.filter((item) => item !== opt.value)
                      )
                    }
                    className="h-4 w-4 accent-blue-600"
                  />
                  {opt.label}
                </label>
              );
            })}
          </div>
        );

      case "color":
        return (
          <div className="flex items-center gap-3">
            <input
              {...sharedProps}
              type="color"
              className="h-11 w-16 cursor-pointer rounded-xl border border-gray-200 p-1"
            />
            <span className="font-mono text-sm text-gray-500">
              {value}
            </span>
          </div>
        );

      case "password": {
        const visible = !!visiblePasswords[field._id];

        return (
          <div className="relative">
            <input
              {...sharedProps}
              type={visible ? "text" : "password"}
              placeholder="Leave blank to keep existing value"
              autoComplete="new-password"
              minLength={field.minLength}
              maxLength={field.maxLength}
              className={`${baseClass} pr-12`}
            />

            <button
              type="button"
              onClick={() =>
                setVisiblePasswords((prev) => ({
                  ...prev,
                  [field._id]: !prev[field._id],
                }))
              }
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
            >
              {visible ? <FiEye size={17} /> : <FiEyeOff size={17} />}
            </button>
          </div>
        );
      }

      case "date":
      case "time":
      case "datetime":
      case "month":
      case "week":
        return (
          <input
            {...sharedProps}
            type={NATIVE_INPUT_TYPE[field.type]}
            min={field.min}
            max={field.max}
            className={baseClass}
          />
        );

      case "number":
        return (
          <input
            {...sharedProps}
            type="number"
            inputMode="decimal"
            placeholder={placeholder}
            min={field.min}
            max={field.max}
            step={field.step ?? "any"}
            className={baseClass}
          />
        );

      case "phone":
        return (
          <input
            {...sharedProps}
            type="tel"
            placeholder={placeholder}
            className={baseClass}
          />
        );

      default:
        return (
          <input
            {...sharedProps}
            type={NATIVE_INPUT_TYPE[field.type] || "text"}
            placeholder={placeholder}
            minLength={field.minLength}
            maxLength={field.maxLength}
            className={baseClass}
          />
        );
    }
  };

  // Loading
  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <FiLoader className="animate-spin text-3xl text-blue-600" />
          <p className="text-sm text-gray-500">Loading lead details...</p>
        </div>
      </div>
    );
  }

  // Error
  if (!lead) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-4">
        <FiAlertCircle className="mb-3 text-4xl text-red-500" />

        <h2 className="text-xl font-bold text-gray-800">
          Unable to load lead
        </h2>

        <p className="mt-2 text-center text-sm text-gray-500">
          {errors.submit || "Lead not found or you don't have permission."}
        </p>

        <button
          onClick={fetchData}
          className="mt-5 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white"
        >
          Try Again
        </button>
      </div>
    );
  }

  const statusOptions = ["new", "contacted", "interested", "converted", "lost"];

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-7 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">

  
{subUser?.permissions?.includes("FollowUp") && <FollowUp   leadId={id} />}


        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">

          <div>
            <button
              onClick={() => router.back()}
              className="mb-4 flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-blue-600"
            >
              <FiArrowLeft />
              Back to Leads
            </button>

            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                <FiEdit size={20} />
              </div>

              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Edit Lead
                </h1>

                <p className="text-sm text-gray-500">
                  Update lead information and follow-up details.
                </p>
              </div>
            </div>
          </div>

          <span className={`rounded-full border px-4 py-2 text-xs font-bold capitalize ${getStatusStyle(status)}`}>
            {status}
          </span>
        </div>

        {/* Lead summary */}
        <div className="mb-6 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">

            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                <FiUser size={22} />
              </div>

              <div>
                <h2 className="font-bold text-gray-900">
                  {Object.values(lead.fields || {})[0] || "Unnamed Lead"}
                </h2>

                <p className="text-xs text-gray-400">
                  ID: {lead._id}
                </p>
              </div>
            </div>

            <div className="text-sm text-gray-500">
              Created: {formatDate(lead.createdAt)}
            </div>
          </div>
        </div>

         
        <form onSubmit={handleSubmit} noValidate className="space-y-6">

          {/* Dynamic Fields */}
          <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

            <div className="border-b border-gray-100 bg-gray-50/70 px-6 py-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="font-bold text-gray-900">
                    Lead Information
                  </h2>

                  <p className="mt-1 text-xs text-gray-500">
                    Edit the dynamic lead fields below.
                  </p>
                </div>

                <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-600">
                  {inputFields.length} Fields
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-x-6 gap-y-6 p-5 sm:grid-cols-2 sm:p-7">

              {allFields.map((field) => {

                if (isLayout(field)) {
                  return (
                    <div key={field._id} className="sm:col-span-2">
                      {renderLayoutField(field)}
                    </div>
                  );
                }

                const isGroup =
                  field.type === "radio" || field.type === "checkbox";

                const LabelTag = isGroup ? "span" : "label";

                const fullWidth =
                  field.type === "textarea" ||
                  field.type === "checkbox" ||
                  field.type === "radio";

                return (
                  <div
                    key={field._id}
                    className={`min-w-0 ${fullWidth ? "sm:col-span-2" : ""}`}
                  >
                    <LabelTag
                      id={`${field._id}-label`}
                      {...(!isGroup ? { htmlFor: field._id } : {})}
                      className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700"
                    >
                      <span className="text-gray-400">
                        {getFieldIcon(field.type)}
                      </span>

                      {field.label}

                      {field.required && (
                        <span className="text-red-500">*</span>
                      )}

                      {field.unique && (
                        <span className="rounded-md bg-purple-50 px-2 py-0.5 text-[10px] font-semibold text-purple-600">
                          UNIQUE
                        </span>
                      )}

                      {field.disabled && (
                        <FiLock className="ml-auto text-gray-400" />
                      )}
                    </LabelTag>

                    {renderField(field)}

                    {errors[field._id] && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-red-500">
                        <FiAlertCircle />
                        {errors[field._id]}
                      </p>
                    )}
                  </div>
                );
              })}

            </div>
          </div>

          {/* Status & Followup */}
          <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

            <div className="border-b border-gray-100 bg-gray-50/70 px-6 py-5">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
                  <FiActivity size={18} />
                </div>

                <div>
                  <h2 className="font-bold text-gray-900">
                    Lead Status & Follow-up
                  </h2>

                  <p className="mt-1 text-xs text-gray-500">
                    Manage lead progress and schedule follow-ups.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 p-5 sm:grid-cols-2 sm:p-7">

              {/* Status */}
              <div className="sm:col-span-2">
                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700">
                  <FiActivity className="text-gray-400" />
                  Lead Status
                </label>

                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
                >
                  {status &&
                    !statusOptions.includes(status) && (
                      <option value={status}>{status}</option>
                    )}

                  {statusOptions.map((item) => (
                    <option key={item} value={item}>
                      {item.charAt(0).toUpperCase() + item.slice(1)}
                    </option>
                  ))}
                </select>

                <p className="mt-1.5 text-xs text-gray-400">
                  Current status: {status}
                </p>
              </div>

           

            </div>
          </div>

          {/* Created By */}
          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                <FiUserCheck size={18} />
              </div>

              <div>
                <p className="text-xs text-gray-400">
                  Created By
                </p>

                <p className="text-sm font-semibold text-gray-800">
                  {lead.createby?.name || "Unknown"}
                </p>

                <p className="text-xs capitalize text-gray-400">
                  {lead.createbyModel || lead.role}
                </p>
              </div>
            </div>
          </div>

          {/* Messages */}
          {success && (
            <div className="flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
              <FiCheckCircle size={19} />
              Lead updated successfully!
            </div>
          )}

          {errors.submit && (
            <div className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
              <FiAlertCircle size={19} />
              {errors.submit}
            </div>
          )}

          {/* Footer Buttons */}
          <div className="flex flex-col-reverse justify-end gap-3 border-t border-gray-200 pt-5 sm:flex-row">

            <button
              type="button"
              onClick={resetForm}
              disabled={submitting}
              className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-100 disabled:opacity-50"
            >
              <FiRefreshCw />
              Reset Changes
            </button>

            <button
              type="button"
              onClick={() => router.back()}
              disabled={submitting}
              className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-100"
            >
              <FiX />
              Cancel
            </button>

            <button
              type="submit"
              disabled={submitting}
              className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <FiLoader className="animate-spin" />
                  Updating...
                </>
              ) : (
                <>
                  <FiSend />
                  Update Lead
                </>
              )}
            </button>

          </div>

        </form>
      </div>
    </div>
  );
};

export default Page;
