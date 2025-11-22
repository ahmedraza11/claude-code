"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  Mail,
  Phone,
  MapPin,
  Send,
} from "lucide-react";

export function Footer() {
  const locale = useLocale();
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  const tServices = useTranslations("services.services");

  const quickLinks = [
    { label: tNav("home"), href: `/${locale}` },
    { label: tNav("about"), href: `/${locale}/about` },
    { label: tNav("services"), href: `/${locale}/services` },
    { label: tNav("portfolio"), href: `/${locale}/portfolio` },
    { label: tNav("blog"), href: `/${locale}/blog` },
    { label: tNav("contact"), href: `/${locale}/contact` },
  ];

  const services = [
    { label: tServices("webDesign.title"), href: `/${locale}/services/web-design` },
    { label: tServices("webDevelopment.title"), href: `/${locale}/services/web-development` },
    { label: tServices("mobileApp.title"), href: `/${locale}/services/mobile-app` },
    { label: tServices("ecommerce.title"), href: `/${locale}/services/ecommerce` },
    { label: tServices("digitalMarketing.title"), href: `/${locale}/services/digital-marketing` },
    { label: tServices("seo.title"), href: `/${locale}/services/seo` },
  ];

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Youtube, href: "#", label: "YouTube" },
  ];

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Company Info */}
          <div className="space-y-4">
            <Link href={`/${locale}`} className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xl">D</span>
              </div>
              <span className="font-bold text-xl text-white">{t("companyName")}</span>
            </Link>
            <p className="text-sm">{t("description")}</p>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">{t("quickLinks")}</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">{t("ourServices")}</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="text-sm hover:text-white transition-colors"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="space-y-6">
            <div>
              <h3 className="text-white font-semibold text-lg mb-4">{t("contactInfo")}</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">{t("address")}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-5 w-5 flex-shrink-0" />
                  <span className="text-sm">{t("phone")}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-5 w-5 flex-shrink-0" />
                  <span className="text-sm">{t("email")}</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-semibold text-lg mb-2">{t("newsletter")}</h3>
              <p className="text-sm mb-3">{t("newsletterDesc")}</p>
              <form className="flex gap-2">
                <Input
                  type="email"
                  placeholder={t("emailPlaceholder")}
                  className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
                />
                <Button type="submit" size="icon">
                  <Send className="h-4 w-4" />
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm">
              &copy; {new Date().getFullYear()} {t("companyName")}. {t("copyright")}
            </p>
            <div className="flex items-center gap-4">
              <Link href={`/${locale}/privacy`} className="text-sm hover:text-white transition-colors">
                {t("privacyPolicy")}
              </Link>
              <Link href={`/${locale}/terms`} className="text-sm hover:text-white transition-colors">
                {t("termsOfService")}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
