/**
 * ==============================================================================
 * CENTRALIZED INSTITUTIONAL CONFIGURATION & WHITE-LABEL BRANDING
 * ==============================================================================
 * Developed by: MTM Tech BD (https://mtmtechbd.com)
 *
 * SINGLE SOURCE OF TRUTH — HOW TO REBRAND FOR A NEW MADRASAH IN 2 MINUTES:
 * 1. Update ONLY this file (`src/config/siteConfig.js`) with the new institution's
 *    identity, contacts, address, SEO, logo/signatures, campus GPS, and copy.
 * 2. Update ONLY `src/app/globals.css` with the new institution's palette tokens
 *    and `.woff2` font declarations.
 *
 * Zero page or component files need to be modified when cloning for a new client.
 * ==============================================================================
 */

export const siteConfig = {
  // ---------------------------------------------------------------------------
  // 1. INSTITUTION IDENTITY (Multilingual: Bengali, English, Arabic)
  // ---------------------------------------------------------------------------
  name: {
    bn: "আস-সালাম আইডিয়াল মাদরাসা",
    en: "As-Salam Ideal Madrasah",
    ar: "مدرسة السلام النموذجية",
    short: "AIM",
    shortBn: "এইম",
    initials: "AS",
    fullBn: "আস-সালাম আইডিয়াল মাদরাসা (এইম), হবিগঞ্জ",
    fullEn: "As-Salam Ideal Madrasah (AIM), Habiganj",
    fullAr: "مدرسة السلام النموذجية، حبيغنج",
    headerBn: "আস-সালাম আইডিয়াল মাদরাসা (এইম)",
    headerEn: "As-Salam Ideal Madrasah (AIM)",
    upperEn: "AS-SALAM IDEAL MADRASAH (AIM)",
  },

  slogan: {
    bn: "দ্বীনি ও আধুনিক শিক্ষার এক অপূর্ব সমন্বয়",
    en: "Aim for Ultimate Success",
    ar: "الجمع بين الأصالة الشرعية والتميز الأكاديمي",
    taglineBn: "জ্ঞানের আলোয় আলোকিত হোক আগামী প্রজন্ম",
    taglineEn: "Illuminating the Next Generation with Sacred & Modern Knowledge",
    taglineAr: "نبني أجيالاً متفوقة بالعلم والإيمان والأخلاق",
  },

  description: {
    bn: "দ্বীনি ও আধুনিক শিক্ষার এক অপূর্ব সমন্বয়। অভিজ্ঞ উলামায়ে কেরাম ও দক্ষ শিক্ষকমণ্ডলী দ্বারা পরিচালিত হবিগঞ্জের একটি নির্ভরযোগ্য ও যুগোপযোগী দ্বীনি শিক্ষা প্রতিষ্ঠান।",
    en: "A distinguished blend of authentic Islamic scholarship and modern education. Managed by experienced Ulama and dedicated faculty in Habiganj.",
    ar: "منظومة تعليمية رائدة تجمع بين الأصالة الشرعية والتميز الأكاديمي الحديث تحت إشراف نخبة من العلماء والأساتذة المتخصصين في حبيغنج.",
    shortBn:
      "আধুনিক ও সুশৃঙ্খল আবাসন ব্যবস্থাসহ একাডেমিক শিক্ষা ও হিফজ শিক্ষার এক অনন্য প্রতিষ্ঠান, হবিগঞ্জ।",
    shortEn:
      "A distinguished institution combining authentic Hifz and modern academic education with disciplined residential facilities in Habiganj.",
  },

  establishedYear: {
    bn: "২০১৮",
    en: "2018",
    displayBn: "২০১৮ খ্রিষ্টাব্দ",
    displayEn: "Est. 2018",
  },

  eiin: "139000",
  registrationNo: {
    bn: "রেজি নং: ১২৩৪৫৬",
    en: "Reg No: 123456",
  },

  academicSession: {
    currentBn: "২০২৬",
    currentEn: "2026",
    upcomingBn: "২০২৭",
    upcomingEn: "2027",
  },

  // ---------------------------------------------------------------------------
  // 2. SEO & METADATA CONFIGURATION
  // ---------------------------------------------------------------------------
  seo: {
    siteUrl:
      process.env.NEXT_PUBLIC_SITE_URL || "https://aimhabiganj.vercel.app",
    defaultTitle:
      "As-Salam Ideal Madrasah (AIM) | আস-সালাম আইডিয়াল মাদরাসা (এইম)",
    titleTemplate: "%s | As-Salam Ideal Madrasah (AIM)",
    ogImage: "/og-image.png",
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: "As-Salam Ideal Madrasah Banner",
    locale: "bn_BD",
    keywords: [
      "aimhabiganj",
      "As-Salam Ideal Madrasah (AIM)",
      "আস-সালাম আইডিয়াল মাদরাসা (এইম)",
      "হবিগঞ্জ মাদ্রাসা",
      "Hifz Madrasah Habiganj",
      "Habiganj Islamic School",
      "হবিগঞ্জ হিফজ মাদ্রাসা",
      "best madrasah in habiganj",
      "ইসলামিক শিক্ষা হবিগঞ্জ",
    ],
  },

  // ---------------------------------------------------------------------------
  // 3. BRANDING, MEDIA & FONT ASSETS
  // ---------------------------------------------------------------------------
  assets: {
    logo: "/aimlogo1.png",
    favicon: "/favicon.ico",
    favicon16: "/favicon-16x16.png",
    favicon32: "/favicon-32x32.png",
    appleTouchIcon: "/apple-touch-icon.png",
    manifest: "/site.webmanifest",
    banner: "/banner.png",
    bannerRoutine: "/banner_routine.png",
    bannerWithLogo: "/bannerWithLogo.jpeg",
    principalSignature: "/principle's_signature.jpg",
    controllerSignature: "/anarul.png",
    controllerSignatureAlt: "/anarul's_signature.jpg",
    sealImage: "/aimlogo1.png",
    defaultAvatar: "/default-avatar.png",
    loginBackground: "/loginBackground.png",
    registerBackground: "/bg-register.png",
    fonts: {
      bornomalaRegular: "/fonts/Bornomala-Regular.woff2",
      bornomalaBold: "/fonts/Bornomala-Bold.woff2",
      ubuntuSans: "/fonts/UbuntuSans.woff2",
    },
  },

  heroSlides: [
    {
      image: "/slider/slide1.jpg",
      titleBn: "দ্বীনি শিক্ষার এক অনন্য নির্ভরযোগ্য প্রতিষ্ঠান",
      titleEn: "A Trusted Sanctuary for Authentic Islamic Education",
      titleAr: "صرح تعليمي رائد وموثوق للتعليم الشرعي والأكاديمي",
      subtitleBn: "জ্ঞানের আলোয় আলোকিত হোক আগামী প্রজন্ম",
      subtitleEn:
        "Illuminating the Future Generation with Knowledge and Ethics",
      subtitleAr: "نبني أجيالاً متفوقة بالعلم والإيمان والأخلاق",
    },
    {
      image: "/slider/slide2.jpg",
      titleBn: "আধুনিক ও সুশৃঙ্খল আবাসন ব্যবস্থা",
      titleEn: "Modern & Disciplined Residential Hostel Facilities",
      titleAr: "سكن داخلي متميز وبيئة تربوية راقية",
      subtitleBn: "ছাত্রদের মননশীল ও নৈতিক বিকাশে আমরা অঙ্গীকারাবদ্ধ",
      subtitleEn: "Committed to Spiritual Character and Academic Excellence",
      subtitleAr: "ملتزمون بغرس السلوك القويم والتميز المستمر",
    },
    {
      image: "/slider/slide3.jpg",
      titleBn: "হিফজ ও একাডেমিক শিক্ষার চমৎকার সমন্বয়",
      titleEn: "Seamless Integration of Hifzul Quran & Modern Academics",
      titleAr: "تكامل فريد بين تحفيظ القرآن الكريم والتعليم الحديث",
      subtitleBn: "অভিজ্ঞ উলামা ও দক্ষ শিক্ষক মণ্ডলী দ্বারা পরিচালিত",
      subtitleEn: "Guided by Master Huffaz and Experienced Academic Faculty",
      subtitleAr: "تحت إشراف نخبة من الحفاظ والقراء والأساتذة المتخصصين",
    },
  ],

  // ---------------------------------------------------------------------------
  // 4. CONTACT & LOCATION INFO
  // ---------------------------------------------------------------------------
  contacts: {
    phone: ["01316-209201", "01748-868161"],
    phoneBn: ["০১৩১৬-২০৯২০১", "০১৭৪৮-৮৬৮১৬১"],
    primaryPhone: "01748-868161",
    primaryPhoneIntl: "+880 1748-868161",
    primaryPhoneBn: "০১৭৪৮-৮৬৮১৬১",
    officePhone: "01316-209201",
    officePhoneBn: "০১৩১৬-২০৯২০১",
    whatsapp: "01748-868161",
    whatsappRaw: "8801748868161",
    whatsappBn: "০১৭৪৮-৮৬৮১৬১",
    email: "aimhabiganj@gmail.com",
    website: "https://aimhabiganj.com",
    domain: "aimhabiganj.com",
  },

  address: {
    bn: "দক্ষিণ শ্যামলী, হবিগঞ্জ সদর, হবিগঞ্জ, সিলেট, বাংলাদেশ।",
    en: "Dakshin Shyamoli, Habiganj Sadar, Habiganj, Sylhet, Bangladesh.",
    ar: "داكشين شامولي، حبيغنج صدر، حبيغنج، سيلهت، بنغلاديش.",
    shortBn: "হবিগঞ্জ, বাংলাদেশ",
    shortEn: "Habiganj, Bangladesh",
    shortAr: "حبيغنج، بنغلاديش",
    campusAddressBn: "হবিগঞ্জ সদর, হবিগঞ্জ, বাংলাদেশ",
    district: "হবিগঞ্জ",
    districtEn: "Habiganj",
    division: "সিলেট",
    divisionEn: "Sylhet",
    country: "বাংলাদেশ",
    countryEn: "Bangladesh",
  },

  campus: {
    latitude: parseFloat(process.env.NEXT_PUBLIC_MADRASA_LAT || "24.381197"),
    longitude: parseFloat(process.env.NEXT_PUBLIC_MADRASA_LNG || "91.416974"),
    radiusMeters: parseFloat(process.env.NEXT_PUBLIC_MADRASA_RADIUS || "200"),
    maxAllowedAccuracyMeters: 500,
    accuracyToleranceMeters: 50,
    nameBn: "আস-সালাম আইডিয়াল মাদরাসা (AIM) ক্যাম্পাস",
    nameEn: "As-Salam Ideal Madrasah (AIM) Campus",
    timezone: "Asia/Dhaka",
  },

  officeHours: {
    bn: "শনিবার - বৃহস্পতিবার: সকাল ৮:০০ - বিকাল ৫:০০ (শুক্রবার বন্ধ)",
    en: "Saturday - Thursday: 8:00 AM - 5:00 PM (Friday Closed)",
    ar: "السبت - الخميس: ٨:٠٠ ص - ٥:٠٠ م (الجمعة عطلة)",
  },

  googleMapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3648.749444583196!2d91.416805!3d24.380722!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDIyJzUwLjYiTiA5McKwMjUnMDAuNSJF!5e0!3m2!1sen!2sbd!4v1620000000000!5m2!1sen!2sbd",

  // ---------------------------------------------------------------------------
  // 5. SOCIAL MEDIA & DEVELOPER CREDIT
  // ---------------------------------------------------------------------------
  socials: {
    facebook: "https://www.facebook.com/p/AIM-Habiganj-100062973924471/",
    facebookHandle: "aimhabiganj",
    youtube: "http://www.youtube.com/@aimhabiganj",
    youtubeHandle: "@aimhabiganj",
    whatsapp: "https://wa.me/8801748868161",
  },

  developer: {
    name: "MTM Tech BD",
    shortName: "MTM Tech",
    url: "https://mtmtechbd.com",
    creditText: {
      bn: "কারিগরি সহযোগিতায়",
      en: "Developed by",
      ar: "تطوير بواسطة",
    },
  },

  // ---------------------------------------------------------------------------
  // 6. ADMISSION CONFIGURATION & NOTICES
  // ---------------------------------------------------------------------------
  admissionConfig: {
    isOpen: true,
    academicYearBn: "২০২৭",
    academicYearEn: "2027",
    formRoute: "/admission/form",
    badgeText: {
      bn: "নতুন শিক্ষাবর্ষে ভর্তি চলছে",
      en: "Admissions Open for New Session",
      ar: "باب القبول والتسجيل مفتوح",
    },
    urgentNoticeBn:
      "📢 আস-সালাম আইডিয়াল মাদরাসা (এইম)-এ নতুন শিক্ষাবর্ষে নূরানী, নাজেরা, হিফজ ও একাডেমিক বিভাগে ভর্তি চলছে! আসন সংখ্যা সীমিত।",
    urgentNoticeEn:
      "📢 Admissions are now open for Noorani, Nazera, Hifz, and Academic sections at As-Salam Ideal Madrasah! Limited seats available.",
    urgentNoticeAr:
      "📢 القبول مفتوح لقسمي تحفيظ القرآن الكريم والأكاديمي للعام الدراسي الجديد في مدرسة السلام النموذجية! المقاعد محدودة.",
  },

  // ---------------------------------------------------------------------------
  // 7. ACADEMICS, PRINT, ID CARD & ASSISTANT DEFAULTS
  // ---------------------------------------------------------------------------
  academics: {
    strictClassOrder: [
      "প্লে",
      "নার্সারি",
      "প্রথম",
      "দ্বিতীয়",
      "তৃতীয়",
      "চতুর্থ",
      "পঞ্চম",
      "ষষ্ঠ",
      "সপ্তম",
      "অষ্টম",
      "নবম",
      "দশম",
      "কায়দা/আমপারা",
      "নাজেরা",
      "সবক",
      "শুনানি",
      "হিফজ",
    ],
    defaultExamLabelBn: "২য় সাময়িক পরীক্ষা",
  },

  roles: {
    principal: "প্রিন্সিপাল",
    principalEn: "Principal",
    controller: "পরীক্ষা নিয়ন্ত্রক",
    controllerEn: "Controller of Examinations",
    preparer: "প্রস্তুতকারী / অফিস সহকারী",
    guardian: "অভিভাবকের স্বাক্ষর",
    accountant: "হিসাবরক্ষক",
  },

  idCard: {
    orgCode: "AIM",
    lostReturnNoteEn:
      "If found, please return this card to the Madrasah Office or contact the official number listed below.",
    lostReturnNoteBn:
      "কার্ডটি হারানো অবস্থায় পাওয়া গেলে অনুগ্রহ করে মাদরাসা অফিসে জমা দিন অথবা নিচের নম্বরে যোগাযোগ করুন।",
    whatsappDefaultMessage:
      "আসসালামু আলাইকুম, আমি প্রতিষ্ঠান সম্পর্কে জানতে চাই।",
  },

  assistant: {
    chatbotWelcomeBn:
      "আস-সালামু আলাইকুম! আমি আস-সালাম আইডিয়াল মাদরাসার এআই সহকারী। ভর্তি, শিক্ষা কার্যক্রম, আবাসন বা নোটিশ সম্পর্কে যেকোনো প্রশ্ন করুন।",
    fatwaHeaderBadgeBn: "শরয়ী ফতোয়া অনুসন্ধান ও রেফারেন্স সেবা",
  },

  // ---------------------------------------------------------------------------
  // 8. PDF THEME BRIDGE (For @react-pdf/renderer documents which cannot read CSS vars)
  // Keep in sync with `src/app/globals.css` `:root` palette when rebranding.
  // ---------------------------------------------------------------------------
  pdfTheme: {
    primary: "#0D47A1",
    primaryDark: "#0A3880",
    accent: "#2196F3",
    accentHover: "#1976D2",
    borderSoft: "#90CAF9",
    surfaceTint: "#E3F2FD",
    surfaceSubtle: "#F8FAFC",
    textBody: "#1E293B",
    textMuted: "#475569",
    white: "#FFFFFF",
    black: "#000000",
    goldAccent: "#C5A059",
    danger: "#DC2626",
    success: "#047857",
    fonts: {
      bnRegular: "/fonts/Bornomala-Regular.woff2",
      bnBold: "/fonts/Bornomala-Bold.woff2",
      enRegular: "/fonts/UbuntuSans.woff2",
    },
  },

  // ---------------------------------------------------------------------------
  // 9. MARKSHEET COLOR THEMES (Mirrors `src/app/globals.css` CSS variables)
  // ---------------------------------------------------------------------------
  marksheetThemes: {
    semester: {
      borderOuter: "#C5A059",
      borderInner: "#C5A059",
      surface: "#FDFBF7",
      badgeBg: "#082C66",
      badgeText: "#FFFDF7",
      accentText: "#082C66",
    },
    ct: {
      borderOuter: "#0D47A1",
      borderInner: "#2196F3",
      borderSoft: "#90CAF9",
      surface: "#E3F2FD",
      surfaceSubtle: "#F5FAFF",
      badgeBg: "#0D47A1",
      badgeText: "#FFFFFF",
      accentText: "#0D47A1",
    },
    modelTest: {
      primary: "#6D1B3B",
      dark: "#4A1027",
      accent: "#AD3B63",
      borderSoft: "#E2B8C7",
      surface: "#FCF2F5",
      surfaceSubtle: "#FDF8FA",
      badgeText: "#FEF3C7",
    },
  },
};

/**
 * Localized helper function to retrieve translated field cleanly
 * @param {Object|string} fieldObject - e.g. siteConfig.name
 * @param {string} lang - 'bn' | 'en' | 'ar'
 * @param {string} fallback - 'bn'
 * @returns {string}
 */
export function getSiteText(fieldObject, lang = "bn", fallback = "bn") {
  if (!fieldObject) return "";
  if (typeof fieldObject === "string") return fieldObject;
  return fieldObject[lang] || fieldObject[fallback] || fieldObject.bn || "";
}

/**
 * Builds Next.js App Router metadata dynamically from siteConfig.
 * @param {Object} [overrides]
 */
export function getSiteMetadata(overrides = {}) {
  const baseUrl = siteConfig.seo.siteUrl;
  const title = overrides.title || {
    default: siteConfig.seo.defaultTitle,
    template: siteConfig.seo.titleTemplate,
  };
  const description = overrides.description || siteConfig.description.shortBn;

  return {
    metadataBase: new URL(baseUrl),
    title,
    description,
    keywords: overrides.keywords || siteConfig.seo.keywords,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      title:
        typeof title === "string" ? title : siteConfig.seo.defaultTitle,
      description,
      url: baseUrl,
      siteName: siteConfig.name.headerEn,
      images: [
        {
          url: siteConfig.seo.ogImage,
          width: siteConfig.seo.ogImageWidth,
          height: siteConfig.seo.ogImageHeight,
          alt: siteConfig.seo.ogImageAlt,
        },
      ],
      locale: siteConfig.seo.locale,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: siteConfig.name.fullEn,
      description,
      images: [siteConfig.seo.ogImage],
    },
    alternates: {
      canonical: baseUrl,
    },
  };
}

/**
 * Resolves `{{path.to.value}}` placeholders inside locale strings using siteConfig.
 * Example: "{{name.headerBn}} মেনু" -> "আস-সালাম আইডিয়াল মাদরাসা (এইম) মেনু"
 */
export function interpolateSiteTokens(value) {
  if (typeof value !== "string" || !value.includes("{{")) {
    return value;
  }
  return value.replace(/\{\{\s*([a-zA-Z0-9_.]+)\s*\}\}/g, (_, tokenPath) => {
    const parts = tokenPath.split(".");
    let cur = siteConfig;
    for (const part of parts) {
      if (cur && typeof cur === "object" && part in cur) {
        cur = cur[part];
      } else {
        return "";
      }
    }
    return cur == null ? "" : String(cur);
  });
}

export default siteConfig;
