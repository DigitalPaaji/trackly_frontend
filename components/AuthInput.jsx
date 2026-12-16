"use client";

import React, { useState } from "react";
import { FiChevronDown, FiEye, FiEyeOff } from "react-icons/fi";

// Defined outside any page component, so inputs keep focus while typing.
export default function AuthInput({
  label,
  id,
  icon: Icon,
  prefix,
  type = "text",
  options,
  hint,
  className = "",
  ...props
}) {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";

  const control = `peer h-12 w-full rounded-xl border border-slate-200 bg-white text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 hover:border-violet-300 focus:border-violet-600 focus:ring-4 focus:ring-violet-600/10 ${
    prefix ? "pl-[4.75rem]" : "pl-11"
  } ${isPassword || options ? "pr-12" : "pr-4"}`;

  return (
    <div className={`min-w-0 ${className}`}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-slate-700">
        {label}
      </label>

      <div className="relative">
        {options ? (
          <select id={id} name={id} required className={`${control} appearance-none`} {...props}>
            <option value="">Select category</option>
            {options.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
        ) : (
          <input
            id={id}
            name={id}
            required
            type={isPassword && show ? "text" : type}
            className={control}
            {...props}
          />
        )}

        {Icon && (
          <Icon
            size={17}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 peer-focus:text-violet-600"
          />
        )}

        {prefix && (
          <span className="pointer-events-none absolute left-11 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-600">
            {prefix}
          </span>
        )}

        {options && (
          <FiChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" />
        )}

        {isPassword && (
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            aria-label={show ? "Hide password" : "Show password"}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-2 text-slate-500 hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-violet-600"
          >
            {show ? <FiEyeOff size={17} /> : <FiEye size={17} />}
          </button>
        )}
      </div>

      {hint && <p className="mt-1.5 text-xs text-slate-500">{hint}</p>}
    </div>
  );
}