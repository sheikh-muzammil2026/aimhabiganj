"use client";

import { useState } from "react";
import {
  Mail,
  MessageCircle,
  Copy,
  CheckCircle2,
  AlertCircle,
  Send,
} from "lucide-react";
import siteConfig from "@/config/siteConfig";

const ROLE_OPTIONS = [
  { value: "Student / Parent", label: "Student / Parent (শিক্ষার্থী / অভিভাবক)" },
  { value: "Teacher", label: "Teacher (শিক্ষক)" },
  { value: "Staff", label: "Staff (কর্মকর্তা / কর্মচারী)" },
  { value: "Other", label: "Other (অন্যান্য)" },
];

const SCOPE_OPTIONS = [
  {
    value: "Full Account & Associated Personal Data Deletion",
    label: "Full Account Deletion (সম্পূর্ণ অ্যাকাউন্ট ও ব্যক্তিগত তথ্য মুছে ফেলা)",
  },
  {
    value: "Partial Data Deletion (Profile Photo / Contact Info Only)",
    label: "Partial Data Deletion (শুধুমাত্র প্রোফাইল ছবি বা নির্দিষ্ট তথ্য মুছে ফেলা)",
  },
];

export default function DeleteAccountRequestForm() {
  const [fullName, setFullName] = useState("");
  const [role, setRole] = useState(ROLE_OPTIONS[0].value);
  const [identifier, setIdentifier] = useState("");
  const [phone, setPhone] = useState("");
  const [scope, setScope] = useState(SCOPE_OPTIONS[0].value);
  const [reason, setReason] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [error, setError] = useState("");
  const [submittedPayload, setSubmittedPayload] = useState(null);
  const [copied, setCopied] = useState(false);

  const buildRequestText = () => {
    const lines = [
      "AIM Habiganj — Account / Data Deletion Request",
      "----------------------------------------------",
      `Full Name: ${fullName.trim()}`,
      `Account Role: ${role}`,
      `Registered Email / Portal ID: ${identifier.trim()}`,
      `Contact Phone: ${phone.trim()}`,
      `Request Scope: ${scope}`,
      `Additional Details: ${reason.trim() || "N/A"}`,
      "",
      "I confirm that I am the account holder (or authorized parent/guardian) requesting deletion of this AIM Habiganj portal account/data.",
    ];
    return lines.join("\n");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!fullName.trim() || !identifier.trim() || !phone.trim()) {
      setError(
        "অনুগ্রহ করে আপনার পূর্ণ নাম, নিবন্ধিত ইমেইল/আইডি এবং ফোন নম্বর প্রদান করুন। (Please fill in all required fields.)"
      );
      return;
    }

    if (!confirmed) {
      setError(
        "অনুরোধ প্রস্তুত করতে অনুগ্রহ করে নিশ্চিতকরণ চেকবক্সে টিক দিন। (Please confirm the declaration checkbox.)"
      );
      return;
    }

    const bodyText = buildRequestText();
    const subject = `Account Deletion Request - ${fullName.trim()} (${identifier.trim()})`;
    const mailtoUrl = `mailto:${siteConfig.contacts.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(bodyText)}`;
    const whatsappUrl = `https://wa.me/${siteConfig.contacts.whatsappRaw}?text=${encodeURIComponent(
      bodyText
    )}`;

    setSubmittedPayload({
      bodyText,
      mailtoUrl,
      whatsappUrl,
    });
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!submittedPayload?.bodyText) return;
    try {
      await navigator.clipboard.writeText(submittedPayload.bodyText);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch (_) {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-6">
      {error && (
        <div
          role="alert"
          className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-200 text-xs sm:text-sm font-semibold flex items-start gap-2.5"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="del-fullname"
              className="block text-xs sm:text-sm font-bold text-text-body mb-1.5"
            >
              Full Name / পূর্ণ নাম <span className="text-rose-500">*</span>
            </label>
            <input
              id="del-fullname"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g. Md. Abdullah / মোঃ আব্দুল্লাহ"
              className="input-institutional"
            />
          </div>

          <div>
            <label
              htmlFor="del-role"
              className="block text-xs sm:text-sm font-bold text-text-body mb-1.5"
            >
              Account Type / অ্যাকাউন্টের ধরন
            </label>
            <select
              id="del-role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="input-institutional"
            >
              {ROLE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="del-identifier"
              className="block text-xs sm:text-sm font-bold text-text-body mb-1.5"
            >
              Registered Email or Student/Teacher ID / নিবন্ধিত ইমেইল বা আইডি{" "}
              <span className="text-rose-500">*</span>
            </label>
            <input
              id="del-identifier"
              type="text"
              required
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="email@example.com or AIM ID"
              className="input-institutional"
            />
          </div>

          <div>
            <label
              htmlFor="del-phone"
              className="block text-xs sm:text-sm font-bold text-text-body mb-1.5"
            >
              Phone Number / মোবাইল নম্বর{" "}
              <span className="text-rose-500">*</span>
            </label>
            <input
              id="del-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="01XXXXXXXXX"
              className="input-institutional"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="del-scope"
            className="block text-xs sm:text-sm font-bold text-text-body mb-1.5"
          >
            Request Type / অনুরোধের ধরন
          </label>
          <select
            id="del-scope"
            value={scope}
            onChange={(e) => setScope(e.target.value)}
            className="input-institutional"
          >
            {SCOPE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="del-reason"
            className="block text-xs sm:text-sm font-bold text-text-body mb-1.5"
          >
            Additional Details (Optional) / অতিরিক্ত তথ্য (ঐচ্ছিক)
          </label>
          <textarea
            id="del-reason"
            rows={3}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Specify any details to help our office verify your identity..."
            className="input-institutional resize-y"
          />
        </div>

        <label className="flex items-start gap-2.5 text-xs sm:text-sm text-text-body cursor-pointer select-none pt-1">
          <input
            type="checkbox"
            checked={confirmed}
            onChange={(e) => setConfirmed(e.target.checked)}
            className="mt-1 h-4 w-4 rounded border-border-soft accent-primary"
          />
          <span>
            I confirm that I am the account owner (or authorized parent/guardian)
            and understand that verified account deletion is permanent and cannot
            be undone. (আমি নিশ্চিত করছি যে আমি এই অ্যাকাউন্টের স্বত্বাধিকারী বা
            অনুমোদিত অভিভাবক।)
          </span>
        </label>

        <button
          type="submit"
          className="btn-navy w-full sm:w-auto"
        >
          <Send className="w-4 h-4" />
          <span>Prepare Deletion Request • অনুরোধ প্রস্তুত করুন</span>
        </button>
      </form>

      {submittedPayload && (
        <div className="p-5 rounded-2xl bg-surface-tint/60 dark:bg-surface-subtle border border-border-soft space-y-4">
          <div className="flex items-start gap-2.5 text-emerald-700 dark:text-emerald-400">
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h3 className="text-sm sm:text-base font-extrabold">
                Request Ready — Send to AIM Habiganj Administration
              </h3>
              <p className="text-xs sm:text-sm text-text-muted">
                আপনার অনুরোধটি প্রস্তুত হয়েছে। নিচের ইমেইল বা হোয়াটসঅ্যাপ বাটনে
                ক্লিক করে সরাসরি আমাদের অফিসে পাঠান।
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={submittedPayload.mailtoUrl}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs sm:text-sm font-bold shadow-xs transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>Send via Email ({siteConfig.contacts.email})</span>
            </a>

            <a
              href={submittedPayload.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-whatsapp hover:bg-whatsapp-hover text-white text-xs sm:text-sm font-bold shadow-xs transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Send via WhatsApp ({siteConfig.contacts.whatsapp})</span>
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface-card hover:bg-surface-tint text-primary dark:text-accent-soft border border-border-soft text-xs sm:text-sm font-bold transition-colors cursor-pointer"
            >
              <Copy className="w-4 h-4" />
              <span>{copied ? "Copied! / কপি হয়েছে" : "Copy Request Text"}</span>
            </button>
          </div>

          <pre className="p-3.5 rounded-xl bg-surface-card border border-border-soft/50 text-xs text-text-body whitespace-pre-wrap break-words font-mono">
            {submittedPayload.bodyText}
          </pre>
        </div>
      )}
    </div>
  );
}
