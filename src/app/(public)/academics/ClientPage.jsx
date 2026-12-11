"use client";

import { useCallback, useEffect } from "react";
import EducationLevels from "@/components/public/academics/EducationLevels";
import {
  CoCurricular,
  Syllabus,
} from "@/components/public/academics/SyllabusAndCoCurricular";
import ClassTeachers from "@/components/public/academics/ClassTeachers";
import RoutineSection from "@/components/public/academics/RoutineSection";

const HASH_ALIAS = {
  departments: "levels",
  methodology: "co-curricular",
  "exam-routine": "class-routine",
};

export default function AcademicsPage({ initialData = {} }) {
  const scrollToHash = useCallback((targetHash) => {
    if (typeof window === "undefined") return;
    const rawHash =
      typeof targetHash === "string" ? targetHash : window.location.hash;
    if (!rawHash) return;

    const cleanId = rawHash.replace(/^#/, "");
    const resolvedId = HASH_ALIAS[cleanId] || cleanId;
    if (resolvedId === "levels") {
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
      {/* 1. All 6 Authentic Academic Departments (#departments / #levels) */}
      <section
        id="levels"
        className="py-12 sm:py-16 scroll-mt-24 border-b border-border-soft/40 bg-surface-card"
      >
        <div id="departments" className="scroll-mt-24" />
        <EducationLevels />
      </section>

      {/* 2. Teaching Methodology & Co-Curricular Activities (#methodology / #co-curricular) */}
      <section
        id="co-curricular"
        className="py-12 sm:py-16 scroll-mt-24 border-b border-border-soft/40 bg-surface-subtle"
      >
        <div id="methodology" className="scroll-mt-24" />
        <CoCurricular />
      </section>

      {/* 3. Live DB-Backed Class-Wise Syllabus (#syllabus) */}
      <section
        id="syllabus"
        className="py-12 sm:py-16 scroll-mt-24 border-b border-border-soft/40 bg-surface-card"
      >
        <Syllabus initialSyllabus={initialData?.syllabus} />
      </section>

      {/* 4. Live DB-Backed Teachers Directory (#teachers) */}
      <section
        id="teachers"
        className="py-12 sm:py-16 scroll-mt-24 border-b border-border-soft/40 bg-surface-subtle"
      >
        <ClassTeachers initialTeachers={initialData?.teachers} />
      </section>

      {/* 5. Live Class / Exam Routine & Results Portal Links (#class-routine) */}
      <section
        id="class-routine"
        className="py-12 sm:py-16 scroll-mt-24 bg-surface-card"
      >
        <RoutineSection />
      </section>
    </div>
  );
}
