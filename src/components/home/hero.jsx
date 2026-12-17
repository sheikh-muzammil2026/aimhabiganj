"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import siteConfig from "@/config/siteConfig";
import {
  GraduationCap,
  FileCheck2,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from "lucide-react";

export default function HeroSection() {
  const { language } = useLanguage();
  const isArabic = language === "ar";

  const heroSlides = [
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
      titleBn: "মেধা বিকাশ",
      titleAr: "الأنشطة اللاصفية وتنمية المهارات",
      titleEn: "Co-Curricular & Talent Development",
      subBn: "আদর্শ নেতৃত্ব ও চরিত্র গঠনের অঙ্গীকার",
      subAr: "بناء الشخصية والقيادة الأخلاقية",
      subEn: "Committed to Character & Moral Leadership",
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [heroSlides.length]);

  const activeSlide = heroSlides[currentSlide];

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const handlePrev = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + heroSlides.length) % heroSlides.length
    );
  };

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="relative w-full overflow-hidden -mt-[104px] sm:-mt-[112px] bg-surface-tint font-bornomala select-none"
    >
      {/* Dynamic Ambient Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(144, 202, 249, 0.55) 1.25px, transparent 1.25px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div
          className={`absolute -top-32 ${isArabic ? "left-0" : "right-0"
            } w-[600px] h-[600px] rounded-full bg-accent/10 blur-[140px]`}
        />
        <div
          className={`absolute bottom-0 ${isArabic ? "right-10" : "left-10"
            } w-[450px] h-[450px] rounded-full bg-primary/10 blur-[130px]`}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-surface-tint/60 via-transparent to-surface-tint" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 min-h-[760px] site-container pt-36 sm:pt-40 lg:pt-44 pb-16 sm:pb-20 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center w-full">
          {/* LEFT COLUMN: Modern Editorial Content (6 Cols) */}
          <div className="lg:col-span-6 space-y-6 lg:space-y-7">
            {/* Slogan Pill */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/80 backdrop-blur-md border border-border-soft shadow-sm">
              <Sparkles className="w-4 h-4 text-accent animate-pulse" />
              <span className="text-xs sm:text-sm font-bold text-primary tracking-wide">
                {siteConfig.slogan[language] || siteConfig.slogan.bn}
              </span>
            </div>

            {/* Hero Headline */}
            <div className="space-y-3">
              <h1 className="heading-primary text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-bold tracking-tight leading-[1.18]">
                {language === "bn"
                  ? siteConfig.name.bn
                  : language === "ar"
                    ? siteConfig.name.ar
                    : siteConfig.name.en}
              </h1>
              <div className="inline-flex items-center gap-2">
                <span className="h-[3px] w-10 rounded-full bg-accent" />
                <span className="text-lg sm:text-xl font-bold text-accent tracking-wider">
                  {siteConfig.name.short}
                </span>
              </div>
            </div>

            {/* Description */}
            <p className="text-sm sm:text-base md:text-[17px] text-text-body leading-relaxed max-w-xl font-normal">
              {siteConfig.description[language] || siteConfig.description.bn}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                href={siteConfig.admissionConfig.formRoute || "/admission/form"}
                className="btn-primary group text-sm sm:text-base shadow-lg shadow-primary/20"
              >
                <GraduationCap className="w-5 h-5 text-white" />
                <span>অনলাইন ভর্তি আবেদন</span>
                <ArrowUpRight className="w-4 h-4 opacity-90 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <Link
                href="/results"
                className="btn-secondary text-sm sm:text-base bg-white/80 backdrop-blur-sm"
              >
                <FileCheck2 className="w-5 h-5 text-accent" />
                <span>ফলাফল দেখুন</span>
              </Link>
            </div>

            {/* Subtle Secondary Link & Slide Progress Bar */}
            <div className="flex items-center justify-between gap-4 pt-4 border-t border-border-soft/60 max-w-md">
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:text-accent transition-colors"
              >
                <span>আমাদের সম্পর্কে জানুন</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>

              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-primary/70">
                  0{currentSlide + 1} / 0{heroSlides.length}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous slide"
                    className="w-8 h-8 rounded-full border border-border-soft bg-white hover:bg-primary hover:text-white flex items-center justify-center text-primary transition-colors shadow-xs"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next slide"
                    className="w-8 h-8 rounded-full border border-border-soft bg-white hover:bg-primary hover:text-white flex items-center justify-center text-primary transition-colors shadow-xs"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Unique Asymmetric Organic Showcase Card (6 Cols) */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[540px]">
              {/* Decorative Offset Back-Layer Shape */}
              <div
                className={`hidden sm:block absolute -inset-4 bg-gradient-to-tr from-primary/20 via-accent/20 to-border-soft/40 rounded-[5rem_1.5rem_4.5rem_2rem] transition-transform duration-700 ${isArabic ? "-rotate-2" : "rotate-2"
                  }`}
              />

              {/* Subtle Accent Ring */}
              <div
                className={`hidden sm:block absolute -top-6 ${isArabic ? "-left-6" : "-right-6"
                  } w-28 h-28 rounded-full border-2 border-dashed border-accent/40 pointer-events-none`}
              />

              {/* Main Organic Image Container (Not a rectangle, not a mehrab) */}
              <div className="relative aspect-[4/3] sm:aspect-[5/4] w-full overflow-hidden rounded-[4.5rem_1.25rem_5rem_1.75rem] border-4 border-white shadow-2xl bg-white">
                {heroSlides.map((slide, index) => (
                  <div
                    key={slide.src}
                    className={`absolute inset-0 transition-all duration-1000 ease-out ${index === currentSlide
                      ? "opacity-100 scale-100 z-0"
                      : "opacity-0 scale-110 pointer-events-none z-0"
                      }`}
                  >
                    <Image
                      src={slide.src}
                      alt={slide.titleEn}
                      fill
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      priority={index === 0}
                      className="object-cover object-center"
                    />
                  </div>
                ))}

                {/* Soft bottom vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent pointer-events-none" />

                {/* Floating Admission Badge (Top Corner) */}
                <div
                  className={`absolute top-5 ${isArabic ? "right-5" : "left-5"
                    } z-10 px-3.5 py-1.5 rounded-full bg-accent text-white text-xs font-bold shadow-lg border border-white/30`}
                >
                  {siteConfig.admissionConfig.badgeText[language] ||
                    siteConfig.admissionConfig.badgeText.bn}
                </div>
              </div>

              {/* Floating Glass Caption Card (Overlaps the organic frame) */}
              <div
                className={`relative sm:absolute sm:-bottom-6 ${isArabic ? "sm:-right-6" : "sm:-left-6"
                  } mt-4 sm:mt-0 z-20 max-w-[340px] p-4 rounded-2xl bg-white/90 backdrop-blur-xl border border-border-soft shadow-xl`}
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center shrink-0 font-bold text-xs shadow-sm">
                    {siteConfig.name.short}
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-sm font-bold text-primary leading-snug">
                      {language === "bn"
                        ? activeSlide.titleBn
                        : language === "ar"
                          ? activeSlide.titleAr
                          : activeSlide.titleEn}
                    </p>
                    <p className="text-xs text-text-body leading-snug">
                      {language === "bn"
                        ? activeSlide.subBn
                        : language === "ar"
                          ? activeSlide.subAr
                          : activeSlide.subEn}
                    </p>
                  </div>
                </div>

                {/* Minimal Indicator Dots */}
                <div className="flex items-center gap-1.5 mt-3 pt-2.5 border-t border-border-soft/60">
                  {heroSlides.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setCurrentSlide(idx)}
                      aria-label={`Slide ${idx + 1}`}
                      className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentSlide
                        ? "w-6 bg-accent"
                        : "w-2 bg-primary/20 hover:bg-primary/40"
                        }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Accent Line */}
      <div className="relative z-10 h-1 w-full bg-gradient-to-r from-primary via-accent to-border-soft" />
    </section>
  );
}