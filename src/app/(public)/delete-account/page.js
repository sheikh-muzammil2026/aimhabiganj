import Link from "next/link";
import {
  Trash2,
  ShieldAlert,
  Clock,
  FileCheck2,
  Mail,
  Phone,
  ShieldCheck,
} from "lucide-react";
import siteConfig, { getSiteMetadata } from "@/config/siteConfig";
import DeleteAccountRequestForm from "@/components/public/legal/DeleteAccountRequestForm";

export const metadata = getSiteMetadata({
  title: "Delete Account & Data | অ্যাকাউন্ট ও তথ্য মুছে ফেলুন",
  description:
    "Instructions and request workflow to delete your AIM Habiganj (As-Salam Ideal Madrasah) portal account and associated personal data.",
});

export default function DeleteAccountPage() {
  return (
    <div className="min-h-screen bg-surface-tint/60 dark:bg-surface-dark py-10 sm:py-14 transition-colors duration-300">
      <div className="site-container max-w-4xl">
        {/* Header Banner */}
        <div className="bg-brand-gradient text-white rounded-2xl p-6 sm:p-10 shadow-lg border border-border-soft/30 mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-bold tracking-wide mb-4">
            <Trash2 className="w-4 h-4" />
            <span>Account &amp; Data Deletion • অ্যাকাউন্ট ও তথ্য মুছে ফেলা</span>
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight leading-tight">
            Delete Your AIM Habiganj Account
          </h1>
          <p className="text-sm sm:text-base text-surface-tint/90 mt-2">
            {siteConfig.name.fullBn} ({siteConfig.name.fullEn})
          </p>
          <p className="text-xs sm:text-sm text-border-soft mt-3">
            Use this page to request deletion of your AIM Habiganj web portal /
            Android app account and associated personal data.
          </p>
        </div>

        <div className="space-y-6">
          {/* Steps & What Gets Deleted vs Retained */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="bg-surface-card rounded-2xl p-6 border border-border-soft/50 shadow-xs space-y-3">
              <div className="flex items-center gap-2 text-primary dark:text-accent-soft">
                <ShieldAlert className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />
                <h2 className="text-base sm:text-lg font-extrabold">
                  Data That Will Be Deleted / যা মুছে ফেলা হবে
                </h2>
              </div>
              <ul className="space-y-2 text-sm text-text-body leading-relaxed list-disc pl-5">
                <li>Portal login credentials (email/ID and password hash)</li>
                <li>Active authentication sessions and tokens</li>
                <li>Uploaded profile photo and account display preferences</li>
                <li>Optional portal contact preferences no longer needed</li>
              </ul>
            </section>

            <section className="bg-surface-card rounded-2xl p-6 border border-border-soft/50 shadow-xs space-y-3">
              <div className="flex items-center gap-2 text-primary dark:text-accent-soft">
                <FileCheck2 className="w-5 h-5 text-accent shrink-0" />
                <h2 className="text-base sm:text-lg font-extrabold">
                  Retained Institutional Records / সংরক্ষিত একাডেমিক রেকর্ড
                </h2>
              </div>
              <p className="text-sm text-text-body leading-relaxed">
                As an educational institution, official academic transcripts,
                board/exam result registers, and audited tuition/accounting
                vouchers may be retained in our institutional archives as required
                by educational regulations and financial auditing standards.
              </p>
              <div className="flex items-center gap-2 text-xs font-bold text-text-muted pt-1">
                <Clock className="w-4 h-4 text-accent shrink-0" />
                <span>
                  Processing time: 7–14 working days after identity verification.
                </span>
              </div>
            </section>
          </div>

          {/* Interactive Deletion Request Form */}
          <section className="bg-surface-card rounded-2xl p-6 sm:p-8 border border-border-soft/50 shadow-xs space-y-5">
            <div className="space-y-1">
              <h2 className="text-lg sm:text-xl font-extrabold text-primary dark:text-accent-soft">
                Submit a Deletion Request / অ্যাকাউন্ট মুছে ফেলার অনুরোধ ফরম
              </h2>
              <p className="text-sm text-text-muted">
                Fill out the form below to generate a pre-formatted deletion
                request and send it directly to our administration via Email or
                WhatsApp. To prevent unauthorized deletions, our office may call
                or email your registered contact to verify your identity.
              </p>
            </div>

            <DeleteAccountRequestForm />
          </section>

          {/* Direct Office / Offline Alternative */}
          <section className="bg-surface-card rounded-2xl p-6 sm:p-8 border border-border-soft/50 shadow-xs space-y-4">
            <h2 className="text-base sm:text-lg font-extrabold text-primary dark:text-accent-soft">
              Direct Office Contact / সরাসরি অফিসে যোগাযোগ
            </h2>
            <p className="text-sm text-text-body leading-relaxed">
              You can also submit an account or data deletion request directly by
              emailing us from your registered address or contacting the Madrasah
              office:
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-sm">
              <a
                href={`mailto:${siteConfig.contacts.email}?subject=${encodeURIComponent(
                  "AIM Habiganj Account Deletion Request"
                )}`}
                className="inline-flex items-center gap-2 font-semibold text-primary dark:text-accent-soft hover:underline"
              >
                <Mail className="w-4 h-4 text-accent shrink-0" />
                <span>{siteConfig.contacts.email}</span>
              </a>
              <a
                href={`tel:${siteConfig.contacts.primaryPhone}`}
                className="inline-flex items-center gap-2 font-semibold text-primary dark:text-accent-soft hover:underline"
              >
                <Phone className="w-4 h-4 text-accent shrink-0" />
                <span>
                  {siteConfig.contacts.primaryPhoneIntl} /{" "}
                  {siteConfig.contacts.officePhone}
                </span>
              </a>
            </div>
            <div className="pt-2 border-t border-border-soft/40 flex items-center justify-between flex-wrap gap-3 text-xs sm:text-sm">
              <span className="text-text-muted">{siteConfig.address.en}</span>
              <Link
                href="/privacy-policy"
                className="inline-flex items-center gap-1.5 font-bold text-primary dark:text-accent-soft hover:underline"
              >
                <ShieldCheck className="w-4 h-4 text-accent" />
                <span>Read Privacy Policy / গোপনীয়তা নীতিমালা</span>
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
