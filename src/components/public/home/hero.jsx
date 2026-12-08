"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import siteConfig from "@/config/siteConfig";
import {
  GraduationCap,
  FileCheck2,
  BookOpenCheck,
  ShieldCheck,
  Users,
  Award,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from "lucide-react";

const HERO_SLIDES = [
  {
    src: "/assembly1.jpg",
    titleBn: "দৈনিক সমাবেশ ও নৈতিক চর্চা",
    titleAr: "الطابور الصباحي والتربية الأخلاقية",
    titleEn: "Morning Assembly & Moral Tarbiyah",
    subBn: "প্লে থেকে হিফজ ও একাডেমিক শাখা",
    subAr: "من التمهيدي إلى قسم التحفيظ",
    subEn: "Playgroup to Hifz & Academic Wings",
  },
  {
    src: "/nice_campas.jpg",
    titleBn: "সুশৃঙ্খল ক্যাম্পাস পরিবেশ",
    titleAr: "بيئة تعليمية منضبطة وآمنة",
    titleEn: "Disciplined & Safe Campus",
    subBn: "আধুনিক ও দ্বীনি শিক্ষার অপূর্ব সমন্বয়",
    subAr: "توازن بين التعليم الأكاديمي والشرعي",
    subEn: "Harmonious Blend of Deen & Modern Studies",
  },
  {
    src: "/teachers_training.jpg",
    titleBn: "দ্বীনি শিক্ষা ও ন্যাশনাল কারিকুলাম",
    titleAr: "تحفيظ القرآن الكريم والتجويد",
    titleEn: "Hifzul Quran & Tajweed Excellence",
    subBn: "অভিজ্ঞ হাফেজ ও উলামাদের নিবিড় তত্ত্বাবধান",
    subAr: "إشراف مباشر من نخبة الحفاظ والعلماء",
    subEn: "Close Mentorship by Experienced Huffaz",
  },
  {
    src: "/prise.jpg",
    titleBn: "মেধা বিকাশ ও পুরস্কার বিতরণ",
    titleAr: "الأنشطة اللاصفية وتنمية المهارات",
    titleEn: "Co-Curricular & Talent Development",
    subBn: "আদর্শ নেতৃত্ব ও চরিত্র গঠনের অঙ্গীকার",
    subAr: "بناء الشخصية والقيادة الأخلاقية",
    subEn: "Committed to Character & Moral Leadership",
  },
];

export default function HeroSection() {
  const { language = "bn" } = useLanguage();
  const isArabic = language === "ar";

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [isPaused]);

  const activeSlide = HERO_SLIDES[currentSlide];

  const handlePrev = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
    );
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const stats = [
    {
      icon: BookOpenCheck,
      value:
        language === "bn"
          ? "হিফজ ও জেনারেল"
          : language === "ar"
            ? "تحفيظ وأكاديمي"
            : "Hifz & General",
      label:
        language === "bn"
          ? "সমন্বিত কারিকুলাম"
          : language === "ar"
            ? "منهج متكامل"
            : "Integrated Curriculum",
    },
    {
      icon: Users,
      value:
        language === "bn"
          ? "অভিজ্ঞ উলামা"
          : language === "ar"
            ? "نخبة العلماء"
            : "Expert Scholars",
      label:
        language === "bn"
          ? "যোগ্য শিক্ষকমণ্ডলী"
          : language === "ar"
            ? "هيئة تدريس متميزة"
            : "Dedicated Faculty",
    },
    {
      icon: ShieldCheck,
      value:
        language === "bn"
          ? "নিরাপদ ক্যাম্পাস"
          : language === "ar"
            ? "بيئة آمنة"
            : "Safe Campus",
      label:
        language === "bn"
          ? "সুশৃঙ্খল পরিবেশ"
          : language === "ar"
            ? "انضباط ورعاية"
            : "Disciplined Environment",
    },
    {
      icon: Award,
      value:
        language === "bn"
          ? "ডিজিটাল পোর্টাল"
          : language === "ar"
            ? "نظام رقمي"
            : "Smart ERP",
      label:
        language === "bn"
          ? "আধুনিক ব্যবস্থাপনা"
          : language === "ar"
            ? "إدارة حديثة"
            : "Modern Management",
    },
  ];

  return (
    <section
      id="home"
      dir={isArabic ? "rtl" : "ltr"}
      className="relative w-full overflow-hidden -mt-[104px] sm:-mt-[112px] bg-surface-tint font-bornomala select-none"
    >
      {/* 1. Background Campus Atmosphere & Subtle Islamic Geometric Lattice */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <Image
          src="/Assembly2.jpg"
          alt={`${siteConfig.name.en} Campus`}
          fill
          sizes="100vw"
          priority
          className="object-cover object-center opacity-[0.07] blur-[1px] scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/75 via-surface-tint/90 to-surface-tint" />

        {/* Subtle Islamic Geometric Pattern Overlay */}
        <svg
          className="absolute inset-0 h-full w-full text-primary opacity-[0.04]"
          aria-hidden="true"
        >
          <defs>
            <pattern
              id="madrasah-lattice"
              width="72"
              height="72"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M36 0 L44 28 L72 36 L44 44 L36 72 L28 44 L0 36 L28 28 Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
              />
              <circle
                cx="36"
                cy="36"
                r="10"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#madrasah-lattice)" />
        </svg>

        {/* Soft Ambient Light Accents */}
        <div
          className={`absolute -top-28 ${isArabic ? "left-1/4" : "right-1/4"
            } h-[480px] w-[480px] rounded-full bg-accent/10 blur-[130px]`}
        />
        <div
          className={`absolute bottom-10 ${isArabic ? "right-0" : "left-0"
            } h-[380px] w-[380px] rounded-full bg-primary/8 blur-[110px]`}
        />
      </div>

      {/* 2. Main Editorial Hero Container */}
      <div className="relative z-10 site-container pt-36 sm:pt-40 lg:pt-44 pb-12 sm:pb-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT COLUMN: Institutional Typography & CTAs (7 Cols) */}
          <div className="space-y-6 lg:col-span-7">
            {/* Top Slogan & Admission Badge Row */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-border-soft bg-white px-4 py-1.5 shadow-xs">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-80" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
                </span>
                <span className="text-xs sm:text-sm font-bold tracking-wide text-primary">
                  {siteConfig.slogan[language] || siteConfig.slogan.bn}
                </span>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/80 bg-amber-50 px-3.5 py-1.5 text-xs font-bold text-amber-800 shadow-2xs">
                <Sparkles className="h-3.5 w-3.5 text-amber-600" />
                <span>
                  {siteConfig.admissionConfig.badgeText[language] ||
                    siteConfig.admissionConfig.badgeText.bn}
                </span>
              </span>
            </div>

            {/* Institutional Headline */}
            <h1 className="heading-primary text-3xl sm:text-4xl md:text-5xl lg:text-[54px] tracking-tight leading-[1.18]">
              {language === "bn" ? (
                <>{siteConfig.name.bn}</>
              ) : language === "ar" ? (
                <>
                  {siteConfig.name.ar}{" "}
                  <span className="text-accent">({siteConfig.name.short})</span>
                </>
              ) : (
                <>
                  {siteConfig.name.en}{" "}
                  <span className="text-accent">({siteConfig.name.short})</span>
                </>
              )}
            </h1>

            {/* Decorative Ornamental Divider */}
            <div className="flex items-center gap-3">
              <span className="h-1 w-16 rounded-full bg-primary" />
              <span className="h-1.5 w-1.5 rotate-45 bg-amber-500" />
              <span className="h-1 w-8 rounded-full bg-accent" />
            </div>

            {/* Mission Statement */}
            <p className="max-w-2xl text-sm sm:text-base md:text-[17px] leading-relaxed text-text-body font-normal">
              {siteConfig.description[language] || siteConfig.description.bn}
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 sm:gap-4 pt-1">
              <Link
                href={siteConfig.admissionConfig.formRoute || "/admission/form"}
                className="btn-primary group text-sm sm:text-base"
              >
                <GraduationCap className="h-5 w-5 text-white" />
                <span>
                  {language === "bn"
                    ? "অনলাইন ভর্তি"
                    : language === "ar"
                      ? "القبول والتسجيل"
                      : "Online Admission"}
                </span>
                <ArrowUpRight className="h-4 w-4 opacity-90 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <Link
                href="/results"
                className="btn-secondary text-sm sm:text-base"
              >
                <FileCheck2 className="h-5 w-5 text-accent" />
                <span>
                  {language === "bn"
                    ? "ফলাফল দেখুন"
                    : language === "ar"
                      ? "النتائج"
                      : "Results"}
                </span>
              </Link>
            </div>
          </div>

          {/* RIGHT COLUMN: Islamic Archway Framed Campus Gallery (5 Cols) */}
          <div
            className="relative lg:col-span-5"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Outer Ornamental Arch Halo */}
            <div
              className="hidden sm:block absolute -inset-3 rounded-t-[140px] rounded-b-3xl border border-amber-400/40 bg-gradient-to-b from-primary/10 via-accent/10 to-white/60 pointer-events-none"
              aria-hidden="true"
            />

            {/* Main Archway Showcase Card */}
            <div className="relative overflow-hidden rounded-t-[130px] rounded-b-2xl border-2 border-border-soft bg-white p-2.5 shadow-[0_20px_50px_rgba(13,71,161,0.14)]">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-[118px] rounded-b-xl bg-primary/5">
                {HERO_SLIDES.map((slide, index) => (
                  <div
                    key={slide.src}
                    className={`absolute inset-0 transition-all duration-1000 ease-in-out ${index === currentSlide
                      ? "opacity-100 scale-100 z-0"
                      : "opacity-0 scale-105 pointer-events-none z-0"
                      }`}
                  >
                    <Image
                      src={slide.src}
                      alt={slide.titleEn}
                      fill
                      sizes="(max-width: 1024px) 100vw, 45vw"
                      priority={index === 0}
                      className="object-cover object-center transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                ))}

                {/* Subtle Bottom Readability Gradient */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent" />

                {/* Left / Right Slide Arrows */}
                <div className="absolute inset-x-3 top-1/2 z-10 flex -translate-y-1/2 items-center justify-between">
                  <button
                    type="button"
                    onClick={isArabic ? handleNext : handlePrev}
                    aria-label="Previous campus photo"
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white/85 text-primary shadow-md backdrop-blur-xs transition-colors hover:bg-white cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={isArabic ? handlePrev : handleNext}
                    aria-label="Next campus photo"
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white/85 text-primary shadow-md backdrop-blur-xs transition-colors hover:bg-white cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>


              </div>

              {/* Thumbnail Strip Below Main Arch Image */}
              <div className="mt-2.5 grid grid-cols-4 gap-2">
                {HERO_SLIDES.map((slide, idx) => {
                  const active = idx === currentSlide;
                  return (
                    <button
                      key={slide.src}
                      type="button"
                      onClick={() => setCurrentSlide(idx)}
                      aria-label={slide.titleEn}
                      className={`relative aspect-[16/10] overflow-hidden rounded-lg border-2 transition-all cursor-pointer ${active
                        ? "border-accent ring-2 ring-accent/25 scale-[1.02]"
                        : "border-transparent opacity-65 hover:opacity-100"
                        }`}
                    >
                      <Image
                        src={slide.src}
                        alt={slide.titleEn}
                        fill
                        sizes="120px"
                        className="object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* 3. Institutional 4-Pillar Highlights Bar */}
        <div className="mt-12 sm:mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.value}
                className="flex items-center gap-3.5 rounded-2xl border border-border-soft bg-white/90 p-4 shadow-xs backdrop-blur-xs transition-all hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-md"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface-tint text-primary border border-border-soft">
                  <Icon className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <p className="text-sm sm:text-base font-extrabold text-primary leading-snug">
                    {item.value}
                  </p>
                  <p className="text-xs font-medium text-text-body mt-0.5">
                    {item.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Ornamental Accent Line */}
      <div className="relative z-10 h-1.5 w-full bg-gradient-to-r from-primary via-amber-400 to-accent" />
    </section>
  );
}