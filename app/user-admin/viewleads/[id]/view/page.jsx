"use client"
import { base_url } from '@/components/utils'
import axios from 'axios'
import { useParams, useRouter } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import {
  FiUser, FiMail, FiPhone, FiCalendar, FiMapPin, FiBriefcase, FiGlobe,
  FiMessageSquare, FiDollarSign, FiHash, FiTag, FiCopy, FiCheck,
  FiArrowLeft, FiClock, FiUserCheck, FiAlertCircle, FiRefreshCw,
  FiPhoneCall, FiSend, FiFileText,
} from 'react-icons/fi'

/* ---------- helpers ---------- */

// Pick an icon from the field name. Add more rows as your forms grow.
const ICON_RULES = [
  [/name/i, FiUser],
  [/mail/i, FiMail],
  [/phone|mobile|contact|whatsapp/i, FiPhone],
  [/date|dob|birth|day|month|year/i, FiCalendar],
  [/city|address|location|state|country|pin|zip/i, FiMapPin],
  [/company|business|organi|job|designation|profession/i, FiBriefcase],
  [/website|url|link|site/i, FiGlobe],
  [/message|note|comment|query|description|remark|requirement/i, FiMessageSquare],
  [/budget|price|amount|salary|revenue|fee/i, FiDollarSign],
  [/source|campaign|service|course|category|type|interest/i, FiTag],
]

const getIcon = (key) => {
  const hit = ICON_RULES.find(([re]) => re.test(key))
  return hit ? hit[1] : FiHash
}

const isEmail = (k) => /mail/i.test(k)
const isPhone = (k) => /phone|mobile|contact|whatsapp/i.test(k)
const isEmpty = (v) => v === null || v === undefined || String(v).trim() === ''

const formatDate = (d) =>
  d
    ? new Date(d).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })
    : null

const initials = (name = '') =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('') || '?'

// digits only, with India country code for WhatsApp links
const waNumber = (phone = '') => {
  const digits = String(phone).replace(/\D/g, '').replace(/^0+/, '')
  return digits.length === 10 ? `91${digits}` : digits
}

const STATUS_STYLES = {
  new: 'bg-blue-50 text-blue-700 ring-blue-200',
  contacted: 'bg-amber-50 text-amber-700 ring-amber-200',
  interested: 'bg-violet-50 text-violet-700 ring-violet-200',
  converted: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  closed: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  lost: 'bg-rose-50 text-rose-700 ring-rose-200',
}
const statusStyle = (s) =>
  STATUS_STYLES[String(s || '').toLowerCase()] || 'bg-slate-100 text-slate-700 ring-slate-200'

/* ---------- small pieces ---------- */

const CopyButton = ({ text, id, copied, onCopy }) => (
  <button
    type="button"
    onClick={() => onCopy(id, text)}
    aria-label="Copy value"
    className="rounded-md p-1.5 text-slate-400 opacity-0 transition hover:bg-slate-200 hover:text-slate-700 focus:opacity-100 group-hover:opacity-100"
  >
    {copied === id ? <FiCheck className="text-emerald-600" /> : <FiCopy />}
  </button>
)

const FieldItem = ({ label, value, copied, onCopy }) => {
  const Icon = getIcon(label)
  const empty = isEmpty(value)

  let content = <span className="break-words">{String(value)}</span>
  if (!empty && isEmail(label)) {
    content = (
      <a href={`mailto:${value}`} className="break-all text-indigo-600 hover:underline">
        {value}
      </a>
    )
  } else if (!empty && isPhone(label)) {
    content = (
      <a href={`tel:${value}`} className="text-indigo-600 hover:underline">
        {value}
      </a>
    )
  }

  return (
    <div className="group flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/60 p-4">
      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-slate-500 ring-1 ring-slate-200">
        <Icon size={16} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-medium text-slate-500">{label}</p>
        <p className={`mt-0.5 text-sm font-medium ${empty ? 'italic text-slate-400' : 'text-slate-900'}`}>
          {empty ? 'Not provided' : content}
        </p>
      </div>
      {!empty && <CopyButton id={label} text={String(value)} copied={copied} onCopy={onCopy} />}
    </div>
  )
}

const InfoRow = ({ icon: Icon, label, value }) => (
  <div className="flex items-start gap-3">
    <Icon className="mt-0.5 shrink-0 text-slate-400" size={16} />
    <div className="min-w-0">
      <p className="text-xs text-slate-500">{label}</p>
      <p className={`text-sm font-medium ${value ? 'text-slate-900' : 'text-slate-400'}`}>
        {value || 'Not scheduled'}
      </p>
    </div>
  </div>
)

const Skeleton = () => (
  <div className="mx-auto max-w-5xl animate-pulse space-y-6 p-4 sm:p-6">
    <div className="h-5 w-20 rounded bg-slate-200" />
    <div className="flex items-center gap-4">
      <div className="h-16 w-16 rounded-full bg-slate-200" />
      <div className="space-y-2">
        <div className="h-6 w-48 rounded bg-slate-200" />
        <div className="h-4 w-24 rounded bg-slate-200" />
      </div>
    </div>
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="h-72 rounded-2xl bg-slate-200 lg:col-span-2" />
      <div className="h-72 rounded-2xl bg-slate-200" />
    </div>
  </div>
)

/* ---------- page ---------- */

const LeadDetailPage = () => {
  const { id } = useParams()
  const router = useRouter()

  const [lead, setLead] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(null)

  const fetchData = async () => {
    try {
      setLoading(true)
      setError('')
      const response = await axios.get(`${base_url}/leads/getlead/${id}?apitype=view`)
      setLead(response.data.lead)
    } catch (err) {
      setError(err?.response?.data?.message || 'Could not load this lead. Check your connection and try again.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (id) fetchData()
  }, [id])

  const handleCopy = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(key)
      setTimeout(() => setCopied(null), 1500)
    } catch {
      /* clipboard blocked: ignore */
    }
  }

  if (loading) return <Skeleton />

  if (error || !lead) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center gap-3 p-10 text-center">
        <FiAlertCircle className="text-rose-500" size={36} />
        <h2 className="text-lg font-semibold text-slate-900">Lead not found</h2>
        <p className="text-sm text-slate-600">{error || 'This lead may have been deleted.'}</p>
        <div className="mt-2 flex gap-2">
          <button
            onClick={() => router.back()}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Go back
          </button>
          <button
            onClick={fetchData}
            className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            <FiRefreshCw size={14} /> Try again
          </button>
        </div>
      </div>
    )
  }

  // Dynamic fields: whatever keys the admin created in the form
  const fields = Object.entries(lead.fields || {})

  const nameEntry = fields.find(([k, v]) => /name/i.test(k) && !isEmpty(v))
  const emailEntry = fields.find(([k, v]) => isEmail(k) && !isEmpty(v))
  const phoneEntry = fields.find(([k, v]) => isPhone(k) && !isEmpty(v))

  const title = nameEntry?.[1] || fields.find(([, v]) => !isEmpty(v))?.[1] || 'Unnamed lead'
  const status = lead.status || 'new'

  return (
    <div className="mx-auto max-w-5xl space-y-6 p-4 sm:p-6">
      {/* back */}
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900"
      >
        <FiArrowLeft /> Back to leads
      </button>

      {/* header */}
      <div className="flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-xl font-semibold text-white">
            {initials(String(title))}
          </div>
          <div className="min-w-0">
            <h1 className="truncate text-2xl font-semibold capitalize text-slate-900">{String(title)}</h1>
            <div className="mt-1.5 flex flex-wrap items-center gap-2">
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ring-1 ring-inset ${statusStyle(status)}`}
              >
                {status}
              </span>
              <span className="text-xs text-slate-500">Added {formatDate(lead.createdAt)}</span>
            </div>
          </div>
        </div>

        {/* quick actions only show when the lead actually has that field */}
        <div className="flex flex-wrap gap-2">
          {phoneEntry && (
            <a
              href={`tel:${phoneEntry[1]}`}
              className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
            >
              <FiPhoneCall size={15} /> Call
            </a>
          )}
          {phoneEntry && (
            <a
              href={`https://wa.me/${waNumber(phoneEntry[1])}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              <FiSend size={15} /> WhatsApp
            </a>
          )}
          {emailEntry && (
            <a
              href={`mailto:${emailEntry[1]}`}
              className="flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              <FiMail size={15} /> Email
            </a>
          )}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* dynamic fields */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 lg:col-span-2">
          <div className="mb-4 flex items-center gap-2">
            <FiFileText className="text-slate-400" />
            <h2 className="text-base font-semibold text-slate-900">Lead details</h2>
            <span className="ml-auto text-xs text-slate-500">{fields.length} fields</span>
          </div>

          {fields.length === 0 ? (
            <p className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">
              This lead has no form data.
            </p>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {fields.map(([key, value]) => (
                <FieldItem key={key} label={key} value={value} copied={copied} onCopy={handleCopy} />
              ))}
            </div>
          )}
        </section>

        {/* follow-up and meta */}
        <aside className="space-y-6">
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="mb-4 text-base font-semibold text-slate-900">Follow-ups</h2>
            <div className="space-y-4">
              <InfoRow icon={FiClock} label="Last follow-up" value={formatDate(lead.lastFollowup)} />
              <InfoRow icon={FiCalendar} label="Next follow-up" value={formatDate(lead.nextFollowup)} />
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="mb-4 text-base font-semibold text-slate-900">Record info</h2>
            <div className="space-y-4">
              <InfoRow icon={FiUserCheck} label="Created by" value={lead.createby?.name} />
              <InfoRow icon={FiCalendar} label="Created" value={formatDate(lead.createdAt)} />
              <InfoRow icon={FiClock} label="Last updated" value={formatDate(lead.updatedAt)} />
            </div>
          </section>
        </aside>
      </div>
    </div>
  )
}

export default LeadDetailPage