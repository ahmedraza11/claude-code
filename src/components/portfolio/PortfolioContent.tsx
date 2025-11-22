"use client";

import { useState } from "react";
import { useLocale } from "next-intl";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";

// Sample portfolio data
const portfolioItems = [
  {
    id: "1",
    slug: "ecommerce-fashion",
    category: "ecommerce",
    translations: {
      en: { title: "Fashion E-Commerce", subtitle: "Online Fashion Store", description: "A modern e-commerce platform for a fashion brand" },
      ar: { title: "متجر أزياء إلكتروني", subtitle: "متجر أزياء عبر الإنترنت", description: "منصة تجارة إلكترونية حديثة لعلامة أزياء" },
    },
  },
  {
    id: "2",
    slug: "corporate-website",
    category: "web",
    translations: {
      en: { title: "Corporate Website", subtitle: "Business Website Design", description: "Professional corporate website for a tech company" },
      ar: { title: "موقع شركة", subtitle: "تصميم موقع أعمال", description: "موقع شركة احترافي لشركة تقنية" },
    },
  },
  {
    id: "3",
    slug: "mobile-banking",
    category: "mobile",
    translations: {
      en: { title: "Banking App", subtitle: "Mobile Banking Solution", description: "Secure mobile banking application" },
      ar: { title: "تطبيق بنكي", subtitle: "حل بنكي للموبايل", description: "تطبيق بنكي آمن للموبايل" },
    },
  },
  {
    id: "4",
    slug: "brand-identity",
    category: "branding",
    translations: {
      en: { title: "Brand Identity", subtitle: "Complete Branding Package", description: "Full brand identity design" },
      ar: { title: "هوية العلامة", subtitle: "باقة العلامة التجارية الكاملة", description: "تصميم هوية علامة تجارية كاملة" },
    },
  },
  {
    id: "5",
    slug: "restaurant-website",
    category: "web",
    translations: {
      en: { title: "Restaurant Website", subtitle: "Food & Dining Website", description: "Elegant restaurant website with online ordering" },
      ar: { title: "موقع مطعم", subtitle: "موقع طعام وتناول الطعام", description: "موقع مطعم أنيق مع طلب عبر الإنترنت" },
    },
  },
  {
    id: "6",
    slug: "fitness-app",
    category: "mobile",
    translations: {
      en: { title: "Fitness Tracker", subtitle: "Health & Fitness App", description: "Comprehensive fitness tracking application" },
      ar: { title: "تطبيق اللياقة", subtitle: "تطبيق الصحة واللياقة", description: "تطبيق شامل لتتبع اللياقة البدنية" },
    },
  },
  {
    id: "7",
    slug: "real-estate-platform",
    category: "web",
    translations: {
      en: { title: "Real Estate Platform", subtitle: "Property Listing Website", description: "Real estate listing and management platform" },
      ar: { title: "منصة عقارية", subtitle: "موقع قوائم العقارات", description: "منصة قوائم وإدارة العقارات" },
    },
  },
  {
    id: "8",
    slug: "food-delivery-app",
    category: "mobile",
    translations: {
      en: { title: "Food Delivery App", subtitle: "On-Demand Food Delivery", description: "Food delivery application with real-time tracking" },
      ar: { title: "تطبيق توصيل طعام", subtitle: "توصيل طعام حسب الطلب", description: "تطبيق توصيل طعام مع تتبع في الوقت الفعلي" },
    },
  },
  {
    id: "9",
    slug: "tech-startup-branding",
    category: "branding",
    translations: {
      en: { title: "Startup Branding", subtitle: "Tech Company Identity", description: "Complete branding for a tech startup" },
      ar: { title: "هوية شركة ناشئة", subtitle: "هوية شركة تقنية", description: "هوية كاملة لشركة تقنية ناشئة" },
    },
  },
];

const categories = [
  { id: "all", labelEn: "All", labelAr: "الكل" },
  { id: "web", labelEn: "Web Design", labelAr: "تصميم المواقع" },
  { id: "mobile", labelEn: "Mobile Apps", labelAr: "تطبيقات الموبايل" },
  { id: "branding", labelEn: "Branding", labelAr: "الهوية البصرية" },
  { id: "ecommerce", labelEn: "E-Commerce", labelAr: "التجارة الإلكترونية" },
];

export function PortfolioContent() {
  const locale = useLocale();
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredItems =
    activeCategory === "all"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeCategory);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-primary/5 to-secondary/10">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {locale === "en" ? "Our Portfolio" : "أعمالنا"}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {locale === "en"
                ? "Explore our collection of successful projects across various industries"
                : "استكشف مجموعتنا من المشاريع الناجحة عبر مختلف الصناعات"}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter & Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap justify-center gap-2 mb-10"
          >
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={activeCategory === category.id ? "default" : "outline"}
                onClick={() => setActiveCategory(category.id)}
                className="rounded-full"
              >
                {locale === "en" ? category.labelEn : category.labelAr}
              </Button>
            ))}
          </motion.div>

          {/* Portfolio Grid */}
          <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, index) => {
                const translation = item.translations[locale as "en" | "ar"];
                const category = categories.find((c) => c.id === item.category);
                return (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <Card className="overflow-hidden group cursor-pointer h-full">
                      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-primary/20 to-secondary-orange/20">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-6xl font-bold text-primary/20">
                            {index + 1}
                          </span>
                        </div>
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <ExternalLink className="h-10 w-10 text-white" />
                        </div>
                      </div>
                      <CardContent className="p-5">
                        <Badge variant="secondary" className="mb-3">
                          {locale === "en" ? category?.labelEn : category?.labelAr}
                        </Badge>
                        <h3 className="font-semibold text-xl mb-1">{translation?.title}</h3>
                        <p className="text-sm text-muted-foreground mb-2">
                          {translation?.subtitle}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {translation?.description}
                        </p>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {locale === "en" ? "Want to Start Your Project?" : "هل تريد بدء مشروعك؟"}
            </h2>
            <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
              {locale === "en"
                ? "Let's create something amazing together. Get in touch with us today."
                : "لنصنع شيئاً مذهلاً معاً. تواصل معنا اليوم."}
            </p>
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="bg-white text-primary hover:bg-white/90"
            >
              <Link href={`/${locale}/quote`}>
                {locale === "en" ? "Get Started" : "ابدأ الآن"}
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
