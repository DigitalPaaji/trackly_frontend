
"use client";

import { base_url } from "@/components/utils";
import axios from "axios";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  FiAlertCircle,
  FiCheck,
  FiCheckCircle,
  FiCreditCard,
  FiLoader,
  FiPackage,
  FiPlus,
  FiX,
  FiArrowRight,
  FiCalendar,
  FiShield,
  FiZap,

  FiClock,
  FiRefreshCw,

} from "react-icons/fi";
import { AddUser } from "@/components/Store/userStor/UserSlice";
import { FaWallet, FaWandMagicSparkles } from "react-icons/fa6";

const MONTHS = [1, 2, 4, 6, 12];
const RECHARGE_URL = "/user/recharge";

const money = (n) =>
  `₹${Number(n || 0).toLocaleString("en-IN")}`;

const dateFormat = (date) =>
  date
    ? new Date(date).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "Not set";

const Modal = ({ onClose, children }) => (
  <div
    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-md"
    onClick={onClose}
  >
    <div
      role="dialog"
      aria-modal="true"
      onClick={(e) => e.stopPropagation()}
      className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-[28px] border border-white/50 bg-white shadow-2xl"
    >
      <button
        onClick={onClose}
        aria-label="Close"
        className="absolute right-5 top-5 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-slate-200 hover:text-slate-900"
      >
        <FiX size={19} />
      </button>
      {children}
    </div>
  </div>
);

const Page = () => {
  const { User } = useSelector((state) => state.user);
 const dispatch = useDispatch()
  const [allPackage, setAllPackage] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [months, setMonths] = useState(1);
  const [view, setView] = useState("confirm");
  const [buying, setBuying] = useState(false);
  const [error, setError] = useState("");

  const wallet = Number(User?.wallet || 0);
  const total = selected ? Number(selected.price) * months : 0;
  const remaining = wallet - total;

  const fetchPackage = async () => {
    try {
      setLoading(true);

      const { data } = await axios.get(
        `${base_url}/user/package/all`
      );

      setAllPackage(
        data.success ? data.allpackage || [] : []
      );
    } catch (err) {
      setAllPackage([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPackage();
  }, []);

  const openBuy = (pkg) => {
    setSelected(pkg);
    setMonths(1);
    setView("confirm");
    setError("");
  };

  const close = () => {
    if (!buying) setSelected(null);
  };

  const handleBuy = async () => {
    if (wallet < total) {
      setView("low");
      return;
    }

    setBuying(true);
    setError("");

    try {
      const { data } = await axios.post(
        `${base_url}/user/package/buy`,
        {
        
          packageId: selected._id,
          months,
        },
        { withCredentials: true }
      );

      if (data.success) {
        setView("success");
        dispatch(AddUser(data.user))
      } else {
        setError(data.message || "Purchase failed.");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Purchase failed. Please try again."
      );
    } finally {
      setBuying(false);
    }
  };

  return (
    <div className="min-h-screen overflow-hidden bg-[#f5f7fb] text-slate-900">

      {/* Background decoration */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-emerald-200/20 blur-[100px]" />
        <div className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-blue-200/20 blur-[100px]" />
      </div>

      <main className="relative mx-auto max-w-[1350px] space-y-9 px-4 py-7 sm:px-7 lg:px-10 lg:py-10">

        {/* Page heading */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700">
              <FaWandMagicSparkles />
              Subscription plans
            </div>

            <h1 className="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
              Choose your <span className="text-emerald-600">plan.</span>
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500 sm:text-base">
              Get the right tools for your business. Select a package
              and manage your subscription from your wallet.
            </p>
          </div>

          <Link
            href="/"
            className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-emerald-700"
          >
            Back to dashboard
            <FiArrowRight />
          </Link>
        </div>

        {/* Wallet hero */}
        <section className="relative overflow-hidden rounded-[30px] bg-[#102b25] shadow-xl shadow-emerald-950/10">
          <div className="absolute -right-20 -top-40 h-[400px] w-[400px] rounded-full border border-white/10" />
          <div className="absolute -right-5 -top-24 h-[300px] w-[300px] rounded-full border border-white/10" />
          <div className="absolute bottom-0 right-1/3 h-48 w-48 rounded-full bg-emerald-400/10 blur-3xl" />

          <div className="relative grid gap-8 p-6 sm:p-9 lg:grid-cols-[1fr_auto] lg:items-center lg:p-10">

            <div>
              <div className="flex items-center gap-2 text-sm font-medium text-emerald-200">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/10">
                  <FaWallet size={17} />
                </span>
                Available wallet balance
              </div>

              <h2 className="mt-5 text-4xl font-black tracking-tight text-white sm:text-5xl">
                {money(wallet)}
              </h2>

              <p className="mt-3 text-sm text-slate-300">
                Welcome back,{" "}
                <span className="font-bold text-white">
                  {User?.name || "User"}
                </span>
                . Your account is valid until{" "}
                <span className="font-semibold text-emerald-300">
                  {dateFormat(User?.validity)}
                </span>
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.07] px-3 py-2 text-xs text-emerald-100">
                  <FiShield />
                  Secure wallet
                </div>
                <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.07] px-3 py-2 text-xs text-emerald-100">
                  <FiClock />
                  Flexible duration
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Link
                href={RECHARGE_URL}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#d5f27c] px-6 py-4 text-sm font-extrabold text-[#173526] shadow-lg shadow-black/10 transition hover:-translate-y-1 hover:bg-[#e2ff91]"
              >
                <FiPlus size={19} />
                Recharge wallet
              </Link>

              <div className="rounded-2xl border border-white/10 bg-white/[0.07] px-5 py-3 text-center">
                <p className="text-xs text-slate-400">Your account</p>
                <p className="mt-1 text-sm font-bold capitalize text-white">
                  {User?.status || "Active"}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Packages heading */}
        <section>
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">
                Pricing & plans
              </p>
              <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
                Find your perfect package
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Select a plan that fits your business requirements.
              </p>
            </div>

            <span className="flex w-fit items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600 shadow-sm">
              <FiPackage className="text-emerald-600" />
              {allPackage.length} available plans
            </span>
          </div>

          {loading ? (
            <div className="flex min-h-[300px] items-center justify-center rounded-3xl border border-slate-200 bg-white">
              <div className="text-center">
                <FiLoader className="mx-auto animate-spin text-3xl text-emerald-600" />
                <p className="mt-3 text-sm text-slate-500">
                  Loading available packages...
                </p>
              </div>
            </div>
          ) : allPackage.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-5 py-20 text-center">
              <FiPackage className="mx-auto text-4xl text-slate-300" />
              <h3 className="mt-4 text-lg font-bold">
                No packages available
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Please check again later.
              </p>
              <button
                onClick={fetchPackage}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white"
              >
                <FiRefreshCw />
                Try again
              </button>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {allPackage.map((pkg, index) => {
                const color = pkg.color || "#059669";
                const canBuy = wallet >= Number(pkg.price);

                return (
                  <article
                    key={pkg._id}
                    className="group relative flex flex-col overflow-hidden rounded-[26px] border border-slate-200/80 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:border-emerald-200 hover:shadow-2xl hover:shadow-slate-900/10"
                  >
                    <div
                      className="h-1.5 w-full"
                      style={{ backgroundColor: color }}
                    />

                    <div className="flex flex-1 flex-col p-6 sm:p-7">

                      <div className="flex items-start justify-between gap-3">
                        <div
                          className="flex h-14 w-14 items-center justify-center rounded-2xl text-2xl transition group-hover:scale-110"
                          style={{
                            backgroundColor: `${color}15`,
                            color,
                          }}
                        >
                          <FiPackage />
                        </div>

                        <span className="rounded-full bg-slate-100 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                          Plan {index + 1}
                        </span>
                      </div>

                      <h3 className="mt-6 text-2xl font-black capitalize tracking-tight text-slate-900">
                        {pkg.title}
                      </h3>

                      <p className="mt-2 min-h-[44px] text-sm leading-6 text-slate-500">
                        {pkg.des || "Package designed for your business."}
                      </p>

                      <div className="my-6 border-y border-slate-100 py-5">
                        <div className="flex items-baseline gap-1">
                          <span className="text-4xl font-black tracking-tight text-slate-950">
                            {money(pkg.price)}
                          </span>
                          <span className="text-sm text-slate-400">
                            / month
                          </span>
                        </div>
                        <p className="mt-2 text-xs text-slate-400">
                          Billed according to selected duration
                        </p>
                      </div>

                      <div className="space-y-3">
                        <div className="flex items-center gap-3 text-sm">
                          <span
                            className="flex h-7 w-7 items-center justify-center rounded-lg"
                            style={{
                              backgroundColor: `${color}15`,
                              color,
                            }}
                          >
                            <FiCheck />
                          </span>
                          <span className="font-semibold text-slate-700">
                            {pkg.fields} custom fields
                          </span>
                        </div>

                        <div className="flex items-center gap-3 text-sm">
                          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                            <FiCalendar />
                          </span>
                          <span className="font-semibold text-slate-700">
                            Flexible subscription
                          </span>
                        </div>

                        <div className="flex items-center gap-3 text-sm">
                          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                            <FiShield />
                          </span>
                          <span className="font-semibold text-slate-700">
                            Wallet-based payment
                          </span>
                        </div>
                      </div>

                      <div className="mt-auto pt-7">
                        <div className="mb-3 flex items-center justify-between gap-2 text-xs">
                          <span className="text-slate-500">
                            Wallet balance
                          </span>
                          <span
                            className={`font-bold ${
                              canBuy
                                ? "text-emerald-700"
                                : "text-amber-700"
                            }`}
                          >
                            {canBuy
                              ? "Sufficient balance"
                              : `Need ${money(
                                  Number(pkg.price) - wallet
                                )} more`}
                          </span>
                        </div>

                        <button
                          onClick={() => openBuy(pkg)}
                          style={{
                            backgroundColor: color,
                          }}
                          className="flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-4 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:brightness-95 active:translate-y-0"
                        >
                          Choose this package
                          <FiArrowRight />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Bottom information */}
        <section className="grid gap-4 md:grid-cols-3">
          {[
            {
              icon: <FaWallet />,
              title: "Wallet payments",
              desc: "Package payments are deducted from your available wallet balance.",
            },
            {
              icon: <FiCalendar />,
              title: "Flexible duration",
              desc: "Choose 1, 2, 4, 6 or 12 months when purchasing.",
            },
            {
              icon: <FiShield />,
              title: "Secure purchase",
              desc: "Your subscription is managed through your account.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="flex gap-4 rounded-2xl border border-slate-200/80 bg-white p-5"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-xl text-emerald-700">
                {item.icon}
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </section>

        <p className="pb-3 text-center text-xs text-slate-400">
          Subscription management · Secure wallet · Account support
        </p>
      </main>

      {/* Purchase modal */}
      {selected && (
        <Modal onClose={close}>
          {view === "confirm" && (
            <div>
              <div
                className="px-6 pb-7 pt-8 text-white sm:px-8"
                style={{
                  background: `linear-gradient(135deg, ${selected.color || "#059669"}, #102b25)`,
                }}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-2xl">
                  <FiPackage />
                </div>

                <p className="mt-5 text-xs font-bold uppercase tracking-widest text-white/70">
                  Confirm your subscription
                </p>

                <h2 className="mt-2 text-3xl font-black capitalize">
                  {selected.title}
                </h2>

                <p className="mt-2 text-sm text-white/75">
                  Choose your subscription duration.
                </p>
              </div>

              <div className="space-y-6 p-6 sm:p-8">
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <label className="text-sm font-bold text-slate-800">
                      Subscription duration
                    </label>
                    <span className="text-xs text-slate-400">
                      Select months
                    </span>
                  </div>

                  <div className="grid grid-cols-5 gap-2">
                    {MONTHS.map((m) => (
                      <button
                        key={m}
                        onClick={() => {
                          setMonths(m);
                          setError("");
                        }}
                        disabled={buying}
                        aria-pressed={months === m}
                        style={
                          months === m
                            ? {
                                backgroundColor:
                                  selected.color || "#059669",
                                borderColor:
                                  selected.color || "#059669",
                              }
                            : {}
                        }
                        className={`rounded-xl border py-3 text-sm font-bold transition ${
                          months === m
                            ? "text-white shadow-md"
                            : "border-slate-200 bg-white text-slate-600 hover:border-emerald-300"
                        }`}
                      >
                        {m}
                        <span className="block text-[10px] font-medium opacity-75">
                          Month{m > 1 ? "s" : ""}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
                  <p className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-400">
                    Payment summary
                  </p>

                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between text-slate-600">
                      <span>Package price</span>
                      <span className="font-semibold text-slate-900">
                        {money(selected.price)}
                      </span>
                    </div>

                    <div className="flex justify-between text-slate-600">
                      <span>Duration</span>
                      <span className="font-semibold text-slate-900">
                        {months} month{months > 1 ? "s" : ""}
                      </span>
                    </div>

                    <div className="flex justify-between text-slate-600">
                      <span>Wallet balance</span>
                      <span className="font-semibold text-slate-900">
                        {money(wallet)}
                      </span>
                    </div>

                    <div className="border-t border-dashed border-slate-300 pt-4">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-800">
                          Total payable
                        </span>
                        <span className="text-2xl font-black text-slate-950">
                          {money(total)}
                        </span>
                      </div>

                      <div className="mt-3 flex justify-between text-xs">
                        <span className="text-slate-500">
                          Balance after purchase
                        </span>
                        <span
                          className={`font-bold ${
                            remaining >= 0
                              ? "text-emerald-700"
                              : "text-red-600"
                          }`}
                        >
                          {money(Math.max(remaining, 0))}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {error && (
                  <div className="flex gap-2 rounded-xl bg-red-50 p-3 text-sm text-red-700">
                    <FiAlertCircle className="mt-0.5 shrink-0" />
                    {error}
                  </div>
                )}

                <button
                  onClick={handleBuy}
                  disabled={buying}
                  style={{
                    backgroundColor: selected.color || "#059669",
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl py-4 text-sm font-bold text-white shadow-lg transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {buying ? (
                    <>
                      <FiLoader className="animate-spin" />
                      Processing payment...
                    </>
                  ) : (
                    <>
                      <FiCreditCard />
                      Confirm & Pay {money(total)}
                      <FiArrowRight />
                    </>
                  )}
                </button>

                <p className="flex items-center justify-center gap-2 text-center text-xs text-slate-400">
                  <FiShield />
                  Purchase will be processed through your wallet.
                </p>
              </div>
            </div>
          )}

          {view === "low" && (
            <div className="px-7 py-12 text-center sm:px-10">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-amber-50 text-amber-600">
                <FiAlertCircle size={38} />
              </div>

              <h2 className="mt-6 text-2xl font-black text-slate-900">
                Insufficient balance
              </h2>

              <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-slate-500">
                Your wallet needs another{" "}
                <strong className="text-red-600">
                  {money(total - wallet)}
                </strong>{" "}
                to purchase this package.
              </p>

              <div className="my-6 rounded-2xl bg-slate-50 p-5 text-left">
                <div className="flex justify-between text-sm text-slate-500">
                  <span>Required amount</span>
                  <strong className="text-slate-900">
                    {money(total)}
                  </strong>
                </div>
                <div className="mt-3 flex justify-between text-sm text-slate-500">
                  <span>Available balance</span>
                  <strong className="text-slate-900">
                    {money(wallet)}
                  </strong>
                </div>
                <div className="mt-3 flex justify-between border-t border-slate-200 pt-3 text-sm">
                  <span className="font-bold text-slate-800">
                    Amount to recharge
                  </span>
                  <strong className="text-red-600">
                    {money(total - wallet)}
                  </strong>
                </div>
              </div>

              <Link
                href={RECHARGE_URL}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-700 py-4 text-sm font-bold text-white transition hover:bg-emerald-800"
              >
                <FiPlus />
                Recharge wallet
                <FiArrowRight />
              </Link>

              <button
                onClick={() => setView("confirm")}
                className="mt-4 text-sm font-semibold text-slate-500 hover:text-slate-900"
              >
                Go back and change duration
              </button>
            </div>
          )}

          {view === "success" && (
            <div className="px-7 py-12 text-center sm:px-10">
              <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                <FiCheckCircle size={52} />
              </div>

              <p className="mt-6 text-xs font-bold uppercase tracking-widest text-emerald-700">
                Payment successful
              </p>

              <h2 className="mt-2 text-3xl font-black text-slate-950">
                You're all set!
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-500">
                Your{" "}
                <strong className="capitalize text-slate-900">
                  {selected.title}
                </strong>{" "}
                package purchase request was successful for{" "}
                <strong className="text-slate-900">
                  {months} month{months > 1 ? "s" : ""}
                </strong>
                .
              </p>

              <div className="my-7 rounded-2xl bg-slate-50 p-5">
                <p className="text-xs text-slate-500">
                  Amount paid
                </p>
                <p className="mt-1 text-3xl font-black text-emerald-700">
                  {money(total)}
                </p>
              </div>

              <button
                onClick={close}
                className="w-full rounded-2xl bg-slate-950 py-4 text-sm font-bold text-white transition hover:bg-slate-800"
              >
                Continue
                <FiArrowRight className="ml-2 inline" />
              </button>
            </div>
          )}
        </Modal>
      )}
    </div>
  );
};

export default Page;
