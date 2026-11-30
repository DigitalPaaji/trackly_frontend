
"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FaArrowRight,
  FaArrowUpRightFromSquare,
  FaBars,
  FaXmark,
  FaCheck,
  FaChartLine,
  FaUsers,
  FaBullseye,
  FaCalendarCheck,
  FaBell,
  FaMagnifyingGlass,
  FaPlus,
  FaEllipsis,
  FaLayerGroup,
  FaShieldHalved,
  FaBolt,
  FaEnvelope,
  FaPhone,
  FaRegClock,
  FaChevronDown,
  FaStar,
  FaRocket,
  FaChartPie,
  FaFilter,
  FaArrowTrendUp,
  FaCircleCheck,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";

const features = [
  {
    icon: FaUsers,
    title: "Smart Lead Management",
    description:
      "Manage every lead from one powerful workspace. Organize, track, and convert prospects without missing opportunities.",
    color: "blue",
  },
  {
    icon: FaCalendarCheck,
    title: "Follow-up Automation",
    description:
      "Never miss another follow-up. Schedule reminders and keep every conversation moving at the right time.",
    color: "purple",
  },
  {
    icon: FaChartLine,
    title: "Real-time Analytics",
    description:
      "Get a clear picture of your business performance with insightful reports and conversion analytics.",
    color: "cyan",
  },
  {
    icon: FaLayerGroup,
    title: "Team Management",
    description:
      "Bring your entire team together with role-based access, permissions, and organized workflows.",
    color: "pink",
  },
  {
    icon: FaBolt,
    title: "Powerful Automation",
    description:
      "Reduce repetitive work and focus on closing deals with smart workflows and automated notifications.",
    color: "orange",
  },
  {
    icon: FaShieldHalved,
    title: "Secure Workspace",
    description:
      "Keep your business data organized and protected with structured access and secure management.",
    color: "green",
  },
];

const plans = [
  {
    name: "Starter",
    price: "499",
    description: "Perfect for individuals and small teams.",
    features: [
      "Lead management",
      "Basic follow-up reminders",
      "Lead activity tracking",
      "Basic analytics",
      "Email support",
    ],
  },
  {
    name: "Professional",
    price: "999",
    description: "Everything you need to grow your business.",
    popular: true,
    features: [
      "Everything in Starter",
      "Advanced lead management",
      "Automated follow-ups",
      "Team management",
      "Advanced analytics",
      "Priority support",
    ],
  },
  {
    name: "Business",
    price: "1999",
    description: "For businesses ready to scale.",
    features: [
      "Everything in Professional",
      "Advanced permissions",
      "Custom workflows",
      "Detailed reports",
      "Dedicated support",
      "Business insights",
    ],
  },
];

const faqs = [
  {
    q: "What is TracklyCRM?",
    a: "TracklyCRM is a business CRM platform that helps you manage leads, organize teams, schedule follow-ups, and track your business performance.",
  },
  {
    q: "Can I manage multiple team members?",
    a: "Yes! TracklyCRM supports team management with separate user roles and permissions.",
  },
  {
    q: "Can I schedule follow-ups?",
    a: "Yes. You can schedule follow-ups, track pending activities, and receive reminders so important leads never get forgotten.",
  },
  {
    q: "Is TracklyCRM suitable for small businesses?",
    a: "Absolutely. It is designed to help individuals, startups, and growing businesses manage their sales process efficiently.",
  },
];

function DashboardPreview() {
  const leads = [
    { name: "Rahul Sharma", company: "Tech Solutions", status: "New", color: "blue", amount: "₹25,000" },
    { name: "Priya Verma", company: "Digital Agency", status: "Contacted", color: "purple", amount: "₹18,000" },
    { name: "Amit Kumar", company: "Business Hub", status: "Converted", color: "green", amount: "₹42,000" },
    { name: "Neha Singh", company: "Creative Studio", status: "Pending", color: "orange", amount: "₹15,000" },
  ];

  return (
    <div className="relative mx-auto w-full max-w-[1050px]">
      <div className="absolute -inset-8 rounded-[40px] bg-blue-600/20 blur-[90px]" />

      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0e1425] shadow-[0_30px_100px_rgba(0,0,0,0.6)]">
        <div className="flex items-center justify-between border-b border-white/10 bg-[#111a2d] px-5 py-4">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
            </div>
            <span className="ml-3 text-xs text-slate-400">TracklyCRM Dashboard</span>
          </div>
          <div className="flex items-center gap-3 text-slate-400">
            <FaMagnifyingGlass size={12} />
            <FaBell size={13} />
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-500 text-[10px] font-bold text-white">JD</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[175px_1fr]">
          <aside className="hidden border-r border-white/10 bg-[#10182a] p-4 md:block">
            <div className="mb-7 flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-600">
                <FaBullseye className="text-white" size={13} />
              </div>
              <span className="text-sm font-bold text-white">TracklyCRM</span>
            </div>
            <p className="mb-3 text-[9px] uppercase tracking-widest text-slate-500">Workspace</p>
            {[
              [FaChartPie, "Dashboard", true],
              [FaUsers, "All Leads"],
              [FaCalendarCheck, "Follow-ups"],
              [FaChartLine, "Analytics"],
              [FaLayerGroup, "Team Members"],
            ].map(([Icon, label, active]) => (
              <div key={label} className={`mb-2 flex items-center gap-3 rounded-lg px-3 py-2.5 text-[11px] ${active ? "bg-blue-600/20 text-blue-400" : "text-slate-400"}`}>
                <Icon size={12} />
                {label}
              </div>
            ))}
          </aside>

          <main className="min-w-0 p-4 md:p-7">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-[10px] text-slate-500">Monday, November 30, 2026</p>
                <h3 className="mt-1 text-lg font-bold text-white md:text-2xl">Good morning, John 👋</h3>
                <p className="mt-1 text-xs text-slate-400">Here&apos;s what&apos;s happening with your business.</p>
              </div>
              <button className="hidden items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-[10px] font-semibold text-white sm:flex">
                <FaPlus /> Add Lead
              </button>
            </div>

            <div className="mb-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {[
                ["Total Leads", "2,450", "+18.2%", FaUsers, "blue"],
                ["Converted", "845", "+12.5%", FaBullseye, "green"],
                ["Follow-ups", "128", "+8.4%", FaCalendarCheck, "purple"],
                ["Revenue", "₹8.4L", "+24.8%", FaChartLine, "orange"],
              ].map(([label, value, growth, Icon, color]) => (
                <div key={label} className="rounded-xl border border-white/10 bg-[#151e32] p-3 md:p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-[10px] text-slate-400">{label}</span>
                    <Icon className="text-blue-400" size={14} />
                  </div>
                  <h4 className="text-xl font-bold text-white md:text-2xl">{value}</h4>
                  <p className="mt-1 text-[9px] text-emerald-400">{growth} <span className="text-slate-500">vs last month</span></p>
                </div>
              ))}
            </div>

            <div className="mb-5 grid grid-cols-1 gap-4 lg:grid-cols-[1.5fr_1fr]">
              <div className="rounded-xl border border-white/10 bg-[#151e32] p-4">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-semibold text-white">Lead Overview</h4>
                    <p className="mt-1 text-[9px] text-slate-500">Your lead growth this year</p>
                  </div>
                  <span className="rounded-md border border-white/10 px-2 py-1 text-[9px] text-slate-400">This year⌄</span>
                </div>
                <div className="flex h-32 items-end justify-between gap-2">
                  {[42, 65, 48, 80, 55, 72, 60, 92, 68, 85, 72, 100].map((h, i) => (
                    <div key={i} className="flex h-full flex-1 items-end">
                      <div style={{ height: `${h}%` }} className={`w-full rounded-t-sm ${i === 11 ? "bg-blue-400" : "bg-blue-500/30"}`} />
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex justify-between text-[8px] text-slate-500">
                  {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map(m => <span key={m}>{m}</span>)}
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#151e32] p-4">
                <h4 className="text-xs font-semibold text-white">Lead Conversion</h4>
                <p className="mt-1 text-[9px] text-slate-500">Overall performance</p>
                <div className="flex items-center justify-center py-5">
                  <div className="flex h-32 w-32 items-center justify-center rounded-full border-[12px] border-blue-500/20 border-t-blue-500 border-r-purple-500">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-white">68%</p>
                      <p className="text-[9px] text-slate-500">Conversion</p>
                    </div>
                  </div>
                </div>
                <div className="flex justify-center gap-4 text-[9px] text-slate-400">
                  <span><span className="text-blue-400">●</span> Converted</span>
                  <span><span className="text-purple-400">●</span> Remaining</span>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#151e32]">
              <div className="flex items-center justify-between border-b border-white/10 p-4">
                <h4 className="text-xs font-semibold text-white">Recent Leads</h4>
                <span className="text-[9px] text-blue-400">View all →</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[480px] text-left text-[10px]">
                  <thead className="bg-white/[0.02] text-slate-500">
                    <tr>
                      <th className="px-4 py-3 font-medium">Name</th>
                      <th className="px-4 py-3 font-medium">Company</th>
                      <th className="px-4 py-3 font-medium">Status</th>
                      <th className="px-4 py-3 font-medium">Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leads.map((lead) => (
                      <tr key={lead.name} className="border-t border-white/5 text-slate-300">
                        <td className="px-4 py-3 font-medium text-white">{lead.name}</td>
                        <td className="px-4 py-3">{lead.company}</td>
                        <td className="px-4 py-3">
                          <span className={`rounded-full px-2 py-1 bg-${lead.color}-500/10 text-${lead.color}-400`}>{lead.status}</span>
                        </td>
                        <td className="px-4 py-3">{lead.amount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState(0);

  const navLinks = [
    ["Features", "#features"],
    ["Solutions", "#solutions"],
    ["Pricing", "#pricing"],
    ["FAQ", "#faq"],
  ];

  return (
    <div className="min-h-screen overflow-hidden bg-[#080d19] font-sans text-white selection:bg-blue-500/30">

      {/* Global animations */}
      <style jsx global>{`
        html { scroll-behavior: smooth; }
        @keyframes float {
          0%,100% { transform: translateY(0px); }
          50% { transform: translateY(-16px); }
        }
        @keyframes pulseGlow {
          0%,100% { opacity: .35; transform: scale(1); }
          50% { opacity: .7; transform: scale(1.12); }
        }
        @keyframes gradientMove {
          0%,100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes reveal {
          from { opacity: 0; transform: translateY(25px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .float-animation { animation: float 6s ease-in-out infinite; }
        .float-delay { animation: float 7s ease-in-out 1.5s infinite; }
        .gradient-text {
          background: linear-gradient(100deg,#60a5fa,#a78bfa,#22d3ee,#60a5fa);
          background-size: 300% 300%;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: gradientMove 7s ease infinite;
        }
        .reveal { animation: reveal .8s ease both; }
        .glass { background: rgba(255,255,255,.04); backdrop-filter: blur(18px); }
        .feature-card { transition: transform .35s ease, border-color .35s ease, background .35s ease; }
        .feature-card:hover { transform: translateY(-8px); border-color: rgba(96,165,250,.45); background: rgba(255,255,255,.065); }
        @media(prefers-reduced-motion:reduce) {
          *, *::before, *::after { animation-duration: .01ms !important; transition-duration: .01ms !important; scroll-behavior: auto !important; }
        }
      `}</style>

      {/* NAVBAR */}
      <header className="fixed left-0 top-0 z-50 w-full border-b border-white/[0.07] bg-[#080d19]/85 backdrop-blur-2xl">
        <nav className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 lg:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 shadow-lg shadow-blue-500/20">
              <FaBullseye size={20} />
            </div>
            <span className="text-xl font-extrabold tracking-tight">Trackly<span className="text-blue-400">CRM</span></span>
          </Link>

          <div className="hidden items-center gap-9 md:flex">
            {navLinks.map(([name, href]) => (
              <a key={name} href={href} className="text-sm text-slate-400 transition hover:text-white">{name}</a>
            ))}
          </div>

          <div className="hidden items-center gap-5 md:flex">
            <Link href="/login" className="text-sm font-medium text-slate-300 transition hover:text-white">Login</Link>
            <Link href="/register" className="flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-bold text-[#080d19] transition hover:bg-blue-100">
              Get Started <FaArrowRight size={12} />
            </Link>
          </div>

          <button onClick={() => setMenuOpen(!menuOpen)} className="rounded-lg border border-white/10 p-2 md:hidden" aria-label="Toggle menu">
            {menuOpen ? <FaXmark size={20} /> : <FaBars size={20} />}
          </button>
        </nav>

        {menuOpen && (
          <div className="border-t border-white/10 bg-[#0c1322] p-5 md:hidden">
            {navLinks.map(([name, href]) => (
              <a key={name} href={href} onClick={() => setMenuOpen(false)} className="block border-b border-white/5 py-4 text-sm text-slate-300">{name}</a>
            ))}
            <div className="mt-5 flex gap-3">
              <Link href="/login" className="flex-1 rounded-lg border border-white/15 py-3 text-center text-sm">Login</Link>
              <Link href="/register" className="flex-1 rounded-lg bg-blue-600 py-3 text-center text-sm font-semibold">Get Started</Link>
            </div>
          </div>
        )}
      </header>

      {/* HERO */}
      <section className="relative px-5 pb-20 pt-36 lg:pb-28 lg:pt-48">
        <div className="pointer-events-none absolute left-1/2 top-0 h-[550px] w-[800px] -translate-x-1/2 rounded-full bg-blue-600/15 blur-[140px]" />
        <div className="pointer-events-none absolute left-[5%] top-48 h-64 w-64 rounded-full bg-violet-600/10 blur-[100px]" />
        <div className="pointer-events-none absolute right-0 top-72 h-64 w-64 rounded-full bg-cyan-500/10 blur-[100px]" />

        <div className="relative mx-auto max-w-5xl text-center">
          <div className="reveal mx-auto mb-8 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/[0.08] px-4 py-2 text-xs font-medium text-blue-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-blue-400" />
            The smarter way to manage your business
            <FaArrowRight size={10} />
          </div>

          <h1 className="reveal text-5xl font-black leading-[1.1] tracking-tight sm:text-6xl lg:text-[82px]">
            Turn More Leads
            <br />
            Into <span className="gradient-text">Real Growth.</span>
          </h1>

          <p className="reveal mx-auto mt-7 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
            One powerful CRM to manage leads, automate follow-ups, empower your team, and grow your business. Everything organized. Nothing missed.
          </p>

          <div className="reveal mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/register" className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-8 py-4 text-sm font-bold shadow-[0_10px_40px_rgba(59,130,246,.25)] transition hover:-translate-y-1 hover:shadow-[0_15px_45px_rgba(59,130,246,.4)] sm:w-auto">
              Start Growing Today
              <FaArrowRight className="transition group-hover:translate-x-1" />
            </Link>
            <a href="#features" className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 px-8 py-4 text-sm font-semibold text-slate-300 transition hover:border-white/40 hover:bg-white/5 sm:w-auto">
              Explore Features <FaArrowUpRightFromSquare size={12} />
            </a>
          </div>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs text-slate-500">
            <span className="flex items-center gap-2"><FaCheck className="text-emerald-400" /> Organized lead management</span>
            <span className="flex items-center gap-2"><FaCheck className="text-emerald-400" /> Smart follow-ups</span>
            <span className="flex items-center gap-2"><FaCheck className="text-emerald-400" /> Team collaboration</span>
          </div>
        </div>

        <div className="relative mx-auto mt-20 max-w-6xl reveal">
          <div className="float-animation absolute -left-4 top-16 z-10 hidden rounded-xl border border-white/10 bg-[#17243a] p-4 shadow-2xl lg:block">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-emerald-500/15 p-2 text-emerald-400"><FaArrowTrendUp /></div>
              <div>
                <p className="text-[10px] text-slate-400">Lead Conversion</p>
                <p className="text-lg font-bold">+32.8%</p>
              </div>
            </div>
          </div>

          <div className="float-delay absolute -right-4 bottom-24 z-10 hidden rounded-xl border border-white/10 bg-[#17243a] p-4 shadow-2xl lg:block">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-blue-500/15 p-2 text-blue-400"><FaCircleCheck /></div>
              <div>
                <p className="text-[10px] text-slate-400">Follow-up completed</p>
                <p className="text-sm font-bold">Task completed!</p>
              </div>
            </div>
          </div>
          <DashboardPreview />
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="border-y border-white/[0.07] bg-white/[0.015] px-5 py-12">
        <div className="mx-auto max-w-6xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[.25em] text-slate-500">Everything your business needs in one place</p>
          <div className="mt-8 grid grid-cols-2 gap-7 text-sm font-semibold text-slate-400 sm:grid-cols-4">
            <div className="flex items-center justify-center gap-2"><FaUsers className="text-blue-400" /> Lead Management</div>
            <div className="flex items-center justify-center gap-2"><FaBolt className="text-purple-400" /> Automation</div>
            <div className="flex items-center justify-center gap-2"><FaChartLine className="text-cyan-400" /> Analytics</div>
            <div className="flex items-center justify-center gap-2"><FaShieldHalved className="text-green-400" /> Security</div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="relative px-5 py-24 lg:py-32">
        <div className="absolute right-0 top-40 h-72 w-72 rounded-full bg-violet-500/10 blur-[120px]" />
        <div className="relative mx-auto max-w-7xl">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[.25em] text-blue-400">Powerful Features</span>
            <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-5xl">Everything you need.<br /><span className="gradient-text">All in one place.</span></h2>
            <p className="mt-5 leading-7 text-slate-400">Stop switching between tools. Get all the essential business management features in one beautifully organized platform.</p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="feature-card rounded-2xl border border-white/[0.08] bg-white/[0.025] p-7" style={{ animationDelay: `${index * 100}ms` }}>
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                    <Icon size={22} />
                  </div>
                  <h3 className="text-lg font-bold">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-400">{feature.description}</p>
                  <a href="#solutions" className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-blue-400 hover:text-blue-300">
                    Learn more <FaArrowRight size={10} />
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SOLUTIONS */}
      <section id="solutions" className="relative overflow-hidden border-y border-white/[0.06] bg-[#0d1424] px-5 py-24 lg:py-32">
        <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-blue-600/10 blur-[130px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-[.25em] text-blue-400">Work Smarter</span>
            <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-5xl">Never let a valuable lead slip away.</h2>
            <p className="mt-6 leading-8 text-slate-400">Track every interaction, schedule the next step, and give your team complete visibility into the sales pipeline.</p>

            <div className="mt-9 space-y-6">
              {[
                ["Centralized lead database", "All your customer information organized in one place."],
                ["Smart follow-up scheduling", "Stay on top of every conversation and deadline."],
                ["Team collaboration", "Assign leads and manage access for your team."],
                ["Performance insights", "Understand your business with meaningful analytics."],
              ].map(([title, desc]) => (
                <div key={title} className="flex gap-4">
                  <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-500/15 text-blue-400"><FaCheck size={11} /></div>
                  <div>
                    <h3 className="font-semibold">{title}</h3>
                    <p className="mt-1 text-sm text-slate-400">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link href="/register" className="mt-10 inline-flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 text-sm font-bold transition hover:bg-blue-500">Get Started <FaArrowRight /></Link>
          </div>

          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-blue-600/20 blur-[100px]" />
            <div className="relative rounded-3xl border border-white/10 bg-[#111b2e] p-6 shadow-2xl sm:p-9">
              <div className="mb-7 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-400">Your pipeline</p>
                  <h3 className="mt-2 text-2xl font-bold">Sales Overview</h3>
                </div>
                <div className="rounded-xl bg-blue-500/15 p-3 text-blue-400"><FaChartPie size={22} /></div>
              </div>
              {[
                ["New Leads", 85, "blue", "340"],
                ["Contacted", 70, "purple", "280"],
                ["Qualified", 52, "cyan", "208"],
                ["Converted", 35, "green", "140"],
              ].map(([name, value, color, count]) => (
                <div key={name} className="mb-7">
                  <div className="mb-3 flex justify-between text-sm">
                    <span className="text-slate-300">{name}</span>
                    <span className="font-semibold text-white">{count}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-white/5">
                    <div style={{ width: `${value}%` }} className={`h-full rounded-full bg-${color}-500 transition-all duration-1000`} />
                  </div>
                </div>
              ))}
              <div className="mt-8 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <p className="text-xs text-slate-400">Total Pipeline</p>
                  <h4 className="mt-2 text-2xl font-bold">₹12.5L</h4>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <p className="text-xs text-slate-400">Win Rate</p>
                  <h4 className="mt-2 text-2xl font-bold text-emerald-400">68.5%</h4>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="px-5 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-16 max-w-xl text-center">
            <span className="text-xs font-bold uppercase tracking-[.25em] text-blue-400">Simple Workflow</span>
            <h2 className="mt-5 text-3xl font-bold sm:text-5xl">From first contact<br />to <span className="gradient-text">successful conversion.</span></h2>
          </div>

          <div className="grid gap-8 md:grid-cols-4">
            {[
              [FaPlus, "01", "Capture Leads", "Bring all your leads into one organized workspace."],
              [FaUsers, "02", "Assign & Manage", "Assign leads to the right team members."],
              [FaCalendarCheck, "03", "Follow Up", "Schedule reminders and maintain communication."],
              [FaBullseye, "04", "Close Deals", "Track results and turn prospects into customers."],
            ].map(([Icon, number, title, description], index) => (
              <div key={number} className="relative text-center">
                {index !== 3 && <div className="absolute left-[65%] top-8 hidden h-px w-[70%] border-t border-dashed border-blue-500/40 md:block" />}
                <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-500/30 bg-blue-500/10 text-blue-400">
                  <Icon size={23} />
                </div>
                <span className="mt-5 block text-xs font-bold tracking-widest text-blue-400">STEP {number}</span>
                <h3 className="mt-2 text-lg font-bold">{title}</h3>
                <p className="mx-auto mt-3 max-w-[230px] text-sm leading-6 text-slate-400">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 py-20">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-blue-400/20 bg-gradient-to-br from-[#142c55] via-[#17264b] to-[#25184b] px-6 py-20 text-center sm:px-12">
          <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-blue-400/20 blur-[90px]" />
          <div className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-purple-500/20 blur-[90px]" />
          <div className="relative">
            <div className="mx-auto mb-7 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/10"><FaRocket size={25} /></div>
            <h2 className="text-3xl font-black sm:text-5xl">Ready to grow your business?</h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-blue-100/70 sm:text-base">Bring your leads, team, and follow-ups together. Start building a smarter business with TracklyCRM.</p>
            <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
              <Link href="/register" className="inline-flex items-center justify-center gap-3 rounded-xl bg-white px-8 py-4 text-sm font-bold text-[#101a31] transition hover:-translate-y-1">Get Started Now <FaArrowRight /></Link>
              <Link href="/login" className="inline-flex items-center justify-center rounded-xl border border-white/25 px-8 py-4 text-sm font-semibold text-white transition hover:bg-white/10">Already have an account? Login</Link>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="px-5 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-16 max-w-xl text-center">
            <span className="text-xs font-bold uppercase tracking-[.25em] text-blue-400">Simple Pricing</span>
            <h2 className="mt-5 text-3xl font-bold sm:text-5xl">Plans that grow<br />with <span className="gradient-text">your business.</span></h2>
            <p className="mt-5 text-sm leading-7 text-slate-400">Choose the right plan for your business and get the tools you need to succeed.</p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {plans.map((plan) => (
              <div key={plan.name} className={`relative rounded-2xl border p-8 ${plan.popular ? "border-blue-500/60 bg-blue-500/[0.07] shadow-[0_0_50px_rgba(59,130,246,.1)]" : "border-white/10 bg-white/[0.025]"}`}>
                {plan.popular && <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-blue-600 px-4 py-1.5 text-[10px] font-bold uppercase tracking-wider">Most Popular</span>}
                <h3 className="text-xl font-bold">{plan.name}</h3>
                <p className="mt-3 min-h-10 text-sm leading-6 text-slate-400">{plan.description}</p>
                <div className="my-7 flex items-end gap-1">
                  <span className="text-4xl font-black">₹{plan.price}</span>
                  <span className="pb-1 text-sm text-slate-400">/ month</span>
                </div>
                <Link href="/register" className={`block rounded-xl py-3.5 text-center text-sm font-bold transition hover:-translate-y-0.5 ${plan.popular ? "bg-blue-600 hover:bg-blue-500" : "border border-white/15 hover:bg-white/10"}`}>Choose Plan</Link>
                <div className="my-7 border-t border-white/10" />
                <p className="mb-5 text-xs font-bold uppercase tracking-widest text-slate-400">What's included</p>
                <div className="space-y-4">
                  {plan.features.map((item) => (
                    <div key={item} className="flex items-center gap-3 text-sm text-slate-300">
                      <FaCheck className="shrink-0 text-emerald-400" size={12} /> {item}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-slate-500">Illustrative pricing — adjust according to your actual subscription plans.</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-y border-white/[0.06] bg-[#0d1424] px-5 py-24 lg:py-28">
        <div className="mx-auto max-w-3xl">
          <div className="mb-14 text-center">
            <span className="text-xs font-bold uppercase tracking-[.25em] text-blue-400">FAQ</span>
            <h2 className="mt-5 text-3xl font-bold sm:text-5xl">Got questions?</h2>
            <p className="mt-4 text-sm text-slate-400">Everything you need to know about TracklyCRM.</p>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div key={faq.q} className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.025]">
                <button onClick={() => setActiveFaq(activeFaq === index ? -1 : index)} className="flex w-full items-center justify-between gap-4 p-5 text-left">
                  <span className="text-sm font-semibold">{faq.q}</span>
                  <FaChevronDown className={`shrink-0 text-slate-400 transition-transform ${activeFaq === index ? "rotate-180 text-blue-400" : ""}`} size={13} />
                </button>
                {activeFaq === index && <div className="px-5 pb-5 text-sm leading-7 text-slate-400">{faq.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-5 pb-8 pt-16">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-4">
            <div className="lg:col-span-2">
              <Link href="/" className="inline-flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600"><FaBullseye size={20} /></div>
                <span className="text-xl font-extrabold">Trackly<span className="text-blue-400">CRM</span></span>
              </Link>
              <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">A smarter way to manage your leads, organize your team, and accelerate business growth.</p>
              <div className="mt-6 flex gap-3">
                {[FaFacebookF, FaInstagram, FaLinkedinIn, FaXTwitter].map((Icon, i) => (
                  <a key={i} href="#" aria-label="Social media" className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-slate-400 transition hover:border-blue-400 hover:text-blue-400"><Icon size={13} /></a>
                ))}
              </div>
            </div>
            <div>
              <h4 className="mb-5 text-sm font-bold">Quick Links</h4>
              <div className="space-y-4 text-sm text-slate-400">
                {navLinks.map(([name, href]) => <a key={name} href={href} className="block transition hover:text-white">{name}</a>)}
              </div>
            </div>
            <div>
              <h4 className="mb-5 text-sm font-bold">Account</h4>
              <div className="space-y-4 text-sm text-slate-400">
                <Link href="/login" className="block transition hover:text-white">Login</Link>
                <Link href="/register" className="block transition hover:text-white">Create Account</Link>
                <a href="#features" className="block transition hover:text-white">Features</a>
                <a href="#pricing" className="block transition hover:text-white">Pricing</a>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-center justify-between gap-4 pt-7 text-xs text-slate-500 sm:flex-row">
            <p>© {new Date().getFullYear()} TracklyCRM. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
