import Link from "next/link";
import {
  ShieldCheck,
  MapPin,
  Lock,
  Database,
  UserCheck,
  Mail,
  Phone,
  Trash2,
  Building2,
} from "lucide-react";
import siteConfig, { getSiteMetadata } from "@/config/siteConfig";

export const metadata = getSiteMetadata({
  title: "Privacy Policy | গোপনীয়তা নীতিমালা",
  description:
    "Privacy Policy for AIM Habiganj (As-Salam Ideal Madrasah) web portal and Android app, covering user accounts, academic records, and GPS attendance verification.",
});

const LAST_UPDATED_EN = "December 2026";
const LAST_UPDATED_BN = "ডিসেম্বর ২০২৬";

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-surface-tint/60 dark:bg-surface-dark py-10 sm:py-14 transition-colors duration-300">
      <div className="site-container max-w-4xl">
        {/* Header Card */}
        <div className="bg-brand-gradient text-white rounded-2xl p-6 sm:p-10 shadow-lg border border-border-soft/30 mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-bold tracking-wide mb-4">
            <ShieldCheck className="w-4 h-4" />
            <span>Official Privacy Policy • গোপনীয়তা নীতিমালা</span>
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight leading-tight">
            Privacy Policy — AIM Habiganj
          </h1>
          <p className="text-sm sm:text-base text-surface-tint/90 mt-2">
            {siteConfig.name.fullBn} ({siteConfig.name.fullEn})
          </p>
          <p className="text-xs sm:text-sm text-border-soft mt-4">
            Effective / Last Updated: {LAST_UPDATED_EN} ({LAST_UPDATED_BN}) • Website:{" "}
            <a
              href={siteConfig.contacts.website}
              className="underline hover:text-white"
            >
              {siteConfig.contacts.domain}
            </a>
          </p>
        </div>

        {/* Policy Sections */}
        <div className="space-y-6">
          {/* 1. Overview */}
          <section className="bg-surface-card rounded-2xl p-6 sm:p-8 border border-border-soft/50 shadow-xs space-y-3">
            <div className="flex items-center gap-2.5 text-primary dark:text-accent-soft">
              <Building2 className="w-5 h-5 shrink-0" />
              <h2 className="text-lg sm:text-xl font-extrabold">
                1. Introduction / পরিচিতি
              </h2>
            </div>
            <p className="text-sm sm:text-base text-text-body leading-relaxed">
              <strong>{siteConfig.name.fullEn}</strong> (&ldquo;AIM Habiganj&rdquo;,
              &ldquo;we&rdquo;, &ldquo;our&rdquo;) operates the website{" "}
              <strong>{siteConfig.contacts.domain}</strong> and the official{" "}
              <strong>AIM Habiganj</strong> mobile application. This Privacy Policy
              explains what information we collect, how we use and protect it, and
              how students, parents/guardians, teachers, and staff can manage or
              request deletion of their data.
            </p>
            <p className="text-sm text-text-muted leading-relaxed">
              <strong>{siteConfig.name.fullBn}</strong>-এর ওয়েবসাইট (
              {siteConfig.contacts.domain}) এবং মোবাইল অ্যাপ ব্যবহারকারীদের ব্যক্তিগত
              তথ্যের নিরাপত্তা ও গোপনীয়তা রক্ষায় আমরা অঙ্গীকারবদ্ধ। এই নীতিমালায় আমরা
              কী তথ্য সংগ্রহ করি, কীভাবে তা ব্যবহার করি এবং কীভাবে আপনি আপনার তথ্য
              পরিচালনা বা মুছে ফেলার অনুরোধ করতে পারবেন তা বিস্তারিতভাবে উল্লেখ করা হয়েছে।
            </p>
          </section>

          {/* 2. Information We Collect */}
          <section className="bg-surface-card rounded-2xl p-6 sm:p-8 border border-border-soft/50 shadow-xs space-y-4">
            <div className="flex items-center gap-2.5 text-primary dark:text-accent-soft">
              <Database className="w-5 h-5 shrink-0" />
              <h2 className="text-lg sm:text-xl font-extrabold">
                2. Information We Collect / আমরা যে তথ্য সংগ্রহ করি
              </h2>
            </div>
            <ul className="space-y-3 text-sm sm:text-base text-text-body leading-relaxed list-disc pl-5">
              <li>
                <strong>Account &amp; Login Information:</strong> Full name,
                email address or institutional portal login ID, encrypted password,
                user role (student, parent/guardian, teacher, staff, accountant, or
                administrator), profile photo (optional), and authentication session
                cookies required to keep your account signed in securely.
              </li>
              <li>
                <strong>Academic &amp; Institutional Records:</strong> Student
                admission details, class/department enrollment, attendance records,
                exam results, admit cards, class routines, leave applications, and
                tuition/fee payment records managed by the Madrasah administration.
              </li>
              <li>
                <strong>Contact &amp; Inquiry Submissions:</strong> Information you
                voluntarily submit through online admission forms, contact forms,
                or guardian feedback forms (such as guardian phone number, address,
                and message content).
              </li>
              <li>
                <strong>GPS / Precise Location Data (Teachers &amp; Staff Attendance Only):</strong>{" "}
                When an authorized teacher or staff member actively records their
                daily attendance inside the portal, the app requests one-time
                precise GPS coordinates to verify physical presence at the Madrasah
                campus.
              </li>
            </ul>
            <p className="text-sm text-text-muted leading-relaxed">
              অ্যাকাউন্ট লগইন তথ্য (নাম, ইমেইল/পোর্টাল আইডি, এনক্রিপ্টেড পাসওয়ার্ড,
              সেশন কুকি), একাডেমিক ও ভর্তি সংক্রান্ত তথ্য (হাজিরা, ফলাফল, ফি রেকর্ড) এবং
              শিক্ষক/স্টাফদের ক্যাম্পাস হাজিরা যাচাইয়ের জন্য প্রয়োজনীয় লোকেশন তথ্য ব্যতীত
              কোনো অপ্রয়োজনীয় ব্যক্তিগত ডেটা সংগ্রহ করা হয় না।
            </p>
          </section>

          {/* 3. GPS Location Data — Highlighted for Play Store Compliance */}
          <section className="bg-surface-card rounded-2xl p-6 sm:p-8 border-2 border-accent/50 shadow-xs space-y-3">
            <div className="flex items-center gap-2.5 text-primary dark:text-accent-soft">
              <MapPin className="w-5 h-5 shrink-0 text-accent" />
              <h2 className="text-lg sm:text-xl font-extrabold">
                3. GPS Location Data Usage / জিপিএস (GPS) লোকেশন তথ্যের ব্যবহার
              </h2>
            </div>
            <p className="text-sm sm:text-base text-text-body leading-relaxed">
              AIM Habiganj requests foreground location access{" "}
              <strong>solely for campus attendance verification</strong> by
              authenticated teachers and staff at {siteConfig.campus.nameEn} (
              {siteConfig.address.en}).
            </p>
            <ul className="space-y-2 text-sm sm:text-base text-text-body leading-relaxed list-disc pl-5">
              <li>
                Location is checked <strong>only</strong> at the moment a teacher
                or staff member explicitly taps the attendance check-in/check-out
                action.
              </li>
              <li>
                We <strong>do not</strong> collect background location data or
                continuously track any user&apos;s movements.
              </li>
              <li>
                Students, parents, and public website visitors are{" "}
                <strong>not</strong> required to share GPS location data.
              </li>
              <li>
                Location coordinates are strictly limited to institutional
                attendance verification and are <strong>never</strong> sold,
                rented, or shared with advertisers or third-party data brokers.
              </li>
            </ul>
            <p className="text-sm text-text-muted leading-relaxed">
              <strong>বাংলায় সারসংক্ষেপ:</strong> জিপিএস লোকেশন শুধুমাত্র অনুমোদিত
              শিক্ষক ও স্টাফদের মাদরাসা ক্যাম্পাসে উপস্থিতি (হাজিরা) যাচাইয়ের মুহূর্তে
              ব্যবহৃত হয়। কোনো ব্যাকগ্রাউন্ড লোকেশন ট্র্যাকিং করা হয় না এবং এই তথ্য
              কখনো তৃতীয় পক্ষ বা বিজ্ঞাপনদাতাদের সাথে শেয়ার বা বিক্রি করা হয় না।
            </p>
          </section>

          {/* 4. How We Use Information */}
          <section className="bg-surface-card rounded-2xl p-6 sm:p-8 border border-border-soft/50 shadow-xs space-y-3">
            <div className="flex items-center gap-2.5 text-primary dark:text-accent-soft">
              <UserCheck className="w-5 h-5 shrink-0" />
              <h2 className="text-lg sm:text-xl font-extrabold">
                4. How We Use Your Data / তথ্যের ব্যবহারবিধি
              </h2>
            </div>
            <ul className="space-y-2 text-sm sm:text-base text-text-body leading-relaxed list-disc pl-5">
              <li>
                Authenticate users and provide role-based access to student,
                parent, teacher, staff, accountant, and admin dashboards.
              </li>
              <li>
                Publish official notices, class routines, admit cards, exam
                results, and attendance summaries.
              </li>
              <li>
                Verify on-campus teacher and staff attendance accurately.
              </li>
              <li>
                Process admission inquiries, guardian feedback, and account support
                requests.
              </li>
              <li>
                Maintain portal security, prevent unauthorized access, and comply
                with institutional and legal obligations.
              </li>
            </ul>
            <p className="text-sm text-text-muted leading-relaxed">
              We do <strong>not</strong> display third-party advertisements and we
              never sell user personal information.
            </p>
          </section>

          {/* 5. Data Security, Sharing & Retention */}
          <section className="bg-surface-card rounded-2xl p-6 sm:p-8 border border-border-soft/50 shadow-xs space-y-3">
            <div className="flex items-center gap-2.5 text-primary dark:text-accent-soft">
              <Lock className="w-5 h-5 shrink-0" />
              <h2 className="text-lg sm:text-xl font-extrabold">
                5. Data Security, Sharing &amp; Retention / নিরাপত্তা ও সংরক্ষণ
              </h2>
            </div>
            <p className="text-sm sm:text-base text-text-body leading-relaxed">
              All communications between your device and{" "}
              <strong>{siteConfig.contacts.domain}</strong> are encrypted in
              transit via HTTPS/TLS. Passwords are stored using secure one-way
              cryptographic hashing, and dashboard routes are protected by
              server-side session and role-permission verification.
            </p>
            <p className="text-sm sm:text-base text-text-body leading-relaxed">
              We only share data with trusted infrastructure providers necessary to
              operate the portal (such as secure database hosting, cloud media
              storage for uploaded profile/document images, and email delivery for
              verification or password resets), or when required by applicable law.
            </p>
            <p className="text-sm text-text-muted leading-relaxed">
              Student and guardian accounts are created and administered under the
              supervision of parents/guardians and the Madrasah administration.
              Account data is retained while the account remains active or as
              required for official academic and financial recordkeeping.
            </p>
          </section>

          {/* 6. Account & Data Deletion */}
          <section className="bg-surface-card rounded-2xl p-6 sm:p-8 border border-border-soft/50 shadow-xs space-y-4">
            <div className="flex items-center gap-2.5 text-primary dark:text-accent-soft">
              <Trash2 className="w-5 h-5 shrink-0 text-rose-600 dark:text-rose-400" />
              <h2 className="text-lg sm:text-xl font-extrabold">
                6. Your Rights &amp; Account Deletion / অ্যাকাউন্ট ও তথ্য মুছে ফেলা
              </h2>
            </div>
            <p className="text-sm sm:text-base text-text-body leading-relaxed">
              You may request access to, correction of, or deletion of your portal
              account and associated personal data at any time. To submit an
              account or data deletion request online, please visit our dedicated
              Account Deletion page:
            </p>
            <div className="pt-1">
              <Link
                href="/delete-account"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-sm font-bold shadow-sm transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                <span>Request Account / Data Deletion • অ্যাকাউন্ট ডিলিট অনুরোধ</span>
              </Link>
            </div>
          </section>

          {/* 7. Contact Information */}
          <section className="bg-surface-card rounded-2xl p-6 sm:p-8 border border-border-soft/50 shadow-xs space-y-4">
            <div className="flex items-center gap-2.5 text-primary dark:text-accent-soft">
              <Mail className="w-5 h-5 shrink-0" />
              <h2 className="text-lg sm:text-xl font-extrabold">
                7. Contact Us / যোগাযোগ করুন
              </h2>
            </div>
            <p className="text-sm sm:text-base text-text-body leading-relaxed">
              If you have any questions or concerns about this Privacy Policy or
              how your data is handled, please contact the AIM Habiganj
              administration:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="p-4 rounded-xl bg-surface-subtle border border-border-soft/40 space-y-1">
                <div className="font-bold text-primary dark:text-accent-soft">
                  Institution / প্রতিষ্ঠান
                </div>
                <div className="text-text-body font-semibold">
                  {siteConfig.name.fullEn}
                </div>
                <div className="text-text-muted">{siteConfig.name.fullBn}</div>
                <div className="text-text-muted pt-1">{siteConfig.address.en}</div>
                <div className="text-text-muted">{siteConfig.address.bn}</div>
              </div>
              <div className="p-4 rounded-xl bg-surface-subtle border border-border-soft/40 space-y-2">
                <div className="font-bold text-primary dark:text-accent-soft">
                  Official Contacts / অফিসিয়াল যোগাযোগ
                </div>
                <div className="flex items-center gap-2 text-text-body">
                  <Mail className="w-4 h-4 text-accent shrink-0" />
                  <a
                    href={`mailto:${siteConfig.contacts.email}`}
                    className="hover:underline break-all"
                  >
                    {siteConfig.contacts.email}
                  </a>
                </div>
                <div className="flex items-center gap-2 text-text-body">
                  <Phone className="w-4 h-4 text-accent shrink-0" />
                  <a
                    href={`tel:${siteConfig.contacts.primaryPhone}`}
                    className="hover:underline"
                  >
                    {siteConfig.contacts.primaryPhoneIntl} /{" "}
                    {siteConfig.contacts.officePhone}
                  </a>
                </div>
                <div className="text-xs text-text-muted pt-1">
                  {siteConfig.officeHours.en}
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
