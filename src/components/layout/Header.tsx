"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { cn } from "@/lib/utils";

const services = [
  { key: "logoDesign", href: "/services/logo-design" },
  { key: "webDesign", href: "/services/web-design" },
  { key: "webDevelopment", href: "/services/web-development" },
  { key: "ecommerce", href: "/services/ecommerce" },
  { key: "mobileApp", href: "/services/mobile-app" },
  { key: "digitalMarketing", href: "/services/digital-marketing" },
  { key: "seo", href: "/services/seo" },
  { key: "animation", href: "/services/animation" },
];

export function Header() {
  const locale = useLocale();
  const t = useTranslations("nav");
  const tServices = useTranslations("services.services");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: t("home"), href: `/${locale}` },
    { label: t("about"), href: `/${locale}/about` },
    { label: t("services"), href: `/${locale}/services`, hasDropdown: true },
    { label: t("portfolio"), href: `/${locale}/portfolio` },
    { label: t("packages"), href: `/${locale}/packages` },
    { label: t("blog"), href: `/${locale}/blog` },
    { label: t("contact"), href: `/${locale}/contact` },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-background/95 backdrop-blur-md shadow-md"
          : "bg-transparent"
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href={`/${locale}`} className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-xl">D</span>
            </div>
            <span className="font-bold text-xl hidden sm:block">
              Digital Services
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <div key={item.href} className="relative group">
                {item.hasDropdown ? (
                  <button
                    className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
                    onClick={() => setIsServicesOpen(!isServicesOpen)}
                    onMouseEnter={() => setIsServicesOpen(true)}
                    onMouseLeave={() => setIsServicesOpen(false)}
                  >
                    {item.label}
                    <ChevronDown className="h-4 w-4" />
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    className="px-4 py-2 text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
                  >
                    {item.label}
                  </Link>
                )}

                {/* Services Dropdown */}
                {item.hasDropdown && (
                  <div
                    className={cn(
                      "absolute top-full left-0 w-64 bg-background border rounded-lg shadow-lg py-2 transition-all duration-200",
                      isServicesOpen
                        ? "opacity-100 visible translate-y-0"
                        : "opacity-0 invisible -translate-y-2"
                    )}
                    onMouseEnter={() => setIsServicesOpen(true)}
                    onMouseLeave={() => setIsServicesOpen(false)}
                  >
                    {services.map((service) => (
                      <Link
                        key={service.key}
                        href={`/${locale}${service.href}`}
                        className="block px-4 py-2 text-sm hover:bg-accent transition-colors"
                      >
                        {tServices(`${service.key}.title`)}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Right side actions */}
          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <Button asChild className="hidden sm:inline-flex">
              <Link href={`/${locale}/quote`}>{t("getQuote")}</Link>
            </Button>

            {/* Mobile menu button */}
            <button
              className="lg:hidden p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden py-4 border-t">
            <nav className="flex flex-col gap-2">
              {navItems.map((item) => (
                <div key={item.href}>
                  <Link
                    href={item.href}
                    className="block px-4 py-2 text-sm font-medium hover:bg-accent rounded-lg transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                  {item.hasDropdown && (
                    <div className="pl-4">
                      {services.map((service) => (
                        <Link
                          key={service.key}
                          href={`/${locale}${service.href}`}
                          className="block px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {tServices(`${service.key}.title`)}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="px-4 pt-2">
                <Button asChild className="w-full">
                  <Link href={`/${locale}/quote`}>{t("getQuote")}</Link>
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
