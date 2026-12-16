"use client";

import { base_url } from "@/components/utils";
import axios from "axios";
import { useRouter, useSearchParams } from "next/navigation";
import React, { Suspense, useEffect, useRef, useState } from "react";
import {
  FiArrowLeft,
  FiArrowRight,
  FiCheck,
  FiCheckCircle,
  FiClock,
  FiEye,
  FiEyeOff,
  FiFileText,
  FiLock,
  FiMail,
  FiPhone,
  FiRefreshCw,
  FiShield,
  FiUser,
  FiAlertCircle,
  FiLoader,
  FiBriefcase,
  FiZap,
} from "react-icons/fi";
import { toast } from "react-toastify";

const OTP_LENGTH = 6;
const createEmptyOtp = () => Array(OTP_LENGTH).fill("");
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const BUSINESS_CATEGORIES = [
  "Retail & Shopping",
  "Restaurant & Food",
  "Healthcare & Medical",
  "Education & Training",
  "Real Estate",
  "Travel & Tourism",
  "Beauty & Wellness",
  "Professional Services",
  "Automobile & Automotive",
  "Manufacturing & Industry",
  "IT & Software",
  "Other",
];

const inputClass =
  "h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-500/10";

const Field = ({ label, htmlFor, icon: Icon, children }) => (
  <div className="min-w-0">
    <label
      htmlFor={htmlFor}
      className="mb-1.5 block text-xs font-bold text-slate-700"
    >
      {label}
      <span className="ml-1 text-rose-500">*</span>
    </label>

    <div className="relative">
      {Icon && (
        <Icon
          size={16}
          className="pointer-events-none absolute left-3.5 top-1/2 z-10 -translate-y-1/2 text-slate-400"
        />
      )}
      {children}
    </div>
  </div>
);

const Page = () => (
  <Suspense
    fallback={
      <div className="flex h-screen items-center justify-center bg-slate-50">
        <FiLoader className="animate-spin text-violet-600" size={28} />
      </div>
    }
  >
    <RegisterPage />
  </Suspense>
);

const RegisterPage = () => {
  const router = useRouter();
  const queries = useSearchParams();
  const adminId = queries.get("sid") || null;

  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    businessCategory: "",
  });

  const [otp, setOtp] = useState(createEmptyOtp);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const otpRefs = useRef([]);
  const otpValue = otp.join("");

  useEffect(() => {
    if (countdown <= 0) return;

    const timer = setTimeout(() => setCountdown((prev) => prev - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown]);

  useEffect(() => {
    if (step === 2) {
      otpRefs.current[0]?.focus();
    }
  }, [step]);

  useEffect(() => {
    if (!showSuccessModal) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previous;
    };
  }, [showSuccessModal]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === "phone" ? value.replace(/\D/g, "").slice(0, 10) : value,
    }));

    if (error) setError("");
  };

  const sendOtp = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const name = formData.name.trim().toLowerCase();
    const email = formData.email.trim().toLowerCase();
    const phone = formData.phone.trim();
    const password = formData.password;
    const businessCategory = formData.businessCategory;

    if (!name || !email || !phone || !password || !businessCategory) {
      toast.warn("Please complete all required fields.");
      return;
    }

    if (!EMAIL_REGEX.test(email)) {
      toast.warn("Please enter a valid email address.");
      return;
    }

    if (phone.length !== 10) {
      toast.warn("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (password.length < 8) {
      toast.warn("Password must contain at least 8 characters.");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(
        `${base_url}/user/auth/account-requests`,
        { name, phone, password, email }
      );

      setFormData((prev) => ({
        ...prev,
        name,
        email,
        phone,
      }));

      setOtp(createEmptyOtp());
      setStep(2);
      setCountdown(60);

      setSuccess(
        response.data?.message || "Verification code sent successfully."
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to send verification code. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleOtpChange = (index, e) => {
    const digits = e.target.value.replace(/\D/g, "");

    if (!digits) {
      setOtp((prev) => {
        const next = [...prev];
        next[index] = "";
        return next;
      });
      return;
    }

    // Handle SMS autofill or multi-digit input
    if (digits.length > 1) {
      const next = [...otp];
      digits
        .slice(0, OTP_LENGTH - index)
        .split("")
        .forEach((digit, offset) => {
          next[index + offset] = digit;
        });

      setOtp(next);
      setError("");

      const nextFocus = Math.min(index + digits.length, OTP_LENGTH - 1);
      otpRefs.current[nextFocus]?.focus();
      return;
    }

    setOtp((prev) => {
      const next = [...prev];
      next[index] = digits;
      return next;
    });

    setError("");

    if (index < OTP_LENGTH - 1) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === "Backspace") {
      if (otp[index]) {
        setOtp((prev) => {
          const next = [...prev];
          next[index] = "";
          return next;
        });
      } else if (index > 0) {
        setOtp((prev) => {
          const next = [...prev];
          next[index - 1] = "";
          return next;
        });

        otpRefs.current[index - 1]?.focus();
      }
    }

    if (e.key === "ArrowLeft" && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }

    if (e.key === "ArrowRight" && index < OTP_LENGTH - 1) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpPaste = (e) => {
    e.preventDefault();

    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, OTP_LENGTH);

    if (!pasted) return;

    const next = createEmptyOtp();
    pasted.split("").forEach((digit, i) => {
      next[i] = digit;
    });

    setOtp(next);
    setError("");

    otpRefs.current[Math.min(pasted.length, OTP_LENGTH - 1)]?.focus();
  };

  const verifyOtp = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!/^\d{6}$/.test(otpValue)) {
      setError("Please enter the complete 6-digit verification code.");
      return;
    }

    setLoading(true);

    try {
      await axios.post(`${base_url}/user/auth/verify-otp`, {
        name: formData.name.trim().toLowerCase(),
        phone: formData.phone.trim(),
        password: formData.password,
        email: formData.email.trim().toLowerCase(),
        bizcategory: formData.businessCategory.trim(),
        otp: otpValue,
        adminId,
      });

      setShowSuccessModal(true);
    } catch (err) {
      setError(
        err.response?.data?.message || "Verification failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const resendOtp = async () => {
    if (countdown > 0 || resending) return;

    setError("");
    setSuccess("");
    setResending(true);

    try {
      const response = await axios.post(
        `${base_url}/user/auth/account-requests`,
        {
          name: formData.name.trim().toLowerCase(),
          phone: formData.phone.trim(),
          password: formData.password,
          email: formData.email.trim().toLowerCase(),
        }
      );

      setOtp(createEmptyOtp());
      setCountdown(60);
      otpRefs.current[0]?.focus();

      setSuccess(
        response.data?.message || "A new verification code has been sent."
      );
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to resend verification code."
      );
    } finally {
      setResending(false);
    }
  };

  const goBack = () => {
    setStep(1);
    setOtp(createEmptyOtp());
    setError("");
    setSuccess("");
  };

  const goToLogin = () => router.push("/login");

  return (
    <main className="h-[100dvh] w-full overflow-hidden bg-[#f6f7fb] text-slate-900">
      <div className="relative mx-auto grid h-full w-full max-w-[1600px] grid-cols-1 lg:grid-cols-[0.85fr_1.15fr]">
        {/* LEFT BRAND SECTION */}
        <aside className="relative hidden h-full flex-col justify-between overflow-hidden bg-[#17152f] px-10 py-7 text-white xl:px-14 lg:flex">
          <div className="absolute -right-32 top-10 h-80 w-80 rounded-full border border-white/10" />
          <div className="absolute -right-16 top-28 h-56 w-56 rounded-full border border-white/10" />
          <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-violet-600/20 blur-3xl" />

          <div className="relative z-10">
            <img
              src="/logo.webp"
              alt="TracklyCRM"
              className="h-14 object-contain object-left"
            />
          </div>

          <div className="relative z-10 max-w-lg">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-300/20 bg-white/5 px-3 py-1.5 text-[10px] font-bold tracking-widest text-violet-200">
              <FiZap className="text-amber-300" />
              SMARTER BUSINESS MANAGEMENT
            </div>

            <h1 className="text-4xl font-bold leading-tight xl:text-5xl">
              Build stronger
              <span className="block bg-gradient-to-r from-violet-300 to-indigo-200 bg-clip-text text-transparent">
                customer relationships.
              </span>
            </h1>

            <p className="mt-5 max-w-sm text-sm leading-6 text-slate-300">
              Bring your leads, follow-ups and customer conversations together
              in one organized workspace.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Keep every lead organized",
                "Never miss an important follow-up",
                "Understand your business pipeline",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 text-sm text-slate-200"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
                    <FiCheck size={14} />
                  </span>
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-4 text-[11px] text-slate-400">
            <span>© {new Date().getFullYear()} TracklyCRM</span>
            <span className="flex items-center gap-2">
              <FiShield />
              Secure registration
            </span>
          </div>
        </aside>

        {/* RIGHT FORM SECTION */}
        <section className="flex h-full min-h-0 flex-col overflow-y-auto px-4 py-3 sm:px-8 lg:px-10 xl:px-14">
          {/* HEADER */}
          <header className="mx-auto flex w-full max-w-2xl shrink-0 items-center justify-between">
            <img
              src="/logo.webp"
              alt="TracklyCRM"
              className="h-9 max-w-[140px] object-contain object-left lg:hidden"
            />

            <div className="ml-auto text-xs text-slate-500 sm:text-sm">
              Already registered?{" "}
              <button
                type="button"
                onClick={goToLogin}
                className="font-bold text-violet-700 hover:text-violet-900"
              >
                Sign in
              </button>
            </div>
          </header>

          {/* FORM CONTENT */}
          <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center py-3">
            {/* TITLE */}
            <div className="mb-4 shrink-0">
              <div className="mb-2 flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-violet-600">
                    Get started
                  </p>

                  <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                    {step === 1 ? "Create your account" : "Verify your number"}
                  </h2>

                  <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                    {step === 1
                      ? "Enter your details to set up your TracklyCRM workspace."
                      : `We sent a 6-digit verification code to +91 ${formData.phone}.`}
                  </p>
                </div>

                <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-700 sm:flex">
                  {step === 1 ? <FiUser size={22} /> : <FiPhone size={22} />}
                </div>
              </div>

              <div className="rounded-full bg-slate-200 p-0.5">
                <div
                  className="h-1.5 rounded-full bg-gradient-to-r from-violet-600 to-indigo-500 transition-all duration-500"
                  style={{
                    width: step === 1 ? "50%" : "100%",
                  }}
                />
              </div>

              <div className="mt-1.5 flex justify-between text-[10px] font-bold uppercase tracking-wider text-slate-400">
                <span
                  className={
                    step === 1 ? "text-violet-700" : "text-emerald-600"
                  }
                >
                  01 · Your details
                </span>
                <span className={step === 2 ? "text-violet-700" : ""}>
                  02 · Verification
                </span>
              </div>
            </div>

            {/* ERROR */}
            {error && (
              <div className="mb-3 flex shrink-0 items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700">
                <FiAlertCircle size={16} />
                {error}
              </div>
            )}

            {success && (
              <div className="mb-3 flex shrink-0 items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-700">
                <FiCheckCircle size={16} />
                {success}
              </div>
            )}

            {/* REGISTRATION FORM */}
            {step === 1 ? (
              <form
                onSubmit={sendOtp}
                noValidate
                className="shrink-0 rounded-2xl border border-white bg-white p-4 shadow-[0_15px_50px_-25px_rgba(30,27,75,0.25)] ring-1 ring-slate-200/70 sm:p-6"
              >
                <div className="mb-4 flex items-center gap-2.5 border-b border-slate-100 pb-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-50 text-violet-700">
                    <FiFileText size={17} />
                  </div>

                  <div>
                    <h3 className="text-xs font-bold text-slate-900">
                      Personal details
                    </h3>
                    <p className="text-[10px] text-slate-500">
                      Tell us a little about yourself.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-2">
                  <Field label="Full name" htmlFor="name" icon={FiUser}>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      autoComplete="name"
                      required
                      className={`${inputClass} pl-10`}
                    />
                  </Field>

                  <Field label="Email address" htmlFor="email" icon={FiMail}>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@company.com"
                      autoComplete="email"
                      required
                      className={`${inputClass} pl-10`}
                    />
                  </Field>

                  <Field label="Mobile number" htmlFor="phone" icon={FiPhone}>
                    <span className="pointer-events-none absolute left-10 top-1/2 z-10 -translate-y-1/2 border-r border-slate-200 pr-2 text-xs font-bold text-slate-600">
                      +91
                    </span>

                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      inputMode="numeric"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="98765 43210"
                      autoComplete="tel-national"
                      maxLength={10}
                      required
                      className={`${inputClass} pl-[4.6rem]`}
                    />
                  </Field>

                  <Field
                    label="Business category"
                    htmlFor="businessCategory"
                    icon={FiBriefcase}
                  >
                    <select
                      id="businessCategory"
                      name="businessCategory"
                      value={formData.businessCategory}
                      onChange={handleChange}
                      required
                      className={`${inputClass} appearance-none pl-10 pr-8`}
                    >
                      <option value="">Select category</option>

                      {BUSINESS_CATEGORIES.map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>

                    <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">
                      ▼
                    </span>
                  </Field>
                </div>

                {/* PASSWORD */}
                <div className="mb-3 mt-4 border-t border-slate-100 pt-3">
                  <div className="mb-3 flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-700">
                      <FiLock size={16} />
                    </div>

                    <div>
                      <h3 className="text-xs font-bold text-slate-900">
                        Account security
                      </h3>
                      <p className="text-[10px] text-slate-500">
                        Minimum 8 characters required.
                      </p>
                    </div>
                  </div>

                  <Field label="Password" htmlFor="password" icon={FiLock}>
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Create a strong password"
                      autoComplete="new-password"
                      minLength={8}
                      required
                      className={`${inputClass} pl-10 pr-12`}
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-2 text-slate-400 hover:bg-slate-100"
                    >
                      {showPassword ? (
                        <FiEyeOff size={16} />
                      ) : (
                        <FiEye size={16} />
                      )}
                    </button>
                  </Field>
                </div>

                {/* SECURITY INFO */}
                <div className="mb-3 flex items-center gap-2 rounded-lg bg-violet-50 px-3 py-2">
                  <FiShield className="shrink-0 text-violet-700" size={15} />
                  <p className="text-[10px] text-violet-900">
                    Your information is protected and used to configure your CRM
                    workspace.
                  </p>
                </div>

                {/* SUBMIT */}
                <button
                  type="submit"
                  disabled={loading}
                  className="group flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-700 to-indigo-600 px-4 text-sm font-bold text-white shadow-lg shadow-violet-600/20 transition hover:from-violet-800 hover:to-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <FiLoader className="animate-spin" size={17} />
                      Sending verification code...
                    </>
                  ) : (
                    <>
                      Continue to verification
                      <FiArrowRight
                        size={17}
                        className="transition group-hover:translate-x-1"
                      />
                    </>
                  )}
                </button>

                <p className="mt-2 text-center text-[9px] text-slate-400">
                  By continuing, you agree to our Terms of Service and Privacy
                  Policy.
                </p>
              </form>
            ) : (
              /* OTP FORM */
              <form
                onSubmit={verifyOtp}
                className="shrink-0 rounded-2xl border border-white bg-white p-5 shadow-[0_15px_50px_-25px_rgba(30,27,75,0.25)] ring-1 ring-slate-200/70 sm:p-7"
              >
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-violet-50 text-violet-700">
                  <FiShield size={27} />
                </div>

                <div className="text-center">
                  <h3 className="text-lg font-bold text-slate-900">
                    Enter verification code
                  </h3>

                  <p className="mx-auto mt-2 max-w-sm text-xs leading-5 text-slate-500">
                    We’ve sent a one-time password to{" "}
                    <span className="font-bold text-slate-800">
                      +91 {formData.phone}
                    </span>
                    . Enter it below to verify your mobile number.
                  </p>
                </div>

                <div
                  className="mx-auto mt-6 grid max-w-md grid-cols-6 gap-2 sm:gap-3"
                  onPaste={handleOtpPaste}
                >
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      ref={(el) => {
                        otpRefs.current[index] = el;
                      }}
                      type="text"
                      inputMode="numeric"
                      autoComplete={index === 0 ? "one-time-code" : "off"}
                      maxLength={index === 0 ? OTP_LENGTH : 1}
                      value={digit}
                      onChange={(e) => handleOtpChange(index, e)}
                      onKeyDown={(e) => handleOtpKeyDown(index, e)}
                      onFocus={(e) => e.target.select()}
                      aria-label={`OTP digit ${index + 1}`}
                      className="h-12 min-w-0 rounded-xl border border-slate-200 bg-slate-50 text-center text-xl font-bold text-slate-900 outline-none transition focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-500/10 sm:h-14"
                    />
                  ))}
                </div>

                <button
                  type="submit"
                  disabled={loading || otpValue.length !== OTP_LENGTH}
                  className="mt-6 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-700 to-indigo-600 px-5 text-sm font-bold text-white shadow-lg shadow-violet-600/20 transition disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <FiLoader className="animate-spin" size={17} />
                      Verifying...
                    </>
                  ) : (
                    <>
                      Verify and create account
                      <FiCheck size={17} />
                    </>
                  )}
                </button>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={goBack}
                    className="flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-violet-700"
                  >
                    <FiArrowLeft size={15} />
                    Edit details
                  </button>

                  <button
                    type="button"
                    onClick={resendOtp}
                    disabled={countdown > 0 || resending || loading}
                    className="flex items-center gap-2 text-xs font-bold text-violet-700 hover:text-violet-900 disabled:text-slate-400"
                  >
                    {resending ? (
                      <FiLoader className="animate-spin" size={15} />
                    ) : (
                      <FiRefreshCw size={15} />
                    )}

                    {resending
                      ? "Sending..."
                      : countdown > 0
                        ? `Resend code in ${countdown}s`
                        : "Resend code"}
                  </button>
                </div>

                <div className="mt-4 flex items-center justify-center gap-2 text-[10px] text-slate-400">
                  <FiLock size={13} />
                  Your verification code is private and secure.
                </div>
              </form>
            )}
          </div>

          {/* FOOTER */}
          <footer className="mx-auto w-full max-w-2xl shrink-0 pb-2 pt-1 text-center text-[10px] text-slate-400">
            <div className="flex items-center justify-center gap-2">
              <FiShield size={12} />
              <span>Powered by Digital Paaji</span>
              <span>•</span>
              <span>Secure account registration</span>
            </div>
          </footer>
        </section>
      </div>

      {/* SUCCESS MODAL */}
      {showSuccessModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/60 px-4 py-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="success-title"
          aria-describedby="success-desc"
        >
          <div className="my-auto w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="h-1.5 bg-gradient-to-r from-violet-600 to-indigo-500" />

            <div className="p-6 text-center sm:p-8">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <FiCheckCircle size={32} />
              </div>

              <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                <FiCheckCircle size={13} />
                Verification complete
              </div>

              <h2
                id="success-title"
                className="mt-3 text-2xl font-bold tracking-tight text-slate-900"
              >
                You’re all set!
              </h2>

              <p
                id="success-desc"
                className="mt-3 text-sm leading-6 text-slate-500"
              >
                Your mobile number has been verified. Your account request is
                now under review. We’ll send an update to{" "}
                <span className="break-all font-bold text-slate-800">
                  {formData.email}
                </span>{" "}
                once it is approved.
              </p>

              <div className="mt-5 space-y-3 rounded-xl bg-slate-50 p-4 text-left">
                <div className="flex items-start gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-violet-700">
                    <FiClock size={16} />
                  </span>

                  <div>
                    <p className="text-xs font-bold text-slate-800">
                      Account review in progress
                    </p>
                    <p className="mt-1 text-[10px] leading-4 text-slate-500">
                      You can sign in after your account request is approved.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-indigo-700">
                    <FiMail size={16} />
                  </span>

                  <div>
                    <p className="text-xs font-bold text-slate-800">
                      Watch your inbox
                    </p>
                    <p className="mt-1 text-[10px] leading-4 text-slate-500">
                      Check your spam folder too if you don’t see our email.
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={goToLogin}
                autoFocus
                className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-700 to-indigo-600 px-5 text-sm font-bold text-white shadow-lg shadow-violet-600/20 transition hover:from-violet-800 hover:to-indigo-700"
              >
                Go to sign in
                <FiArrowRight size={17} />
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default Page;
