"use client";

import { useCallback, useEffect } from "react";
import Profile from "@/components/public/about/Profile";
import Vision from "@/components/public/about/Vision";
import Features from "@/components/public/about/Features";
import Committee from "@/components/public/about/Committee";
import Faculty from "@/components/public/about/Faculty";
import Staff from "@/components/public/about/Staff";

const LEGACY_HASH_ALIAS = {
  founder: "committee",
  testimonials: "vision",
};

export default function AboutPage({ initialData = {} }) {
  const initialFaculty = Array.isArray(initialData?.faculty?.data)
    ? initialData.faculty.data
    : Array.isArray(initialData?.faculty)
      ? initialData.faculty
      : [];
  const initialStaffs = Array.isArray(initialData?.staffs?.data)
    ? initialData.staffs.data
    : Array.isArray(initialData?.staffs)
      ? initialData.staffs
      : [];

  const scrollToHash = useCallback((targetHash) => {
    if (typeof window === "undefined") return;
    const rawHash =
      typeof targetHash === "string" ? targetHash : window.location.hash;
    if (!rawHash) return;

    const cleanId = rawHash.replace(/^#/, "");
    if (cleanId === "profile") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const resolvedId = LEGACY_HASH_ALIAS[cleanId] || cleanId;
    const element = document.getElementById(resolvedId);
    if (element) {
      requestAnimationFrame(() => {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }, []);

  const handleSectionLoaded = useCallback(
    (sectionId) => {
      if (typeof window === "undefined") return;
      const currentHash = window.location.hash?.replace(/^#/, "");
      const resolvedHash = LEGACY_HASH_ALIAS[currentHash] || currentHash;
      if (resolvedHash === sectionId) {
        setTimeout(() => {
          scrollToHash();
        }, 50);
      }
    },
    [scrollToHash],
  );

  useEffect(() => {
    scrollToHash();
    const timer = setTimeout(() => scrollToHash(), 250);
    const onHashChange = () => scrollToHash();
    window.addEventListener("hashchange", onHashChange);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [scrollToHash]);

  return (
    <div className="page-wrapper scroll-smooth">
      {/* 1. Hero / Institutional Identity & Motto */}
      <section
        id="profile"
        className="py-10 sm:py-14 scroll-mt-24 border-b border-border-soft/40 bg-surface-card"
      >
        <Profile />
      </section>

      {/* 2. Guardian Message, Aim/Objectives & Location Feature */}
      <section
        id="vision"
        className="py-12 sm:py-16 scroll-mt-24 border-b border-border-soft/40 bg-surface-subtle"
      >
        <Vision />
      </section>

      {/* 3. Institutional & Campus Facilities */}
      <section
        id="features"
        className="py-12 sm:py-16 scroll-mt-24 border-b border-border-soft/40 bg-surface-card"
      >
        <Features />
      </section>

      {/* 4. Governing Body (পরিচালনা পর্ষদ) */}
      <section
        id="committee"
        className="py-12 sm:py-16 scroll-mt-24 border-b border-border-soft/40 bg-surface-subtle"
      >
        <Committee />
      </section>

      {/* 5. Live DB-Backed Faculty Section */}
      <section
        id="faculty"
        className="py-12 sm:py-16 scroll-mt-24 border-b border-border-soft/40 bg-surface-card"
      >
        <Faculty
          initialTeachers={initialFaculty}
          onLoaded={handleSectionLoaded}
        />
      </section>

      {/* 6. Live DB-Backed Staff Section */}
      <section
        id="staff"
        className="py-12 sm:py-16 scroll-mt-24 bg-surface-subtle"
      >
        <Staff initialStaffs={initialStaffs} onLoaded={handleSectionLoaded} />
      </section>
    </div>
  );
}
