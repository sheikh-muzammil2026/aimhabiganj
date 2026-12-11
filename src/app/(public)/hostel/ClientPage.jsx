"use client";

import { useCallback, useEffect } from "react";
import { HostelAbout } from "@/components/public/hostel/HostelIntro";
import HostelRules from "@/components/public/hostel/HostelRules";

const LEGACY_HASH_ALIAS = {
  directors: "about",
  chart: "about",
  routine: "rules",
};

export default function HostelPage() {
  const scrollToHash = useCallback((targetHash) => {
    if (typeof window === "undefined") return;
    const rawHash =
      typeof targetHash === "string" ? targetHash : window.location.hash;
    if (!rawHash) return;

    const cleanId = rawHash.replace(/^#/, "");
    const resolvedId = LEGACY_HASH_ALIAS[cleanId] || cleanId;
    if (resolvedId === "about") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const element = document.getElementById(resolvedId);
    if (element) {
      requestAnimationFrame(() => {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }, []);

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
      {/* 1. Residential Overview & Facilities (#about) */}
      <section
        id="about"
        className="py-10 sm:py-14 scroll-mt-24 border-b border-border-soft/40 bg-surface-card"
      >
        <HostelAbout />
      </section>

      {/* 2. Mandatory Residential Rules & Visiting Policy (#rules) */}
      <section
        id="rules"
        className="py-12 sm:py-16 scroll-mt-24 bg-surface-subtle"
      >
        <HostelRules />
      </section>
    </div>
  );
}
