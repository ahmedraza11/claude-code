"use client";

import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, ArrowLeft, ExternalLink } from "lucide-react";

// Sample portfolio data (would come from API in production)
const portfolioItems = [
  {
    id: "1",
    slug: "ecommerce-fashion",
    category: "ecommerce",
    image: "/portfolio/project1.jpg",
    translations: {
      en: { title: "Fashion E-Commerce", subtitle: "Online Fashion Store" },
      ar: { title: "متجر أزياء إلكتروني", subtitle: "متجر أزياء عبر الإنترنت" },
    },
  },
  {
    id: "2",
    slug: "corporate-website",
    category: "web",
    image: "/portfolio/project2.jpg",
    translations: {
      en: { title: "Corporate Website", subtitle: "Business Website Design" },
      ar: { title: "موقع شركة", subtitle: "تصميم موقع أعمال" },
    },
  },
  {
    id: "3",
    slug: "mobile-banking",
    category: "mobile",
    image: "/portfolio/project3.jpg",
    translations: {
      en: { title: "Banking App", subtitle: "Mobile Banking Solution" },
      ar: { title: "تطبيق بنكي", subtitle: "حل بنكي للموبايل" },
    },
  },
  {
    id: "4",
    slug: "brand-identity",
    category: "branding",
    image: "/portfolio/project4.jpg",
    translations: {
      en: { title: "Brand Identity", subtitle: "Complete Branding Package" },
      ar: { title: "هوية العلامة", subtitle: "باقة العلامة التجارية الكاملة" },
    },
  },
  {
    id: "5",
    slug: "restaurant-website",
    category: "web",
    image: "/portfolio/project5.jpg",
    translations: {
      en: { title: "Restaurant Website", subtitle: "Food & Dining Website" },
      ar: { title: "موقع مطعم", subtitle: "موقع طعام وتناول الطعام" },
    },
  },
  {
    id: "6",
    slug: "fitness-app",
    category: "mobile",
    image: "/portfolio/project6.jpg",
    translations: {
      en: { title: "Fitness Tracker", subtitle: "Health & Fitness App" },
      ar: { title: "تطبيق اللياقة", subtitle: "تطبيق الصحة واللياقة" },
    },
  },
];

const categories = ["all", "web", "mobile", "branding", "ecommerce"] as const;

export function PortfolioShowcase() {
  const t = useTranslations("home.portfolio");
  const locale = useLocale();
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filteredItems =
    activeCategory === "all"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeCategory);

  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{t("title")}</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">{t("subtitle")}</p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveCategory(category)}
              className="rounded-full"
            >
              {t(`categories.${category}`)}
            </Button>
          ))}
        </motion.div>

        {/* Portfolio Grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => {
              const translation = item.translations[locale as "en" | "ar"];
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <Link href={`/${locale}/portfolio/${item.slug}`}>
                    <Card className="overflow-hidden group cursor-pointer">
                      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary-orange/20 flex items-center justify-center">
                          <span className="text-4xl font-bold text-primary/30">
                            {index + 1}
                          </span>
                        </div>
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <ExternalLink className="h-8 w-8 text-white" />
                        </div>
                      </div>
                      <CardContent className="p-4">
                        <Badge variant="secondary" className="mb-2">
                          {t(`categories.${item.category}`)}
                        </Badge>
                        <h3 className="font-semibold text-lg">{translation?.title}</h3>
                        <p className="text-sm text-muted-foreground">
                          {translation?.subtitle}
                        </p>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-10"
        >
          <Button asChild size="lg">
            <Link href={`/${locale}/portfolio`} className="gap-2">
              {t("viewAll")}
              <Arrow className="h-4 w-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
