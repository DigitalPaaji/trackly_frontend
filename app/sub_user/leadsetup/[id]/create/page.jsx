
"use client";

import { base_url } from "@/components/utils";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";

import {
  FiArrowLeft,
  FiUser,
  FiPlus,
  FiSave,
  FiLoader,
  FiType,
  FiMail,
  FiPhone,
  FiCalendar,
  FiHash,
  FiChevronDown,
  FiCheck,
  FiFileText,
  FiClock,
  FiLink,
  FiLock,
  FiRefreshCw,
} from "react-icons/fi";

import {
  MdOutlineMessage,
  MdViewWeek,
  MdUpdate,
} from "react-icons/md";

import {
  BsCalendar2MonthFill,
} from "react-icons/bs";

import {
  IoIosColorPalette,
} from "react-icons/io";

import {
  RxDividerHorizontal,
} from "react-icons/rx";
import { useParams } from "next/navigation";

const FIELD_TYPES = [
  { type: "text", label: "Text", icon: FiType },
  { type: "paragraph", label: "Paragraph", icon: FiFileText },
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
  { type: "radio", label: "Multiple Choice", icon: FiCheck },
  { type: "checkbox", label: "Checkboxes", icon: FiCheck },
  { type: "color", label: "Color", icon: IoIosColorPalette },
  { type: "password", label: "Password", icon: FiLock },
  { type: "url", label: "Website URL", icon: FiLink },
  { type: "divider", label: "Divider", icon: RxDividerHorizontal },
];

const Page = () => {
    const {id} =useParams()
  const [fields, setFields] = useState([]);
  const [pageTitle, setPageTitle] = useState("");
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // Fetch dynamic lead fields
  const fetchMyLeads = async () => {
    try {
      setLoading(true);

      const { data } = await axios.get(
        `${base_url}/sub_user/leadsetup/get/${id}`,
        {
          withCredentials: true,
        }
      );

      if (data?.success) {
        const setupFields = data.leadSetup.fields || [];

        setFields(setupFields);
        setPageTitle(data.leadSetup.title || "Create New Lead");

        // Initialize dynamic fields
        const initialData = {};

        setupFields.forEach((field) => {
          if (field.type === "checkbox") {
            initialData[field.label] = [];
          } else {
            initialData[field.label] = "";
          }
        });

        setFormData(initialData);
      } else {
        toast.error(data?.message || "Unable to load fields");
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Unable to load fields"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyLeads();
  }, []);

  // Handle input changes
  const handleChange = (label, value) => {
    setFormData((prev) => ({
      ...prev,
      [label]: value,
    }));
  };

  // Checkbox handler
  const handleCheckbox = (label, option, checked) => {
    setFormData((prev) => {
      const current = prev[label] || [];

      return {
        ...prev,
        [label]: checked
          ? [...current, option]
          : current.filter((item) => item !== option),
      };
    });
  };

  // Validate form
  const validateForm = () => {
    for (const field of fields) {
      if (field.type === "divider") continue;

      const value = formData[field.label];

      if (field.required) {
        if (
          value === undefined ||
          value === null ||
          value === "" ||
          (Array.isArray(value) && value.length === 0)
        ) {
          toast.error(`${field.label} is required`);
          return false;
        }
      }

      if (value && field.type === "email") {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(value)) {
          toast.error(`Enter a valid ${field.label}`);
          return false;
        }
      }

      if (value && field.type === "url") {
        try {
          const url = new URL(value);

          if (!["http:", "https:"].includes(url.protocol)) {
            throw new Error("Invalid protocol");
          }
        } catch {
          toast.error(`Enter a valid ${field.label}`);
          return false;
        }
      }

      if (value && field.type === "phone") {
        if (!/^\+?[0-9\s()-]{7,15}$/.test(value)) {
          toast.error(`Enter a valid ${field.label}`);
          return false;
        }
      }
    }

    return true;
  };

  // Submit lead
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      setSubmitting(true);
const uniqueFields = fields
        .filter((field) => field.unique === true)
        .map((field) => field.label);
      const { data } = await axios.post(
        `${base_url}/sub_user/leads/create`,
        {
          fields: formData,
          leadSetupId:id,
          uniqueFields
        },
        {
          withCredentials: true,
        }
      );

      if (data?.success) {
        toast.success(data.message || "Lead created successfully");

        const initialData = {};

        // fields.forEach((field) => {
        //   initialData[field.label] =
        //     field.type === "checkbox" ? [] : "";
        // });

        setFormData(initialData);
      } else {
        toast.error(data?.message || "Unable to create lead");
      }
    } catch (error) {
      console.log(error)
      toast.error(
        error?.response?.data?.message || "Unable to create lead"
      );
    } finally {
      setSubmitting(false);
    }
  };

  // Get input type
  const getInputType = (type) => {
    const types = {
      text: "text",
      email: "email",
      number: "number",
      phone: "tel",
      date: "date",
      time: "time",
      datetime: "datetime-local",
      month: "month",
      week: "week",
      color: "color",
      password: "password",
      url: "url",
    };

    return types[type] || "text";
  };

  // Render dynamic input
  const renderField = (field, index) => {
    const {
      label,
      type,
      placeholder,
      required,
      disabled,
      options = [],
    } = field;

    const value = formData[label] ?? "";
    const inputClass =
      "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400";

    // Divider
    if (type === "divider") {
      return (
        <div key={field._id || index} className="col-span-full py-2">
          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-slate-200" />
            <RxDividerHorizontal className="text-slate-400" />
            <div className="h-px flex-1 bg-slate-200" />
          </div>
        </div>
      );
    }

    return (
      <div
        key={field._id || index}
        className="min-w-0"
      >
        <label className="mb-2 block text-sm font-semibold text-slate-700">
          {label}
          {required && (
            <span className="ml-1 text-red-500">*</span>
          )}
        </label>

        {/* Dropdown */}
        {type === "select" && (
          <select
            value={value}
            disabled={disabled}
            required={required}
            onChange={(e) =>
              handleChange(label, e.target.value)
            }
            className={inputClass}
          >
            <option value="">
              {placeholder || `Select ${label}`}
            </option>

            {options.map((option, i) => (
              <option key={i} value={option}>
                {option}
              </option>
            ))}
          </select>
        )}

        {/* Radio */}
        {type === "radio" && (
          <div className="flex flex-wrap gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
            {options.map((option, i) => (
              <label
                key={i}
                className="flex cursor-pointer items-center gap-2 text-sm text-slate-700"
              >
                <input
                  type="radio"
                  name={field._id || label}
                  value={option}
                  checked={value === option}
                  disabled={disabled}
                  required={required && i === 0 && !value}
                  onChange={() =>
                    handleChange(label, option)
                  }
                  className="h-4 w-4 accent-indigo-600"
                />
                {option}
              </label>
            ))}
          </div>
        )}

        {/* Checkbox */}
        {type === "checkbox" && (
          <div className="grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-2">
            {options.map((option, i) => (
              <label
                key={i}
                className="flex cursor-pointer items-center gap-2 text-sm text-slate-700"
              >
                <input
                  type="checkbox"
                  checked={Array.isArray(value) && value.includes(option)}
                  disabled={disabled}
                  onChange={(e) =>
                    handleCheckbox(label, option, e.target.checked)
                  }
                  className="h-4 w-4 rounded accent-indigo-600"
                />
                {option}
              </label>
            ))}
          </div>
        )}

        {/* Textarea */}
        {(type === "textarea" || type === "paragraph") && (
          <textarea
            rows={type === "paragraph" ? 3 : 5}
            value={value}
            disabled={disabled}
            required={required}
            placeholder={placeholder || `Enter ${label}`}
            onChange={(e) =>
              handleChange(label, e.target.value)
            }
            className={`${inputClass} resize-y`}
          />
        )}

        {/* Standard Inputs */}
        {![
          "select",
          "radio",
          "checkbox",
          "textarea",
          "paragraph",
        ].includes(type) && (
          <input
            type={getInputType(type)}
            value={value}
            disabled={disabled}
            required={required}
            placeholder={placeholder || `Enter ${label}`}
            onChange={(e) =>
              handleChange(label, e.target.value)
            }
            min={type === "number" ? 0 : undefined}
            className={`${inputClass} ${
              type === "color" ? "h-12 cursor-pointer p-1" : ""
            }`}
          />
        )}
      </div>
    );
  };

  const fieldCount = fields.filter(
    (field) => field.type !== "divider"
  ).length;

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-6 md:px-8">

      {/* Header */}
      <div className="mx-auto max-w-5xl">

        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">

          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 text-xl text-white shadow-lg shadow-indigo-200">
              <FiUser />
            </div>

            <div>
              <h1 className="text-2xl font-extrabold text-slate-800">
                {pageTitle || "Create New Lead"}
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Add new lead information using the form below.
              </p>
            </div>
          </div>

          <button
            onClick={fetchMyLeads}
            type="button"
            disabled={loading}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 shadow-sm hover:bg-slate-100 disabled:opacity-50"
          >
            <FiRefreshCw className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

        {/* Form */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          {/* Form Header */}
          <div className="border-b border-slate-100 bg-gradient-to-r from-indigo-50 to-white px-6 py-5 md:px-8">

            <div className="flex flex-wrap items-center justify-between gap-3">

              <div>
                <h2 className="text-lg font-bold text-slate-800">
                  Lead Information
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Fill in the required information.
                </p>
              </div>

              <span className="rounded-full bg-indigo-100 px-3 py-1.5 text-xs font-bold text-indigo-700">
                {fieldCount} Fields
              </span>
            </div>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-24">
              <FiLoader className="animate-spin text-3xl text-indigo-600" />
              <p className="mt-3 text-sm text-slate-500">
                Loading form fields...
              </p>
            </div>
          ) : fields.length === 0 ? (
            <div className="px-5 py-20 text-center">
              <FiFileText className="mx-auto text-4xl text-slate-300" />
              <h3 className="mt-4 font-bold text-slate-700">
                No Fields Found
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Please configure your lead setup first.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>

              <div className="grid grid-cols-1 gap-6 px-6 py-7 md:grid-cols-2 md:px-8">

                {fields.map((field, index) =>
                  renderField(field, index)
                )}

              </div>

              {/* Footer */}
              <div className="flex flex-col-reverse justify-between gap-3 border-t border-slate-100 bg-slate-50 px-6 py-5 sm:flex-row sm:items-center md:px-8">

                <p className="text-xs text-slate-400">
                  * Required fields must be completed.
                </p>

                <div className="flex flex-wrap gap-3">

                  <button
                    type="button"
                    onClick={() => {
                      const initialData = {};
                      fields.forEach((field) => {
                        initialData[field.label] =
                          field.type === "checkbox" ? [] : "";
                      });
                      setFormData(initialData);
                    }}
                    disabled={submitting}
                    className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
                  >
                    Reset Form
                  </button>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-7 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-100 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting ? (
                      <FiLoader className="animate-spin" />
                    ) : (
                      <FiPlus />
                    )}

                    {submitting ? "Creating Lead..." : "Create Lead"}
                  </button>

                </div>
              </div>

            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Page;
