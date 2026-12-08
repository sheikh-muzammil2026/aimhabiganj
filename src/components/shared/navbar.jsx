"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LogOut,
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  User,
  LogIn,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { useLanguage } from "@/context/LanguageContext";
import siteConfig from "@/config/siteConfig";
import NavbarTicker from "./NavbarTicker";
import LanguageSwitcher from "./LanguageSwitcher";
import LinkPendingHint from "./LinkPendingHint";

const FIRST_SECTION_HASHES = new Set([
  "profile",
  "teachers",
  "timeline",
  "about",
  "hifz",
]);

export default function Navbar({ initialTickerNotices = [] }) {
  const { language, t } = useLanguage();
  const pathname = usePathname();
  const router = useRouter();
  const headerRef = useRef(null);

  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileOpenGroup, setMobileOpenGroup] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const { data: session } = authClient.useSession();
  const isLoggedIn = !!session?.user;
  const userRole = session?.user?.role;
  const isArabic = language === "ar";

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 16);
          ticking = false;
        });
        ticking = true;
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setActiveDropdown(null);
    setIsMobileMenuOpen(false);
    setMobileOpenGroup(null);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setActiveDropdown(null);
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setActiveDropdown(null);
        setIsMobileMenuOpen(false);
      }
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const handleLogout = async () => {
    setIsMobileMenuOpen(false);
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push("/login");
        },
      },
    });
  };

  const getDashboardPath = () => {
    if (!userRole) return "/dashboard";
    return `/dashboard/${userRole.toLowerCase()}`;
  };

  const scrollToElementCleanly = useCallback((hash) => {
    if (typeof window === "undefined" || !hash) return false;

    if (FIRST_SECTION_HASHES.has(hash)) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return true;
    }

    const element = document.getElementById(hash);
    if (!element) return false;

    const headerHeight = headerRef.current ? headerRef.current.offsetHeight : 76;
    const elementTop = element.getBoundingClientRect().top + window.scrollY;
    const targetY = Math.max(0, elementTop - headerHeight - 16);

    window.scrollTo({ top: targetY, behavior: "smooth" });
    return true;
  }, []);

  const handleSubmenuClick = (e, href) => {
    setActiveDropdown(null);
    setIsMobileMenuOpen(false);

    if (!href) return;

    const currentPath =
      typeof window !== "undefined" ? window.location.pathname : pathname;

    if (!href.includes("#")) {
      if (currentPath === href) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    const [targetPath, hash] = href.split("#");
    const normalizedTarget = targetPath || "/";

    if (currentPath === normalizedTarget) {
      const didScroll = scrollToElementCleanly(hash);
      if (didScroll) {
        e.preventDefault();
        window.history.pushState(null, "", href);
      }
    }
  };

  const menuItems = [
    { id: "home", name: t("menu.home"), href: "/" },
    {
      id: "about",
      name: t("menu.about"),
      href: "/about",
      basePath: "/about",
      dropdown: [
        { name: t("menu.profile"), href: "/about#profile" },
        { name: t("menu.founder"), href: "/about#founder" },
        { name: t("menu.vision"), href: "/about#vision" },
        { name: t("menu.committee"), href: "/about#committee" },
        { name: t("menu.features"), href: "/about#features" },
        { name: t("menu.roadmap"), href: "/about#roadmap" },
        { name: t("menu.policies"), href: "/about#policies" },
        { name: t("menu.faculty"), href: "/about#faculty" },
        { name: t("menu.staff"), href: "/about#staff" },
        { name: t("menu.roster"), href: "/about#roster" },
      ],
    },
    {
      id: "academics",
      name: t("menu.academics"),
      href: "/academics",
      basePath: "/academics",
      dropdown: [
        { name: t("menu.teachers"), href: "/academics#teachers" },
        { name: t("menu.levels"), href: "/academics#levels" },
        { name: t("menu.syllabus"), href: "/academics#syllabus" },
        { name: t("menu.co_curricular"), href: "/academics#co-curricular" },
        { name: t("menu.class_routine"), href: "/academics#class-routine" },
        { name: t("menu.exam_routine"), href: "/academics/routine/class-wise" },
      ],
    },
    {
      id: "departments",
      name: t("menu.departments"),
      href: "/#hifz",
      dropdown: [
        { name: t("menu.hifz"), href: "/#hifz" },
        { name: t("menu.academic_dept"), href: "/#academic" },
      ],
    },
    {
      id: "admission",
      name: t("menu.admission"),
      href: "/admission",
      basePath: "/admission",
      dropdown: [
        { name: t("menu.timeline"), href: "/admission#timeline" },
        { name: t("menu.test"), href: "/admission#test" },
        { name: t("menu.process"), href: "/admission#process" },
        { name: t("menu.fees"), href: "/admission#fees" },
        { name: t("menu.terms"), href: "/admission#terms" },
        { name: t("menu.online_form"), href: "/admission/form" },
      ],
    },
    {
      id: "hostel",
      name: t("menu.hostel"),
      href: "/hostel",
      basePath: "/hostel",
      dropdown: [
        { name: t("menu.hostel_about"), href: "/hostel#about" },
        { name: t("menu.hostel_directors"), href: "/hostel#directors" },
        { name: t("menu.hostel_rules"), href: "/hostel#rules" },
        { name: t("menu.hostel_chart"), href: "/hostel#chart" },
        { name: t("menu.hostel_routine"), href: "/hostel#routine" },
      ],
    },
    {
      id: "contact",
      name: t("menu.contact"),
      href: "/contact",
      basePath: "/contact",
      dropdown: [
        { name: t("menu.contact_info"), href: "/contact" },
        { name: t("menu.feedback"), href: "/contact#feedback" },
      ],
    },
  ];

  const isMenuActive = (item) => {
    if (item.basePath) return pathname?.startsWith(item.basePath);
    if (item.href && !item.href.includes("#")) return pathname === item.href;
    return false;
  };

  const institutionName =
    language === "bn"
      ? siteConfig.name.bn
      : language === "ar"
        ? siteConfig.name.ar
        : siteConfig.name.en;

  return (
    <header
      ref={headerRef}
      dir={isArabic ? "rtl" : "ltr"}
      className={`sticky top-0 left-0 right-0 z-50 w-full font-bornomala print:hidden transition-all duration-300 ${isScrolled
          ? "bg-primary/95 backdrop-blur-xl shadow-[0_8px_28px_rgba(13,71,161,0.32)]"
          : "bg-primary shadow-md shadow-primary/20"
        }`}
    >
      {/* Top Gold-Accent Hairline */}
      <div className="h-[3px] w-full bg-gradient-to-r from-accent via-amber-400 to-accent" />

      {/* Main Full-Width Navigation Bar */}
      <div className="w-full border-b border-white/12 text-white">
        <div className="site-container">
          <div
            className={`flex items-center justify-between gap-3 transition-all duration-300 ${isScrolled ? "py-2" : "py-2.5 sm:py-3"
              }`}
          >
            {/* 1. Left: Institutional Emblem + Name */}
            <Link
              href="/"
              onClick={(e) => handleSubmenuClick(e, "/")}
              className="group flex items-center gap-2.5 sm:gap-3 shrink-0 cursor-pointer"
            >
              <div className="relative h-10 w-10 sm:h-11 sm:w-11 shrink-0 overflow-hidden rounded-full bg-white ring-2 ring-amber-300/80 shadow-sm transition-transform duration-200 group-hover:scale-105">
                <Image
                  src={siteConfig.assets.logo}
                  alt={`${siteConfig.name.short} Logo`}
                  fill
                  sizes="44px"
                  className="object-cover"
                  priority
                />
              </div>

              <div className="flex flex-col leading-tight">
                <span className="text-sm sm:text-base xl:text-[17px] font-extrabold tracking-tight text-white group-hover:text-border-soft transition-colors line-clamp-1">
                  {institutionName}
                </span>
                <span className="hidden sm:block text-[11px] font-medium text-border-soft/90 truncate max-w-[230px]">
                  {siteConfig.slogan?.[language] || siteConfig.name.short}
                </span>
              </div>
            </Link>

            {/* 2. Center: Desktop Navigation Links (lg+) */}
            <nav
              aria-label="Main Navigation"
              className="hidden lg:flex items-center justify-center gap-1 xl:gap-2 flex-1 px-2"
            >
              {menuItems.map((item) => {
                const active = isMenuActive(item);
                const isOpen = activeDropdown === item.id;

                return (
                  <div
                    key={item.id}
                    className="relative group"
                    onMouseEnter={() =>
                      item.dropdown && setActiveDropdown(item.id)
                    }
                    onMouseLeave={() =>
                      item.dropdown && setActiveDropdown(null)
                    }
                  >
                    {item.dropdown ? (
                      <>
                        <div
                          className={`flex items-center gap-1 rounded-xl px-2.5 xl:px-3 py-1.5 transition-all select-none ${active
                              ? "bg-white/15 text-white font-bold shadow-2xs"
                              : "text-surface-tint/90 hover:bg-white/10 hover:text-white font-medium"
                            }`}
                        >
                          <Link
                            href={item.href}
                            onClick={(e) => handleSubmenuClick(e, item.href)}
                            className="text-[13.5px] xl:text-[14.5px] whitespace-nowrap cursor-pointer"
                          >
                            {item.name}
                          </Link>
                          <button
                            type="button"
                            aria-label={`${item.name} menu`}
                            aria-expanded={isOpen}
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveDropdown(isOpen ? null : item.id);
                            }}
                            className="p-0.5 focus:outline-none cursor-pointer"
                          >
                            <ChevronDown
                              className={`h-3.5 w-3.5 transition-transform duration-200 ${isOpen
                                  ? "rotate-180 text-amber-300"
                                  : "text-border-soft/80 group-hover:text-white group-hover:rotate-180"
                                }`}
                            />
                          </button>
                        </div>

                        {/* Dropdown Popover */}
                        <div
                          className={`absolute ltr:left-0 rtl:right-0 top-full pt-2 w-60 z-[90] transition-all duration-200 ${isOpen
                              ? "opacity-100 visible translate-y-0 pointer-events-auto"
                              : "opacity-0 invisible translate-y-1 pointer-events-none group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:pointer-events-auto"
                            }`}
                        >
                          <div className="rounded-xl border border-border-soft/35 bg-primary/98 p-1.5 text-white shadow-2xl backdrop-blur-xl space-y-0.5">
                            {item.dropdown.map((sub, i) => (
                              <Link
                                key={i}
                                href={sub.href}
                                onClick={(e) => handleSubmenuClick(e, sub.href)}
                                className="group/sub flex items-center justify-between rounded-lg px-3 py-2 text-[13px] font-medium text-surface-tint hover:bg-accent hover:text-white transition-colors"
                              >
                                <span>{sub.name}</span>
                                <ChevronRight className="h-3.5 w-3.5 text-border-soft group-hover/sub:text-white rtl:rotate-180 transition-colors" />
                              </Link>
                            ))}
                          </div>
                        </div>
                      </>
                    ) : (
                      <Link
                        href={item.href}
                        onClick={(e) => handleSubmenuClick(e, item.href)}
                        className={`block rounded-xl px-2.5 xl:px-3 py-1.5 text-[13.5px] xl:text-[14.5px] whitespace-nowrap transition-all ${active
                            ? "bg-white/15 text-white font-bold shadow-2xs"
                            : "text-surface-tint/90 hover:bg-white/10 hover:text-white font-medium"
                          }`}
                      >
                        {item.name}
                      </Link>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* 3. Right: Language, Auth Actions & Mobile Drawer Toggle */}
            <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
              <LanguageSwitcher />

              {/* Desktop / Tablet Auth Actions */}
              <div className="hidden sm:flex items-center gap-1.5">
                {isLoggedIn ? (
                  <>
                    <Link
                      href={getDashboardPath()}
                      title={t("menu.dashboard")}
                      className="relative inline-flex items-center gap-2 rounded-xl border border-white/25 bg-accent hover:bg-accent-hover px-3.5 py-2 text-xs sm:text-sm font-bold text-white shadow-sm transition-all cursor-pointer"
                    >
                      <User className="h-4 w-4 text-white" />
                      <span className="hidden xl:inline">
                        {t("menu.dashboard")}
                      </span>
                      <LinkPendingHint className="absolute top-1 right-1 bg-white" />
                    </Link>

                    <button
                      type="button"
                      onClick={handleLogout}
                      title={t("menu.logout") || "Logout"}
                      aria-label={t("menu.logout") || "Logout"}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-rose-300/30 bg-rose-500/15 text-rose-200 hover:bg-rose-500 hover:text-white transition-colors cursor-pointer"
                    >
                      <LogOut className="h-4 w-4" />
                    </button>
                  </>
                ) : (
                  <Link
                    href="/login"
                    title={t("menu.login")}
                    className="relative inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-accent hover:bg-accent-hover px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-bold text-white shadow-sm transition-all cursor-pointer"
                  >
                    <LogIn className="h-4 w-4" />
                    <span>{t("menu.login")}</span>
                    <LinkPendingHint className="absolute top-1 right-1 bg-white" />
                  </Link>
                )}
              </div>

              {/* Mobile & Tablet Hamburger Trigger (< lg) */}
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                aria-label={isMobileMenuOpen ? "Close Menu" : "Open Menu"}
                aria-expanded={isMobileMenuOpen}
                className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
              >
                {isMobileMenuOpen ? (
                  <X className="h-5 w-5 text-amber-300" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Notice Ticker Bar */}
      <div className="w-full bg-primary/95 border-b border-white/10">
        <div className="site-container py-1">
          <NavbarTicker initialTickerNotices={initialTickerNotices} />
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer (< lg) */}
      {isMobileMenuOpen && (
        <div className="lg:hidden w-full border-b border-border-soft/30 bg-primary text-white shadow-2xl max-h-[calc(100vh-110px)] overflow-y-auto">
          <div className="site-container py-4 space-y-2">
            {menuItems.map((item) => {
              const active = isMenuActive(item);
              const groupOpen = mobileOpenGroup === item.id;

              return (
                <div
                  key={item.id}
                  className="rounded-xl border border-white/10 bg-white/5 overflow-hidden"
                >
                  {item.dropdown ? (
                    <>
                      <div className="flex items-center justify-between">
                        <Link
                          href={item.href}
                          onClick={(e) => handleSubmenuClick(e, item.href)}
                          className={`flex-1 px-4 py-3 text-sm font-bold ${active ? "text-amber-300" : "text-white"
                            }`}
                        >
                          {item.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() =>
                            setMobileOpenGroup(groupOpen ? null : item.id)
                          }
                          aria-label={`Expand ${item.name}`}
                          className="px-4 py-3 text-border-soft hover:text-white cursor-pointer"
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${groupOpen ? "rotate-180 text-amber-300" : ""
                              }`}
                          />
                        </button>
                      </div>

                      {groupOpen && (
                        <div className="border-t border-white/10 bg-black/15 px-3 py-2 space-y-1">
                          {item.dropdown.map((sub, i) => (
                            <Link
                              key={i}
                              href={sub.href}
                              onClick={(e) => handleSubmenuClick(e, sub.href)}
                              className="flex items-center justify-between rounded-lg px-3 py-2 text-xs sm:text-sm font-medium text-surface-tint hover:bg-accent hover:text-white transition-colors"
                            >
                              <span>{sub.name}</span>
                              <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" />
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={(e) => handleSubmenuClick(e, item.href)}
                      className={`block px-4 py-3 text-sm font-bold ${active ? "text-amber-300" : "text-white"
                        }`}
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              );
            })}

            {/* Mobile Auth Footer */}
            <div className="pt-2 border-t border-white/15 flex items-center gap-2">
              {isLoggedIn ? (
                <>
                  <Link
                    href={getDashboardPath()}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-accent hover:bg-accent-hover px-4 py-2.5 text-sm font-bold text-white"
                  >
                    <User className="h-4 w-4" />
                    <span>{t("menu.dashboard")}</span>
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-rose-300/30 bg-rose-500/20 px-4 py-2.5 text-sm font-bold text-rose-200 hover:bg-rose-500 hover:text-white cursor-pointer"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>{t("menu.logout") || "Logout"}</span>
                  </button>
                </>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-accent hover:bg-accent-hover px-4 py-2.5 text-sm font-bold text-white"
                >
                  <LogIn className="h-4 w-4" />
                  <span>{t("menu.login")}</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}