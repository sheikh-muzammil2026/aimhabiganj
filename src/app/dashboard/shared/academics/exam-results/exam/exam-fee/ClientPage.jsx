"use client";

import { serverRequest } from "@/lib/serverActionClient";
import React, { useState, useEffect } from "react";
import { authClient } from "@/lib/auth-client";
import { useLanguage } from "@/context/LanguageContext";
import { toLocalizedDigits } from "@/lib/studentUtils";

export default function ExamFeePage() {
    const { t, language, dir } = useLanguage();
    const ld = (v) => toLocalizedDigits(v, language);
    const { data: session, isPending: sessionPending } = authClient.useSession();
    
    const [studentId, setStudentId] = useState("");
    const [feeData, setFeeData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [paying, setPaying] = useState(false);
    const [error, setError] = useState("");
    const [inputId, setInputId] = useState("");
    const [showIdInput, setShowIdInput] = useState(false);

    // ১. সেশন থেকে ইমেইল অনুযায়ী স্টুডেন্ট ডাটা খোঁজা
    useEffect(() => {
        if (sessionPending) return;
        
        const fetchStudentInfo = async () => {
            try {
                setLoading(true);
                setError("");
                
                const email = session?.user?.email;
                if (!email) {
                    setStudentId("04337");
                    setInputId("04337");
                    return;
                }
                
                const res = await serverRequest(`${process.env.NEXT_PUBLIC_SERVER_API}/api/student/info?email=${encodeURIComponent(email)}`);
                const result = await res.json();
                
                if (result.success && result.data) {
                    const id = result.data.studentId || String(result.data._id);
                    setStudentId(id);
                    setInputId(id);
                } else {
                    setStudentId("04337");
                    setInputId("04337");
                }
            } catch (err) {
                console.error("Error fetching student profile:", err);
                setStudentId("04337");
                setInputId("04337");
            } finally {
                setLoading(false);
            }
        };

        fetchStudentInfo();
    }, [session, sessionPending]);

    // ২. ফি তথ্য লোড করা
    const fetchFeeData = async () => {
        if (!studentId) return;
        try {
            setLoading(true);
            setError("");
            
            const res = await serverRequest(`${process.env.NEXT_PUBLIC_SERVER_API}/api/student/fees?studentId=${studentId}`);
            const result = await res.json();
            
            if (result.success) {
                setFeeData(result.data);
            } else {
                setError(result.message || t("examResults.examFee.feeNotFound"));
            }
        } catch (err) {
            console.error("Error fetching fees:", err);
            setError(t("examResults.common.serverConnectionError"));
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchFeeData();
    }, [studentId]);

    // ৩. পেমেন্ট সম্পন্ন করার রিকোয়েস্ট (সিমুলেশন)
    const handlePayment = async (method) => {
        if (!studentId) return;
        try {
            setPaying(true);
            setError("");
            
            const res = await serverRequest(`${process.env.NEXT_PUBLIC_SERVER_API}/api/student/pay-fee`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ studentId, paymentMethod: method }),
            });
            const result = await res.json();
            
            if (result.success) {
                // পেমেন্ট সফল হলে ফি ডাটা আবার ফেচ করা হবে
                await fetchFeeData();
            } else {
                setError(result.message || t("examResults.examFee.payError"));
            }
        } catch (err) {
            console.error("Payment error:", err);
            setError(t("examResults.examFee.payServerError"));
        } finally {
            setPaying(false);
        }
    };

    const handleIdChangeSubmit = (e) => {
        e.preventDefault();
        if (inputId.trim()) {
            setStudentId(inputId.trim());
            setShowIdInput(false);
        }
    };

    const localeCode = language === "ar" ? "ar-SA" : language === "en" ? "en-US" : "bn-BD";

    return (
        <div dir={dir} className="exam-result-page min-h-screen py-6 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-surface-dark text-slate-800 dark:text-text-body transition-colors">
            <div className="max-w-4xl mx-auto space-y-6">
                
                {/* টপ কার্ড: প্রোফাইল সামারি এবং স্টুডেন্ট আইডি চেঞ্জার */}
                <div className="exam-result-card bg-white dark:bg-surface-card rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-border-soft flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-2">
                            <span className="text-2xl">💰</span>
                            <h1 className="text-xl sm:text-2xl font-black text-primary-dark dark:text-accent-soft">{t("examResults.examFee.title")}</h1>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-text-muted mt-1">
                            {t("examResults.examFee.subtitle")}
                        </p>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                        <div className="flex items-center gap-3">
                            <div className="text-end">
                                <span className="block text-[10px] uppercase font-bold text-slate-400 dark:text-text-muted">{t("examResults.examFee.examineeId")}</span>
                                <span className="font-mono text-sm font-bold text-primary dark:text-accent-soft bg-surface-tint dark:bg-surface-subtle px-2 py-0.5 rounded-md border border-border-soft">
                                    {studentId ? ld(studentId) : t("examResults.common.na")}
                                </span>
                            </div>
                            <button
                                onClick={() => setShowIdInput(!showIdInput)}
                                className="text-xs font-bold text-primary dark:text-accent-soft hover:text-primary-dark bg-surface-tint dark:bg-surface-subtle hover:bg-surface-tint/80 px-3 py-1.5 rounded-lg border border-border-soft transition-colors cursor-pointer"
                            >
                                {t("examResults.examFee.changeId")}
                            </button>
                        </div>

                        {showIdInput && (
                            <form onSubmit={handleIdChangeSubmit} className="flex gap-2 mt-2 w-full max-w-xs animate-fadeIn">
                                <input
                                    type="text"
                                    value={inputId}
                                    onChange={(e) => setInputId(e.target.value)}
                                    placeholder={t("examResults.examFee.enterStudentId")}
                                    className="exam-result-input flex-1 text-xs border border-slate-300 dark:border-border-soft bg-white dark:bg-surface-subtle text-slate-800 dark:text-text-body rounded-lg px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-accent"
                                    required
                                />
                                <button
                                    type="submit"
                                    className="bg-primary dark:bg-accent text-white font-bold text-xs px-3 py-1.5 rounded-lg hover:bg-primary-hover transition-colors cursor-pointer"
                                >
                                    {t("examResults.common.confirm")}
                                </button>
                            </form>
                        )}
                    </div>
                </div>

                {/* মেইন কনটেন্ট এরিয়া */}
                {loading ? (
                    <div className="exam-result-card flex flex-col items-center justify-center py-20 bg-white dark:bg-surface-card rounded-2xl border border-slate-200 dark:border-border-soft shadow-xs">
                        <div className="animate-spin rounded-full h-10 w-10 border-4 border-primary dark:border-accent border-t-transparent mb-4"></div>
                        <p className="text-sm font-medium text-slate-600 dark:text-text-muted">{t("examResults.examFee.loadingFee")}</p>
                    </div>
                ) : error ? (
                    <div className="bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 text-red-700 dark:text-red-300 rounded-2xl p-6 text-center shadow-xs">
                        <span className="text-3xl">⚠️</span>
                        <h3 className="font-bold text-base mt-2">{t("examResults.common.errorOccurred")}</h3>
                        <p className="text-xs text-red-600 dark:text-red-400 mt-1">{error}</p>
                        <button
                            onClick={fetchFeeData}
                            className="mt-4 bg-red-600 text-white text-xs font-bold px-4 py-2 rounded-xl hover:bg-red-700 transition-colors cursor-pointer"
                        >
                            {t("examResults.common.retry")}
                        </button>
                    </div>
                ) : !feeData ? (
                    <div className="exam-result-card bg-white dark:bg-surface-card rounded-2xl p-12 text-center border border-slate-200 dark:border-border-soft shadow-xs">
                        <span className="text-5xl block mb-4">💳</span>
                        <h3 className="font-black text-lg text-primary-dark dark:text-accent-soft">{t("examResults.examFee.noFeeInfo")}</h3>
                        <p className="text-xs text-slate-500 dark:text-text-muted mt-1 max-w-md mx-auto">
                            {t("examResults.examFee.noFeeDesc")}
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        
                        {/* বাম ও মধ্য পাশ: ফি বিবরণী কার্ড */}
                        <div className="exam-result-card bg-white dark:bg-surface-card rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-border-soft md:col-span-2 space-y-6">
                            <h2 className="text-lg font-black text-primary-dark dark:text-accent-soft flex items-center gap-2 border-b border-slate-200 dark:border-border-soft pb-3">
                                <span>📄</span> {t("examResults.examFee.receiptTitle")}
                            </h2>

                            <div className="space-y-4">
                                <div className="flex justify-between items-center text-sm py-2 border-b border-slate-100 dark:border-border-soft/60">
                                    <span className="text-slate-500 dark:text-text-muted font-medium">{t("examResults.examFee.description")}</span>
                                    <span className="text-slate-900 dark:text-text-body font-bold">{t("examResults.examFee.admitCardFee")}</span>
                                </div>
                                <div className="flex justify-between items-center text-sm py-2 border-b border-slate-100 dark:border-border-soft/60">
                                    <span className="text-slate-500 dark:text-text-muted font-medium">{t("examResults.common.sessionYear")}</span>
                                    <span className="text-slate-950 dark:text-text-body font-bold font-mono">{ld("2026")}</span>
                                </div>
                                <div className="flex justify-between items-center text-sm py-2 border-b border-slate-100 dark:border-border-soft/60">
                                    <span className="text-slate-500 dark:text-text-muted font-medium">{t("examResults.examFee.dueDate")}</span>
                                    <span className="font-bold text-rose-600 dark:text-rose-400">{new Date("2026-08-10").toLocaleDateString(localeCode, { day: "numeric", month: "long", year: "numeric" })}</span>
                                </div>
                                <div className="flex justify-between items-center text-sm py-2 border-b border-slate-100 dark:border-border-soft/60">
                                    <span className="text-slate-500 dark:text-text-muted font-medium">{t("examResults.examFee.billStatus")}</span>
                                    <span>
                                        {feeData.status === "PAID" ? (
                                            <span className="bg-emerald-100 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 text-xs font-extrabold px-3 py-1 rounded-full border border-emerald-200 dark:border-emerald-800">
                                                {t("examResults.examFee.paid")}
                                            </span>
                                        ) : (
                                            <span className="bg-amber-100 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 text-xs font-extrabold px-3 py-1 rounded-full border border-amber-200 dark:border-amber-700">
                                                {t("examResults.examFee.unpaid")}
                                            </span>
                                        )}
                                    </span>
                                </div>
                                <div className="flex justify-between items-center text-base py-3 bg-surface-tint/60 dark:bg-surface-subtle px-4 rounded-xl font-black border border-border-soft/60">
                                    <span className="text-primary-dark dark:text-accent-soft">{t("examResults.examFee.totalPayable")}</span>
                                    <span className="text-primary dark:text-accent-soft font-mono text-lg">৳ {ld(feeData.amount || 1500)}</span>
                                </div>
                            </div>
                        </div>

                        {/* ডান পাশ: পেমেন্ট অ্যাকশন বা কনফার্মেশন */}
                        <div className="exam-result-card bg-white dark:bg-surface-card rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-border-soft flex flex-col justify-center">
                            {feeData.status === "PAID" ? (
                                <div className="text-center space-y-4 animate-scaleUp">
                                    <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 flex items-center justify-center mx-auto text-3xl shadow-inner border border-emerald-200 dark:border-emerald-800">
                                        ✓
                                    </div>
                                    <div>
                                        <h3 className="font-black text-primary-dark dark:text-accent-soft text-base">{t("examResults.examFee.paymentSuccess")}</h3>
                                        <p className="text-[11px] text-slate-500 dark:text-text-muted mt-1">
                                            {t("examResults.examFee.transactionSaved")}
                                        </p>
                                    </div>
                                    <div className="bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-800 p-4 rounded-xl text-start space-y-2.5">
                                        <div>
                                            <span className="block text-[9px] uppercase font-bold text-emerald-700/80 dark:text-emerald-400">{t("examResults.examFee.paymentMethod")}</span>
                                            <span className="text-xs font-extrabold text-emerald-900 dark:text-emerald-200">{feeData.paymentMethod || "bKash"}</span>
                                        </div>
                                        <div>
                                            <span className="block text-[9px] uppercase font-bold text-emerald-700/80 dark:text-emerald-400">{t("examResults.examFee.transactionId")}</span>
                                            <span className="text-xs font-mono font-bold text-slate-900 dark:text-text-body tracking-wider bg-white dark:bg-surface-subtle px-2 py-0.5 rounded border border-slate-200 dark:border-border-soft">
                                                {feeData.transactionId || "TXN000000"}
                                            </span>
                                        </div>
                                        {feeData.paidAt && (
                                            <div>
                                                <span className="block text-[9px] uppercase font-bold text-emerald-700/80 dark:text-emerald-400">{t("examResults.examFee.dateTime")}</span>
                                                <span className="text-[11px] text-slate-700 dark:text-text-muted font-medium">
                                                    {new Date(feeData.paidAt).toLocaleString(localeCode)}
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                    <div className="pt-2 text-xs font-bold text-emerald-800 dark:text-emerald-400">
                                        {t("examResults.examFee.admitReady")}
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-6">
                                    <div>
                                        <h3 className="font-black text-primary-dark dark:text-accent-soft text-sm">{t("examResults.examFee.payFeeTitle")}</h3>
                                        <p className="text-[11px] text-slate-500 dark:text-text-muted mt-1">
                                            {t("examResults.examFee.chooseGateway")}
                                        </p>
                                    </div>

                                    {paying ? (
                                        <div className="text-center py-8">
                                            <div className="animate-spin rounded-full h-8 w-8 border-4 border-primary dark:border-accent border-t-transparent mx-auto mb-3"></div>
                                            <p className="text-xs font-bold text-slate-600 dark:text-text-muted">{t("examResults.examFee.processingPayment")}</p>
                                        </div>
                                    ) : (
                                        <div className="space-y-3">
                                            
                                            {/* bKash পেমেন্ট বোতাম */}
                                            <button
                                                onClick={() => handlePayment("bKash")}
                                                className="w-full flex items-center justify-between px-4 py-3 rounded-xl border border-pink-200 dark:border-pink-800 bg-pink-50 dark:bg-pink-950/40 hover:bg-pink-100/60 dark:hover:bg-pink-950/60 hover:-translate-y-0.5 text-pink-700 dark:text-pink-300 transition-all font-extrabold text-xs cursor-pointer"
                                            >
                                                <span className="flex items-center gap-2">
                                                    <span className="text-lg">📱</span> {t("examResults.examFee.bkash")}
                                                </span>
                                                <span>৳ {ld(feeData.amount || 1500)}</span>
                                            </button>

                                            {/* Nagad পেমেন্ট বোতাম */}
                                            <button
                                                onClick={() => handlePayment("Nagad")}
                                                className="w-full flex items-center justify-between px-4 py-3 rounded-xl border border-orange-200 dark:border-orange-800 bg-orange-50 dark:bg-orange-950/40 hover:bg-orange-100/60 dark:hover:bg-orange-950/60 hover:-translate-y-0.5 text-orange-700 dark:text-orange-300 transition-all font-extrabold text-xs cursor-pointer"
                                            >
                                                <span className="flex items-center gap-2">
                                                    <span className="text-lg">📱</span> {t("examResults.examFee.nagad")}
                                                </span>
                                                <span>৳ {ld(feeData.amount || 1500)}</span>
                                            </button>

                                            {/* Bank পেমেন্ট বোতাম */}
                                            <button
                                                onClick={() => handlePayment("Bank")}
                                                className="w-full flex items-center justify-between px-4 py-3 rounded-xl border border-sky-200 dark:border-sky-800 bg-sky-50 dark:bg-sky-950/40 hover:bg-sky-100/60 dark:hover:bg-sky-950/60 hover:-translate-y-0.5 text-sky-700 dark:text-sky-300 transition-all font-extrabold text-xs cursor-pointer"
                                            >
                                                <span className="flex items-center gap-2">
                                                    <span className="text-lg">🏛️</span> {t("examResults.examFee.bank")}
                                                </span>
                                                <span>৳ {ld(feeData.amount || 1500)}</span>
                                            </button>

                                        </div>
                                    )}
                                    
                                    <div className="text-[10px] text-slate-400 dark:text-text-muted text-center leading-relaxed">
                                        * {t("examResults.examFee.autoUnlockNote")}
                                    </div>
                                </div>
                            )}
                        </div>

                    </div>
                )}
                
            </div>
        </div>
    );
}
