"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { base_url } from "../utils";
import NotFound from "../NotFound";

import {
  FiUser,
  FiMail,
  FiPhone,
  FiMessageSquare,
  FiPlus,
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
} from "react-icons/fi";

const ALLOWED_TYPES = [
  "text",
  "textarea",
  "email",
  "number",
  "phone",
  "password",
  "url",
  "date",
  "time",
  "datetime",
  "month",
  "week",
  "color",
  "select",
  "radio",
  "checkbox",
  "paragraph",
  "divider",
];

// Types that only display content and never hold a value
const LAYOUT_TYPES = ["paragraph", "divider"];
const isLayout = (field) => LAYOUT_TYPES.includes(field.type);

// Types rendered as a single native <input type="...">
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

const DEFAULT_COLOR = "#000000";

const getInitialValue = (field) => {
  if (isLayout(field)) return undefined;
  if (field.type === "checkbox") return [];
  if (field.type === "color") return DEFAULT_COLOR;
  return "";
};

const buildInitialData = (fields) => {
  const initial = {};
  fields.forEach((field) => {
    if (!isLayout(field)) initial[field._id] = getInitialValue(field);
  });
  return initial;
};

const normalizeOption = (option) =>
  typeof option === "string"
    ? { value: option, label: option }
    : { value: option.value, label: option.label ?? option.value };

const isEmptyValue = (field, value) =>
  value === undefined ||
  value === null ||
  value === "" ||
  (Array.isArray(value) && value.length === 0);

const CreateLeadpaga = ({id}) => {
  const [allFelds, setallFelds] = useState([]);
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [visiblePasswords, setVisiblePasswords] = useState({});

  // Only fields that hold data
  const inputFields = allFelds.filter((field) => !isLayout(field));
            



  const fetchLeadSetup = async () => {
    try {
      setLoading(true);

      const response = await axios.get(`${base_url}/admin/leadsetup/fields/get/${id}`);
      const data = response.data;

      if (data.success) {
        // Drop any field whose type is not supported
        const fields = (data.leadSetup?.fields || []).filter((field) =>
          ALLOWED_TYPES.includes(field.type)
        );

        setallFelds(fields);
        setFormData(buildInitialData(fields));
        setErrors({});
        setError(false);
      } else {
        setError(true);
      }
    } catch (err) {
      console.error("Lead setup error:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeadSetup();
  }, []);

  // Handle Input Change
  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field._id]: value }));
    setErrors((prev) => ({ ...prev, [field._id]: "", submit: "" }));
    setSuccess(false);
  };

  // Validate Form
  const validateForm = () => {
    const newErrors = {};

    inputFields.forEach((field) => {
      const value = formData[field._id];

      if (field.required && isEmptyValue(field, value)) {
        newErrors[field._id] = `${field.label} is required`;
        return;
      }

      if (isEmptyValue(field, value)) return;

      switch (field.type) {
        case "email":
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            newErrors[field._id] = "Please enter a valid email address";
          }
          break;

        case "phone":
          if (!/^[0-9+\-\s()]{7,20}$/.test(value)) {
            newErrors[field._id] = "Please enter a valid phone number";
          }
          break;

        case "url":
          try {
            const parsed = new URL(value);
            if (!["http:", "https:"].includes(parsed.protocol)) {
              throw new Error("bad protocol");
            }
          } catch {
            newErrors[field._id] =
              "Please enter a valid URL (e.g. https://example.com)";
          }
          break;

        case "number": {
          const num = Number(value);
          if (Number.isNaN(num)) {
            newErrors[field._id] = "Please enter a valid number";
          } else if (field.min !== undefined && num < Number(field.min)) {
            newErrors[field._id] = `Value must be at least ${field.min}`;
          } else if (field.max !== undefined && num > Number(field.max)) {
            newErrors[field._id] = `Value must be at most ${field.max}`;
          }
          break;
        }

        case "text":
        case "textarea":
        case "password":
          if (
            field.minLength !== undefined &&
            String(value).length < Number(field.minLength)
          ) {
            newErrors[
              field._id
            ] = `Must be at least ${field.minLength} characters`;
          }
          break;

        case "select":
        case "radio": {
          const allowed = (field.options || []).map(
            (o) => normalizeOption(o).value
          );
          if (allowed.length && !allowed.includes(value)) {
            newErrors[field._id] = "Please choose a valid option";
          }
          break;
        }

        default:
          break;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const resetForm = () => {
    setFormData(buildInitialData(allFelds));
    setErrors({});
    setVisiblePasswords({});
  };

  // Submit Lead
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess(false);

    if (!validateForm()) return;

    try {
      setSubmitting(true);

      // paragraph / divider are display-only, so they are never submitted
      const fields = Object.fromEntries(
        inputFields.map((field) => {
          const value = formData[field._id];
          return [
            field.label,
            Array.isArray(value) ? value.join(", ") : value ?? "",
          ];
        })
      );

      const uniqueFields = inputFields
        .filter((item) => item.unique === true)
        .map((item) => item.label);

      const response = await axios.post(`${base_url}/admin/leads/create/${id}`, {
        fields,
        uniqueFields,
      });

      if (response.data.success) {
        setSuccess(true);
        resetForm();
      }
    } catch (err) {
      console.error("Create lead error:", err);
      const message = err.response?.data?.message || "Unable to create lead";
      setErrors({ submit: message });
    } finally {
      setSubmitting(false);
    }
  };

  // Field Icon
  const getFieldIcon = (type) => {
    switch (type) {
      case "email":
        return <FiMail />;
      case "phone":
        return <FiPhone />;
      case "textarea":
        return <FiMessageSquare />;
      case "number":
        return <FiHash />;
      case "password":
        return <FiKey />;
      case "url":
        return <FiLink />;
      case "date":
      case "month":
      case "week":
      case "datetime":
        return <FiCalendar />;
      case "time":
        return <FiClock />;
      case "color":
        return <FiDroplet />;
      case "select":
      case "radio":
      case "checkbox":
        return <FiList />;
      default:
        return <FiUser />;
    }
  };

  // Render a display-only field (paragraph / divider)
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

    // paragraph
    const text = field.content || field.placeholder || "";
    return (
      <div className="rounded-xl bg-gray-50 px-4 py-3">
        {field.label && (
          <p className="mb-1 text-sm font-semibold text-gray-700">
            {field.label}
          </p>
        )}
        {text && (
          <p className="whitespace-pre-line text-sm leading-relaxed text-gray-500">
            {text}
          </p>
        )}
      </div>
    );
  };

  // Render Dynamic Input
  const renderField = (field) => {
    const value = formData[field._id] ?? "";
    const hasError = errors[field._id];

    const baseClass = `w-full rounded-xl border bg-white px-4 py-3 text-sm text-gray-800 outline-none transition-all placeholder:text-gray-400
      ${
        hasError
          ? "border-red-400 focus:ring-4 focus:ring-red-50"
          : "border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
      }
      ${field.disabled ? "cursor-not-allowed bg-gray-100 text-gray-400" : ""}`;

    const sharedProps = {
      id: field._id,
      name: field._id,
      disabled: field.disabled,
      "aria-invalid": hasError ? true : undefined,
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
              const { value: optValue, label } = normalizeOption(option);
              return (
                <option key={index} value={optValue}>
                  {label}
                </option>
              );
            })}
          </select>
        );

      case "radio":
        return (
          <div
            className="flex flex-wrap gap-4"
            role="radiogroup"
            aria-labelledby={`${field._id}-label`}
          >
            {(field.options || []).map((option, index) => {
              const { value: optValue, label } = normalizeOption(option);
              return (
                <label
                  key={index}
                  className="flex cursor-pointer items-center gap-2 text-sm text-gray-700"
                >
                  <input
                    type="radio"
                    name={field._id}
                    value={optValue}
                    checked={value === optValue}
                    disabled={field.disabled}
                    onChange={(e) => handleChange(field, e.target.value)}
                    className="h-4 w-4 accent-blue-600"
                  />
                  {label}
                </label>
              );
            })}
          </div>
        );

      case "checkbox":
        return (
          <div
            className="flex flex-wrap gap-4"
            role="group"
            aria-labelledby={`${field._id}-label`}
          >
            {(field.options || []).map((option, index) => {
              const { value: optValue, label } = normalizeOption(option);
              const current = Array.isArray(value) ? value : [];

              return (
                <label
                  key={index}
                  className="flex cursor-pointer items-center gap-2 text-sm text-gray-700"
                >
                  <input
                    type="checkbox"
                    value={optValue}
                    checked={current.includes(optValue)}
                    disabled={field.disabled}
                    onChange={(e) =>
                      handleChange(
                        field,
                        e.target.checked
                          ? [...current, optValue]
                          : current.filter((item) => item !== optValue)
                      )
                    }
                    className="h-4 w-4 rounded accent-blue-600"
                  />
                  {label}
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
              className={`h-11 w-16 cursor-pointer rounded-xl border bg-white p-1 ${
                hasError ? "border-red-400" : "border-gray-200"
              } ${field.disabled ? "cursor-not-allowed opacity-60" : ""}`}
            />
            <span className="font-mono text-sm uppercase text-gray-500">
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
              placeholder={placeholder}
              autoComplete="new-password"
              minLength={field.minLength}
              maxLength={field.maxLength}
              className={`${baseClass} pr-11`}
            />
            <button
              type="button"
              tabIndex={-1}
              onClick={() =>
                setVisiblePasswords((prev) => ({
                  ...prev,
                  [field._id]: !prev[field._id],
                }))
              }
              aria-label={visible ? "Hide password" : "Show password"}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {visible ? <FiEyeOff size={16} /> : <FiEye size={16} />}
            </button>
          </div>
        );
      }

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
            inputMode="tel"
            placeholder={placeholder}
            className={baseClass}
          />
        );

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

      case "email":
      case "url":
      case "text":
      default:
        return (
          <input
            {...sharedProps}
            type={NATIVE_INPUT_TYPE[field.type] || "text"}
            placeholder={
              field.placeholder ||
              (field.type === "url" ? "https://" : placeholder)
            }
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
          <p className="text-sm text-gray-500">Loading lead form...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return <NotFound />;
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        {/* Header */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                <FiUser size={18} />
              </span>

              <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                Lead Management
              </span>
            </div>

            <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              Create New Lead
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Fill in the details below to add a new lead.
            </p>
          </div>

          <button
            type="button"
            onClick={fetchLeadSetup}
            className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-100"
          >
            <FiRefreshCw size={15} />
            Refresh
          </button>
        </div>

        {/* Form Card */}
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          {/* Form Header */}
          <div className="border-b border-gray-100 bg-gray-50/70 px-5 py-5 sm:px-7">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="font-semibold text-gray-800">
                  Lead Information
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  Complete all required fields marked with *
                </p>
              </div>

              <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-600">
                {inputFields.length} Fields
              </span>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="p-5 sm:p-7">
            {/* Success Message */}
            {success && (
              <div className="mb-6 flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
                <FiCheckCircle size={20} />
                Lead created successfully!
              </div>
            )}

            {/* Submit Error */}
            {errors.submit && (
              <div className="mb-6 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
                <FiAlertCircle size={20} />
                {errors.submit}
              </div>
            )}

            {/* Dynamic Fields */}
            <div className="grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2">
              {allFelds.map((field) => {
                // Display-only fields
                if (isLayout(field)) {
                  return (
                    <div key={field._id} className="min-w-0 sm:col-span-2">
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
                    {/* Label */}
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
                        <FiLock className="ml-auto text-gray-400" size={13} />
                      )}
                    </LabelTag>

                    {/* Input */}
                    {renderField(field)}

                    {/* Error */}
                    {errors[field._id] && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-red-500">
                        <FiAlertCircle size={13} />
                        {errors[field._id]}
                      </p>
                    )}

                    {/* Unique Info */}
                    {field.unique && (
                      <p className="mt-1.5 text-[11px] text-gray-400">
                        This field must contain a unique value.
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Footer */}
            <div className="mt-8 flex flex-col-reverse justify-end gap-3 border-t border-gray-100 pt-6 sm:flex-row">
              <button
                type="button"
                onClick={() => {
                  resetForm();
                  setSuccess(false);
                }}
                className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
              >
                <FiX size={16} />
                Clear Form
              </button>

              <button
                type="submit"
                disabled={submitting || inputFields.length === 0}
                className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <FiLoader className="animate-spin" size={17} />
                    Creating...
                  </>
                ) : (
                  <>
                    <FiPlus size={17} />
                    Create Lead
                    <FiSend size={14} />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        <p className="mt-4 text-center text-xs text-gray-400">
          All information will be saved securely in your lead management system.
        </p>
      </div>
    </div>
  );
};

export default CreateLeadpaga;