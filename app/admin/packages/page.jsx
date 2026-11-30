
"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  FaCheckCircle,
  FaCrown,
  FaRocket,
  FaGem,
  FaUsers,
  FaWpforms,
  FaCalendarAlt,
  FaWallet,
  FaArrowRight,
  FaStar,
  FaSyncAlt,
  FaBolt,
  FaShieldAlt,
  FaTimes,
  FaCoins,
  FaCheck,
} from "react-icons/fa";
import { base_url } from "@/components/utils";
import Link from "next/link";
import { AddAdmin } from "@/components/Store/Admin/AdminSlice";

const Page = () => {
  const { admin } = useSelector((state) => state.admin);
  const dispatch =useDispatch()
  const [allPackage, setAllPackage] = useState([]);
  const [loading, setLoading] = useState(true);
  const [upgrading, setUpgrading] = useState("");
  const [insufficientBal,setInsufficientBal ]=useState(false)
   const [selectPackage,setSelectPackage]=useState(undefined)

  const fetchAllPlanes = async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        `${base_url}/leadpackage/allpackage`
      );

      const data = response.data;

      if (data.success) {
        setAllPackage(
          data.allPackage.filter((item) => item.active)
        );
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Failed to load packages"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllPlanes();
  }, []);

  const isCurrentPlan = (planId) => {
    return admin?.activeplan === planId;
  };

  const getRemainingDays = () => {
    if (!admin?.validity) return 0;

    const difference =
      new Date(admin.validity).getTime() - Date.now();

    return Math.max(
      0,
      Math.ceil(difference / (1000 * 60 * 60 * 24))
    );
  };

  const getPlanIcon = (title) => {
    switch (title?.toLowerCase()) {
      case "basic":
        return <FaRocket />;
      case "standard":
        return <FaCrown />;
      case "premium":
        return <FaGem />;
      default:
        return <FaStar />;
    }
  };

  const getPlanStyle = (title) => {
    switch (title?.toLowerCase()) {
      case "basic":
        return {
          gradient: "from-blue-500 to-indigo-600",
          light: "bg-blue-50",
          text: "text-blue-600",
          border: "border-blue-200",
        };

      case "standard":
        return {
          gradient: "from-violet-500 to-purple-700",
          light: "bg-violet-50",
          text: "text-violet-600",
          border: "border-violet-200",
        };

      case "premium":
        return {
          gradient: "from-amber-400 to-orange-600",
          light: "bg-amber-50",
          text: "text-amber-600",
          border: "border-amber-200",
        };

      default:
        return {
          gradient: "from-gray-500 to-gray-700",
          light: "bg-gray-50",
          text: "text-gray-600",
          border: "border-gray-200",
        };
    }
  };

  const handleUpgrade = async (plan) => {
    if (isCurrentPlan(plan._id)) return;
  

if(plan.price > admin.wallet){
setInsufficientBal(true)
}

console.log(plan)
setSelectPackage(plan)



  };


const onConfirm = async({package_id,months,amount})=>{
try {
  const response = await axios.post(`${base_url}/buy/purchase`,{package_id,months,amount})
  const data = await response.data;
  if(data.success){
      toast.success(data.message);
      dispatch(AddAdmin(data.getadmin))

setSelectPackage(undefined)
  }else{
    toast.error(data.message)
  }
  
} catch (error) {
  toast.error(error?.response?.data?.message)
  
}
}


  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">

      <div className="mx-auto max-w-7xl">

{selectPackage && <SelectPackageModal onConfirm={onConfirm} selectPackage={selectPackage}  setSelectPackage={setSelectPackage} admin={admin}  /> }


{insufficientBal && <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">

      <div className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl">

        {/* Header */}
        <div className="relative bg-gradient-to-br from-orange-500 via-amber-500 to-yellow-500 px-6 pb-10 pt-8 text-center">

          <button
            onClick={()=>setInsufficientBal(false)}
            className="absolute right-4 top-4 rounded-full bg-white/20 p-2 text-white transition hover:bg-white/30"
          >
            <FaTimes />
          </button>

          <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full border-4 border-white/30 bg-white/20 text-4xl text-white shadow-lg">
            <FaWallet />
          </div>

          <h2 className="text-2xl font-extrabold text-white">
            Insufficient Balance!
          </h2>

          <p className="mt-2 text-sm text-white/90">
            Your wallet balance is too low to complete this action.
          </p>
        </div>

        {/* Content */}
        <div className="-mt-5 rounded-t-3xl bg-white px-6 pb-7 pt-6">

          <div className="mb-6 flex items-center gap-3 rounded-2xl border border-orange-100 bg-orange-50 p-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100 text-xl text-orange-600">
              <FaCoins />
            </div>

            <div>
              <p className="text-sm font-bold text-slate-800">
                Recharge Required
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Add money to your wallet to continue.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3">

            <Link
              href="/admin/recharge"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-5 py-3.5 font-bold text-white shadow-lg shadow-orange-200 transition hover:scale-[1.02] hover:shadow-xl"
            >
              Recharge Now
              <FaArrowRight />
            </Link>

            <button
              onClick={()=>setInsufficientBal(false)}
              className="w-full rounded-xl border border-slate-200 bg-white px-5 py-3.5 font-semibold text-slate-600 transition hover:bg-slate-50"
            >
              Cancel
            </button>

          </div>

          <p className="mt-5 text-center text-xs text-slate-400">
            <FaWallet className="mr-1 inline" />
            Secure and easy wallet recharge
          </p>

        </div>
      </div>
    </div> }

        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-center">

          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-indigo-600">
              <FaBolt />
              SUBSCRIPTION MANAGEMENT
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Choose Your Perfect Plan
            </h1>

            <p className="mt-2 text-sm text-slate-500 sm:text-base">
              Upgrade your package and unlock more powerful features
              for your business.
            </p>
          </div>

          <button
            onClick={fetchAllPlanes}
            disabled={loading}
            className="flex w-fit items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-100 disabled:opacity-50"
          >
            <FaSyncAlt className={loading ? "animate-spin" : ""} />
            Refresh Plans
          </button>
        </div>

        {/* Current Plan Summary */}
        <div className="mb-10 overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-700 via-purple-700 to-violet-700 p-6 text-white shadow-xl sm:p-8">

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">

            <div>
              <div className="mb-3 flex items-center gap-2 text-sm font-medium text-indigo-100">
                <FaShieldAlt />
                YOUR CURRENT SUBSCRIPTION
              </div>

              <h2 className="text-2xl font-bold capitalize sm:text-3xl">
                {allPackage.find(
                  (p) => p._id === admin?.activeplan
                )?.title || "Your Plan"}
              </h2>

              <p className="mt-2 text-sm text-indigo-100">
                Manage your subscription and explore available plans.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-5">

              <div className="rounded-xl bg-white/10 p-4 backdrop-blur-sm">
                <FaCalendarAlt className="mb-2 text-xl text-indigo-200" />
                <p className="text-2xl font-bold">
                  {getRemainingDays()}
                </p>
                <p className="text-xs text-indigo-100">
                  Days Remaining
                </p>
              </div>

              <div className="rounded-xl bg-white/10 p-4 backdrop-blur-sm">
                <FaWallet className="mb-2 text-xl text-indigo-200" />
                <p className="text-2xl font-bold">
                  ₹{admin?.wallet || 0}
                </p>
                <p className="text-xs text-indigo-100">
                  Wallet Balance
                </p>
              </div>

            </div>
          </div>
        </div>

        {/* Pricing Heading */}
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Our Pricing Plans
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Simple and transparent pricing for every business.
          </p>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-[430px] animate-pulse rounded-2xl border bg-white p-6"
              >
                <div className="mb-6 h-12 w-12 rounded-xl bg-slate-200" />
                <div className="mb-3 h-6 w-32 rounded bg-slate-200" />
                <div className="mb-6 h-10 w-40 rounded bg-slate-200" />
                <div className="space-y-4">
                  {[1, 2, 3, 4].map((x) => (
                    <div
                      key={x}
                      className="h-4 rounded bg-slate-100"
                    />
                  ))}
                </div>
                <div className="mt-10 h-12 rounded-xl bg-slate-200" />
              </div>
            ))}
          </div>
        ) : allPackage.length === 0 ? (
          <div className="rounded-2xl border border-dashed bg-white p-12 text-center">
            <FaGem className="mx-auto mb-4 text-4xl text-slate-300" />
            <h3 className="text-xl font-bold text-slate-800">
              No Plans Available
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Please check again later.
            </p>
          </div>
        ) : (

          /* Package Cards */
          <div className="grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">

            {allPackage.map((plan) => {
              const current = isCurrentPlan(plan._id);
              const style = getPlanStyle(plan.title);

              return (
                <div
                  key={plan._id}
                  className={`relative flex flex-col overflow-hidden rounded-2xl border bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl ${
                    current
                      ? "border-indigo-500 ring-2 ring-indigo-500/20"
                      : style.border
                  }`}
                >

                  {/* Popular / Current */}
                  {current && (
                    <div className="absolute right-4 top-4">
                      <span className="flex items-center gap-1 rounded-full bg-green-100 px-3 py-1.5 text-xs font-bold text-green-700">
                        <FaCheckCircle />
                        CURRENT PLAN
                      </span>
                    </div>
                  )}

                  {plan.bydefault && !current && (
                    <div className="absolute right-4 top-4">
                      <span className="rounded-full bg-blue-100 px-3 py-1.5 text-xs font-bold text-blue-700">
                        DEFAULT
                      </span>
                    </div>
                  )}

                  {/* Card Header */}
                  <div className={`bg-gradient-to-r ${style.gradient} p-6 text-white`}>

                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 text-2xl shadow-inner">
                      {getPlanIcon(plan.title)}
                    </div>

                    <h3 className="text-2xl font-extrabold capitalize">
                      {plan.title}
                    </h3>

                    <p className="mt-2 min-h-10 text-sm text-white/85">
                      {plan.description}
                    </p>

                    <div className="mt-5 flex items-end gap-1">
                      <span className="text-4xl font-extrabold">
                        ₹{plan.price}
                      </span>
                      <span className="pb-1 text-sm text-white/80">
                        / Month
                      </span>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="flex flex-1 flex-col p-6">

                    <h4 className="mb-5 text-sm font-bold uppercase tracking-wider text-slate-400">
                      What's Included
                    </h4>

                    <div className="space-y-5">

                      <div className="flex items-center gap-3">
                        <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${style.light} ${style.text}`}>
                          <FaWpforms />
                        </div>

                        <div>
                          <p className="text-sm font-bold text-slate-800">
                            {plan.fields} Form Fields
                          </p>
                          <p className="text-xs text-slate-500">
                            Create custom form fields
                          </p>
                        </div>

                        <FaCheckCircle className="ml-auto text-green-500" />
                      </div>

                      <div className="flex items-center gap-3">
                        <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${style.light} ${style.text}`}>
                          <FaUsers />
                        </div>

                        <div>
                          <p className="text-sm font-bold text-slate-800">
                            {plan.subusercreate} Sub Users
                          </p>
                          <p className="text-xs text-slate-500">
                            Create and manage team members
                          </p>
                        </div>

                        <FaCheckCircle className="ml-auto text-green-500" />
                      </div>

                      <div className="flex items-center gap-3">
                        <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${style.light} ${style.text}`}>
                          <FaCalendarAlt />
                        </div>

                        <div>
                          <p className="text-sm font-bold text-slate-800">
                            Plan Validity
                          </p>
                          <p className="text-xs text-slate-500">
                            As per package terms
                          </p>
                        </div>

                        <FaCheckCircle className="ml-auto text-green-500" />
                      </div>

                      <div className="flex items-center gap-3">
                        <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${style.light} ${style.text}`}>
                          <FaShieldAlt />
                        </div>

                        <div>
                          <p className="text-sm font-bold text-slate-800">
                            Secure Account
                          </p>
                          <p className="text-xs text-slate-500">
                            Protected business access
                          </p>
                        </div>

                        <FaCheckCircle className="ml-auto text-green-500" />
                      </div>

                    </div>

                  <button
  onClick={() => handleUpgrade(plan)}
  className={`mt-8 flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold transition ${
    current
      ? "border border-green-200 bg-green-50 text-green-700 hover:bg-green-100"
      : `bg-gradient-to-r ${style.gradient} text-white shadow-lg hover:opacity-90 active:scale-[0.98]`
  }`}
>
  {current ? (
    <>
      <FaCheckCircle />
      Renew Current Plan
    </>
  ) : (
    <>
      Upgrade Plan
      <FaArrowRight />
    </>
  )}
</button>

                  </div>
                </div>
              );
            })}

          </div>
        )}

        {/* Footer */}
        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-5 text-center">
          <div className="flex flex-col items-center justify-center gap-2 sm:flex-row">
            <FaShieldAlt className="text-green-500" />
            <p className="text-sm font-semibold text-slate-700">
              Your business data is secure with us.
            </p>
          </div>
          <p className="mt-1 text-xs text-slate-400">
            Need help choosing a plan? Contact our support team.
          </p>
        </div>

      </div>
    </div>
  );
};




const DURATIONS = [1, 3, 6, 12];

const inr = (value) => `₹${Number(value || 0).toLocaleString("en-IN")}`;

function SelectPackageModal({
  selectPackage,
  setSelectPackage,
  admin,
  onConfirm, // optional: async ({ package_id, months, amount }) => void
}) {
  const [months, setMonths] = useState(1);
  const [submitting, setSubmitting] = useState(false);

  const close = () => setSelectPackage(undefined);

  // Reset duration whenever a different plan is opened
  useEffect(() => {
    setMonths(1);
    setSubmitting(false);
  }, [selectPackage?._id]);

  // Close on Escape + lock background scroll while open
  useEffect(() => {
    if (!selectPackage) return;
    const onKey = (e) => e.key === "Escape" && setSelectPackage(undefined);
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [selectPackage, setSelectPackage]);

  if (!selectPackage) return null;

  const plan = selectPackage;
  const totalPrice = plan.price * months;
  const walletBalance = Number(admin?.wallet || 0);
  const insufficient = walletBalance < totalPrice;
  const shortfall = totalPrice - walletBalance;
  const balanceAfter = walletBalance - totalPrice;

  const handleConfirm = async () => {
    const payload = { package_id: plan._id, months, amount: totalPrice };
    if (!onConfirm) {
   
      return;
    }
    try {
      setSubmitting(true);
      await onConfirm(payload);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-end justify-center bg-slate-950/50 backdrop-blur-sm sm:items-center sm:p-4"
      onMouseDown={(e) => e.target === e.currentTarget && close()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="package-modal-title"
        className="flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl border border-slate-200 bg-white shadow-2xl sm:rounded-2xl"
      >
        {/* Header */}
        <header className="flex items-start justify-between gap-4 border-b border-slate-100 px-6 py-5">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
              <FaCrown size={18} />
            </span>
            <div>
              <h2
                id="package-modal-title"
                className="text-xl font-bold tracking-tight text-slate-900"
              >
                Choose your plan
              </h2>
              <p className="text-sm text-slate-500">
                Pick how long you want to subscribe.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="rounded-full p-2.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
          >
            <FaTimes />
          </button>
        </header>

        {/* Scrollable body */}
        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
          {/* Plan */}
          <section className="rounded-2xl border border-orange-200 bg-gradient-to-br from-orange-50 to-white p-5">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="text-sm font-medium text-orange-600">
                  Selected plan
                </p>
                <h3 className="mt-0.5 truncate text-2xl font-bold capitalize text-slate-900">
                  {plan.title}
                </h3>
                {plan.description && (
                  <p className="mt-1 text-sm leading-relaxed text-slate-500">
                    {plan.description}
                  </p>
                )}
              </div>

              <div className="shrink-0 text-right">
                <p className="text-2xl font-extrabold text-slate-900">
                  {inr(plan.price)}
                </p>
                <p className="text-xs text-slate-500">per month</p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <Feature
                icon={<FaWpforms />}
                value={plan.fields}
                label="Form fields"
              />
              <Feature
                icon={<FaUsers />}
                value={plan.subusercreate}
                label="Subusers"
              />
            </div>
          </section>

          {/* Duration */}
          <section>
            <h3 className="mb-3 text-sm font-semibold text-slate-800">
              Subscription duration
            </h3>

            <div
              role="radiogroup"
              aria-label="Subscription duration"
              className="grid grid-cols-4 gap-2"
            >
              {DURATIONS.map((m) => {
                const active = months === m;
                return (
                  <button
                    key={m}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setMonths(m)}
                    className={`relative rounded-xl border px-2 py-3 text-center transition focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 ${
                      active
                        ? "border-orange-500 bg-orange-50 text-orange-700 ring-1 ring-orange-500"
                        : "border-slate-200 bg-white text-slate-600 hover:border-orange-300 hover:bg-orange-50/40"
                    }`}
                  >
                    <span className="block text-xl font-bold leading-none">
                      {m}
                    </span>
                    <span className="mt-1 block text-xs">
                      {m > 1 ? "months" : "month"}
                    </span>
                    {active && (
                      <FaCheck className="absolute right-1.5 top-1.5 text-[10px] text-orange-600" />
                    )}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Summary */}
          <section className="rounded-2xl border border-slate-200 p-4">
            <Row label="Monthly price" value={inr(plan.price)} />
            <Row
              label="Duration"
              value={`${months} ${months > 1 ? "months" : "month"}`}
            />

            <div className="my-3 border-t border-dashed border-slate-200" />

            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-800">Total</span>
              <span className="text-2xl font-extrabold text-slate-900">
                {inr(totalPrice)}
              </span>
            </div>
          </section>

          {/* Wallet */}
          <section
            className={`rounded-2xl border p-4 ${
              insufficient
                ? "border-red-200 bg-red-50"
                : "border-emerald-200 bg-emerald-50"
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-full bg-white ${
                    insufficient ? "text-red-500" : "text-emerald-600"
                  }`}
                >
                  <FaWallet />
                </span>
                <div>
                  <p className="text-xs text-slate-500">Wallet balance</p>
                  <p className="text-lg font-bold text-slate-900">
                    {inr(walletBalance)}
                  </p>
                </div>
              </div>

              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  insufficient
                    ? "bg-red-100 text-red-700"
                    : "bg-emerald-100 text-emerald-700"
                }`}
              >
                {insufficient ? "Low balance" : "Enough balance"}
              </span>
            </div>

            <p
              className={`mt-3 border-t pt-3 text-sm ${
                insufficient
                  ? "border-red-200 text-red-700"
                  : "border-emerald-200 text-emerald-700"
              }`}
            >
              {insufficient
                ? `Add at least ${inr(shortfall)} to your wallet to continue.`
                : `${inr(balanceAfter)} will remain after this purchase.`}
            </p>
          </section>
        </div>

        {/* Sticky footer */}
        <footer className="space-y-2 border-t border-slate-100 bg-white px-6 py-4">
          {insufficient ? (
            <Link
              href="/admin/recharge"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-3.5 font-bold text-white transition hover:bg-orange-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
            >
              Recharge wallet
              <FaArrowRight size={14} />
            </Link>
          ) : (
            <button
              type="button"
              onClick={handleConfirm}
              disabled={submitting}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3.5 font-bold text-white transition hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                  Processing…
                </>
              ) : (
                <>
                  Pay {inr(totalPrice)}
                  <FaArrowRight size={14} />
                </>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={close}
            className="w-full rounded-xl px-5 py-2.5 text-sm font-semibold text-slate-500 transition hover:bg-slate-50 hover:text-slate-800"
          >
            Cancel
          </button>
        </footer>
      </div>
    </div>
  );
}

function Feature({ icon, value, label }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-orange-100 bg-white p-3">
      <span className="text-orange-500">{icon}</span>
      <div>
        <p className="text-lg font-bold leading-tight text-slate-800">
          {value}
        </p>
        <p className="text-xs text-slate-500">{label}</p>
      </div>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex justify-between py-0.5 text-sm text-slate-500">
      <span>{label}</span>
      <span className="font-medium text-slate-700">{value}</span>
    </div>
  );
}





export default Page;
  