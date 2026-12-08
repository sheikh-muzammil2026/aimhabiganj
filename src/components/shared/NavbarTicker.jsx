"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import siteConfig from "@/config/siteConfig";
import {
  Megaphone,
  ExternalLink,
  X,
  ChevronRight,
  Calendar,
  ArrowUpRight,
} from "lucide-react";

const TICKER_LABELS = {
  bn: {
    badge: "নোটিশ",
    allNotices: "সকল নোটিশ",
    modalBadge: "জরুরি নোটিশ বিবরণ",
    publishedOn: "প্রকাশের তারিখ:",
    fullMessage: "পূর্ণাঙ্গ বার্তা:",
    viewAttachment: "সংযুক্ত ফাইল দেখুন",
    goToBoard: "নোটিশ বোর্ডে যান",
    close: "বন্ধ করুন",
    fallbackTitle: "ভর্তি সংক্রান্ত জরুরি বিজ্ঞপ্তি",
    fallbackDesc:
      "নতুন শিক্ষাবর্ষে ভর্তি কার্যক্রম চলমান। বিস্তারিত জানতে যোগাযোগ করুন।",
    noDetails: "বিস্তারিত বিবরণের জন্য সংশ্লিষ্ট অফিসে যোগাযোগ করুন।",
  },
  en: {
    badge: "Notice",
    allNotices: "All Notices",
    modalBadge: "Official Notice Details",
    publishedOn: "Published on:",
    fullMessage: "Full Announcement:",
    viewAttachment: "View Attachment",
    goToBoard: "Visit Notice Board",
    close: "Close",
    fallbackTitle: "Important Admission Announcement",
    fallbackDesc:
      "Admissions are open for the new academic session. Contact us for details.",
    noDetails: "Please contact the institutional office for further details.",
  },
  ar: {
    badge: "إعلان",
    allNotices: "جميع الإعلانات",
    modalBadge: "تفاصيل الإعلان الرسمي",
    publishedOn: "تاريخ النشر:",
    fullMessage: "نص الإعلان الكامل:",
    viewAttachment: "عرض المرفق",
    goToBoard: "الانتقال إلى لوحة الإعلانات",
    close: "إغلاق",
    fallbackTitle: "إعلان هام بخصوص القبول",
    fallbackDesc:
      "باب القبول والتسجيل مفتوح للعام الدراسي الجديد. تواصل معنا لمزيد من التفاصيل.",
    noDetails: "يرجى التواصل مع إدارة المؤسسة لمزيد من التفاصيل.",
  },
};

export default function NavbarTicker({ initialTickerNotices = [] }) {
  const { language = "bn" } = useLanguage?.() || {};
  const isArabic = language === "ar";
  const labels = TICKER_LABELS[language] || TICKER_LABELS.bn;

  const [selectedNotice, setSelectedNotice] = useState(null);

  // Close modal on Escape key
  useEffect(() => {
    if (!selectedNotice) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedNotice(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedNotice]);

  const items =
    Array.isArray(initialTickerNotices) && initialTickerNotices.length > 0
      ? initialTickerNotices
      : [
        {
          _id: "default-1",
          title: labels.fallbackTitle,
          description:
            siteConfig?.admissionConfig?.urgentNoticeBn ||
            labels.fallbackDesc,
        },
      ];

  const totalTextLength = items.reduce(
    (acc, n) => acc + (n.description || n.title || "").length,
    0
  );
  const dynamicDuration = Math.max(
    16,
    Math.min(28, Math.round(totalTextLength * 0.08) + 12)
  );

  const formatDate = (dateValue) => {
    if (!dateValue) return "";
    const locale =
      language === "bn" ? "bn-BD" : language === "ar" ? "ar-SA" : "en-GB";
    return new Date(dateValue).toLocaleDateString(locale, {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <>
      {/* Sleek Notice Ticker Strip */}
      <div
        dir={isArabic ? "rtl" : "ltr"}
        className="relative z-10 flex w-full items-center overflow-hidden rounded-xl border border-border-soft/80 bg-surface-tint/95 px-2.5 py-1.5 sm:px-3.5 text-primary shadow-2xs backdrop-blur-md print:hidden"
      >
        <div className="flex w-full items-center gap-2.5 sm:gap-3">
          {/* Left Live Notice Badge */}
          <div className="z-10 flex shrink-0 items-center gap-1.5 rounded-lg bg-primary px-2.5 py-1 text-[11px] sm:text-xs font-bold tracking-wide text-white shadow-2xs select-none">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-300 opacity-85" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-300" />
            </span>
            <Megaphone className="h-3.5 w-3.5 text-amber-300" />
            <span className="whitespace-nowrap">{labels.badge}</span>
          </div>

          {/* Scrolling Marquee Track */}
          <div className="group relative flex flex-1 items-center overflow-hidden select-none">
            {/* Soft Left & Right Edge Fades */}
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 bg-gradient-to-r from-surface-tint to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 bg-gradient-to-l from-surface-tint to-transparent" />

            <div
              style={{ animationDuration: `${dynamicDuration}s` }}
              className="animate-ticker flex items-center gap-8 py-0.5 text-xs sm:text-[13px] font-medium group-hover:[animation-play-state:paused] hover:[animation-play-state:paused]"
            >
              {items.map((notice, idx) => (
                <span
                  key={notice._id || idx}
                  className="inline-flex items-center gap-3"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedNotice(notice)}
                    className="inline-flex items-center gap-2 text-start font-semibold text-primary hover:text-accent transition-colors cursor-pointer focus:outline-none"
                  >
                    <span className="h-1.5 w-1.5 rotate-45 bg-amber-500 shrink-0" />
                    <span>{notice.description || notice.title}</span>

                    {notice.publishDate && (
                      <span className="inline-flex items-center gap-1 rounded-md border border-border-soft bg-surface-card px-2 py-0.5 text-[10.5px] font-semibold text-text-muted whitespace-nowrap">
                        <Calendar className="h-3 w-3 text-accent" />
                        <span>{formatDate(notice.publishDate)}</span>
                      </span>
                    )}
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Right "All Notices" Button */}
          <div className="z-10 hidden shrink-0 sm:block">
            <Link
              href="/notices"
              className="inline-flex items-center gap-1 rounded-lg border border-border-soft bg-surface-card px-2.5 py-1 text-[11px] font-bold text-primary hover:border-accent hover:bg-accent hover:text-white transition-all duration-200 whitespace-nowrap shadow-2xs group"
            >
              <span>{labels.allNotices}</span>
              <ChevronRight
                className={`h-3.5 w-3.5 text-accent group-hover:text-white transition-transform ${isArabic
                    ? "rotate-180 group-hover:-translate-x-0.5"
                    : "group-hover:translate-x-0.5"
                  }`}
              />
            </Link>
          </div>
        </div>
      </div>

      {/* Notice Details Modal */}
      {selectedNotice && (
        <div
          dir={isArabic ? "rtl" : "ltr"}
          role="dialog"
          aria-modal="true"
          aria-labelledby="ticker-notice-modal-title"
          onClick={() => setSelectedNotice(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-border-soft bg-surface-card shadow-2xl"
          >
            {/* Top Brand Accent Bar */}
            <div className="h-1.5 w-full bg-gradient-to-r from-primary via-amber-400 to-accent" />

            <div className="p-5 sm:p-6 space-y-4">
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedNotice(null)}
                aria-label={labels.close}
                className={`absolute top-4 ${isArabic ? "left-4" : "right-4"
                  } rounded-full p-1.5 text-text-muted hover:bg-surface-tint hover:text-primary transition-colors cursor-pointer`}
              >
                <X className="h-5 w-5" />
              </button>

              {/* Modal Header Tag */}
              <div className="inline-flex items-center gap-2 rounded-full border border-border-soft bg-surface-tint px-3 py-1 text-xs font-bold text-primary">
                <Megaphone className="h-3.5 w-3.5 text-accent" />
                <span>{labels.modalBadge}</span>
              </div>

              {/* Notice Title */}
              <h3
                id="ticker-notice-modal-title"
                className="border-b border-border-soft/50 pb-3 text-base sm:text-lg font-extrabold leading-snug text-primary"
              >
                {selectedNotice.title}
              </h3>

              {/* Publish Date */}
              {selectedNotice.publishDate && (
                <p className="flex items-center gap-1.5 text-xs text-text-muted">
                  <Calendar className="h-3.5 w-3.5 text-accent" />
                  <span>{labels.publishedOn}</span>
                  <strong className="text-primary">
                    {formatDate(selectedNotice.publishDate)}
                  </strong>
                </p>
              )}

              {/* Full Message Body */}
              <div className="max-h-60 overflow-y-auto rounded-xl border border-border-soft bg-surface-tint p-4 text-sm leading-relaxed text-text-body whitespace-pre-wrap">
                <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-primary">
                  {labels.fullMessage}
                </p>
                {selectedNotice.description ||
                  selectedNotice.title ||
                  labels.noDetails}
              </div>

              {/* Modal Footer Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                {selectedNotice.attachmentUrl ? (
                  <a
                    href={selectedNotice.attachmentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-accent hover:text-primary underline"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>{labels.viewAttachment}</span>
                  </a>
                ) : (
                  <Link
                    href="/notices"
                    onClick={() => setSelectedNotice(null)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-accent hover:text-primary hover:underline"
                  >
                    <span>{labels.goToBoard}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedNotice(null)}
                  className="rounded-lg bg-primary hover:bg-accent px-5 py-2 text-xs font-bold text-white shadow-sm transition-colors cursor-pointer"
                >
                  {labels.close}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}