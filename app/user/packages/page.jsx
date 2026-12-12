"use client"
import { base_url } from '@/components/utils'
import axios from 'axios'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { FiAlertCircle, FiCheck, FiCheckCircle, FiCreditCard, FiLoader, FiPackage, FiPlus, FiX } from 'react-icons/fi'

const MONTHS = [1, 2, 4, 6, 12]
const RECHARGE_URL = '/user/recharge' // change to '/recharge' if your route is spelled that way
const money = (n) => `₹${Number(n || 0).toLocaleString('en-IN')}`

const Modal = ({ onClose, children }) => (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-4 sm:items-center" onClick={onClose}>
        <div role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-6 text-slate-900 shadow-xl">
            <button onClick={onClose} aria-label="Close" className="absolute right-4 top-4 rounded-full p-1 text-slate-500 hover:bg-slate-100">
                <FiX size={20} />
            </button>
            {children}
        </div>
    </div>
)

const Row = ({ label, value, bold }) => (
    <div className={`flex justify-between py-1 ${bold ? 'font-semibold text-slate-900' : 'text-slate-600'}`}>
        <span>{label}</span><span>{value}</span>
    </div>
)

const Page = () => {
    const { User } = useSelector(state => state.user)
    const [allPackage, setAllPackage] = useState([])
    const [loading, setLoading] = useState(true)
    const [selected, setSelected] = useState(null)
    const [months, setMonths] = useState(1)
    const [view, setView] = useState('confirm') // confirm | low | success
    const [buying, setBuying] = useState(false)
    const [error, setError] = useState('')

    const wallet = Number(User?.wallet || 0)
    const total = selected ? selected.price * months : 0

    const fetchPackage = async () => {
        try {
            const { data } = await axios.get(`${base_url}/user/package/all`)
            setAllPackage(data.success ? data.allpackage : [])
        } catch {
            setAllPackage([])
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => { fetchPackage() }, [])

    const openBuy = (pkg) => {
        setSelected(pkg)
        setMonths(1)
        setView('confirm')
        setError('')
    }

    const close = () => { if (!buying) setSelected(null) }

    const handleBuy = async () => {
        if (wallet < total) return setView('low')
        setBuying(true)
        setError('')
        try {
            // Replace with your real buy API. The server must calculate the price itself.
            const { data } = await axios.post(`${base_url}/user/package/buy`,
                { userId: User?._id, packageId: selected._id, months },
                { withCredentials: true })
            if (data.success) setView('success') // also refetch the user here to update the wallet in Redux
            else setError(data.message || 'Purchase failed. Please try again.')
        } catch (err) {
            setError(err.response?.data?.message || 'Purchase failed. Please try again.')
        } finally {
            setBuying(false)
        }
    }

    return (
        <div className="min-h-screen bg-slate-50 p-4 text-slate-900 sm:p-8">
          <div className="mx-auto max-w-5xl">
            <section className="flex flex-col gap-6 rounded-3xl bg-slate-900 p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
                <div>
                    <p className="flex items-center gap-2 text-slate-300"><FiCreditCard /> Wallet balance</p>
                    <p className="mt-2 text-4xl font-bold tabular-nums sm:text-5xl">{money(wallet)}</p>
                    <p className="mt-2 text-sm text-slate-400">
                        {User?.name ? `${User.name}, your ` : 'Your '}account is valid till{' '}
                        {User?.validity ? new Date(User.validity).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : 'not set'}
                    </p>
                </div>
                <Link href={RECHARGE_URL} className="flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-slate-950 hover:bg-emerald-400">
                    <FiPlus /> Recharge wallet
                </Link>
            </section>

            <h1 className="mt-10 text-2xl font-bold">Choose your package</h1>
            <p className="mb-6 mt-1 text-slate-500">Buy for 1, 2, 4, 6 or 12 months from your wallet.</p>

            {loading ? (
                <FiLoader className="mx-auto animate-spin" size={32} />
            ) : allPackage.length === 0 ? (
                <p className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-slate-500">No packages available right now.</p>
            ) : (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {allPackage.map((pkg) => (
                        <article key={pkg._id} className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white hover:shadow-lg">
                            <div className="h-2" style={{ backgroundColor: pkg.color }} />
                            <div className="flex flex-1 flex-col p-6">
                                <div className="flex items-center gap-3">
                                    <span className="rounded-xl p-3" style={{ backgroundColor: `${pkg.color}1a`, color: pkg.color }}>
                                        <FiPackage size={22} />
                                    </span>
                                    <h2 className="text-xl font-semibold capitalize">{pkg.title}</h2>
                                </div>
                                <p className="mt-5 text-4xl font-bold">
                                    {money(pkg.price)}<span className="text-sm font-normal text-slate-500"> / month</span>
                                </p>
                                <p className="mt-3 break-words text-sm text-slate-500">{pkg.des}</p>
                                <p className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-4 text-slate-700">
                                    <FiCheck style={{ color: pkg.color }} /> {pkg.fields} fields included
                                </p>
                                <div className="mt-auto pt-6">
                                    <p className={`mb-2 text-sm ${wallet >= pkg.price ? 'text-emerald-700' : 'text-amber-700'}`}>
                                        {wallet >= pkg.price ? 'Your balance covers 1 month' : `Add ${money(pkg.price - wallet)} to buy 1 month`}
                                    </p>
                                    <button onClick={() => openBuy(pkg)} style={{ backgroundColor: pkg.color }}
                                        className="w-full rounded-xl py-3 font-semibold text-white hover:brightness-90">
                                        Buy package
                                    </button>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            )}
          </div>

            {selected && (
                <Modal onClose={close}>
                    {view === 'confirm' && (
                        <>
                            <h3 className="mb-4 pr-8 text-lg font-bold capitalize">Buy {selected.title}</h3>
                            <p className="mb-2 text-sm text-slate-600">Select duration</p>
                            <div className="grid grid-cols-5 gap-2">
                                {MONTHS.map((m) => (
                                    <button key={m} onClick={() => { setMonths(m); setError('') }} aria-pressed={months === m}
                                        disabled={buying}
                                        style={months === m ? { backgroundColor: selected.color, borderColor: selected.color } : {}}
                                        className={`rounded-lg border py-2 text-sm font-semibold ${months === m ? 'text-white' : 'border-slate-200'}`}>
                                        {m} mo
                                    </button>
                                ))}
                            </div>
                            <div className="my-5 rounded-xl bg-slate-50 p-4 text-sm">
                                <Row label={`${money(selected.price)} × ${months} month${months > 1 ? 's' : ''}`} value={money(total)} bold />
                                <Row label="Wallet balance" value={money(wallet)} />
                                {wallet >= total && <Row label="Balance after purchase" value={money(wallet - total)} />}
                            </div>
                            {error && <p className="mb-3 text-sm text-red-600">{error}</p>}
                            <button onClick={handleBuy} disabled={buying} style={{ backgroundColor: selected.color }}
                                className="flex w-full items-center justify-center gap-2 rounded-xl py-3 font-semibold text-white disabled:opacity-60">
                                {buying && <FiLoader className="animate-spin" />}
                                {buying ? 'Processing…' : `Pay ${money(total)}`}
                            </button>
                        </>
                    )}

                    {view === 'low' && (
                        <div className="text-center">
                            <FiAlertCircle className="mx-auto text-red-500" size={48} />
                            <h3 className="mt-3 text-lg font-bold">Insufficient balance</h3>
                            <p className="mt-2 text-slate-600">
                                You need {money(total - wallet)} more to buy this package.
                            </p>
                            <Link href={RECHARGE_URL} className="mt-5 block rounded-xl bg-emerald-600 py-3 font-semibold text-white hover:bg-emerald-700">
                                Recharge wallet
                            </Link>
                            <button onClick={() => setView('confirm')} className="mt-3 text-sm text-slate-600 underline">
                                Change duration
                            </button>
                        </div>
                    )}

                    {view === 'success' && (
                        <div className="text-center">
                            <FiCheckCircle className="mx-auto text-emerald-500" size={48} />
                            <h3 className="mt-3 text-lg font-bold">Package purchased</h3>
                            <p className="mt-2 capitalize text-slate-600">{selected.title} for {months} month{months > 1 ? 's' : ''}</p>
                            <button onClick={close} className="mt-5 w-full rounded-xl bg-slate-900 py-3 font-semibold text-white">Done</button>
                        </div>
                    )}
                </Modal>
            )}
        </div>
    )
}

export default Page