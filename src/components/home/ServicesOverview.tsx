"use client";

import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Palette,
  Layout,
  Code,
  ShoppingCart,
  Smartphone,
  TrendingUp,
  Search,
  Film,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";

const serviceIcons = {
  logoDesign: Palette,
  webDesign: Layout,
  webDevelopment: Code,
  ecommerce: ShoppingCart,
  mobileApp: Smartphone,
  digitalMarketing: TrendingUp,
  seo: Search,
  animation: Film,
};

const serviceKeys = [
  "logoDesign",
  "webDesign",
  "webDevelopment",
  "ecommerce",
  "mobileApp",
  "digitalMarketing",
  "seo",
  "animation",
] as const;

const serviceSlugs: Record<string, string> = {
  logoDesign: "logo-design",
  webDesign: "web-design",
  webDevelopment: "web-development",
  ecommerce: "ecommerce",
  mobileApp: "mobile-app",
  digitalMarketing: "digital-marketing",
  seo: "seo",
  animation: "animation",
};

export function ServicesOverview() {
  const t = useTranslations("home.services");
  const tServices = useTranslations("services.services");
  const locale = useLocale();
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;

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

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {serviceKeys.map((key, index) => {
            const Icon = serviceIcons[key];
            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link href={`/${locale}/services/${serviceSlugs[key]}`}>
                  <Card className="h-full hover:shadow-lg transition-all duration-300 group cursor-pointer">
                    <CardContent className="p-6 text-center">
                      <div className="w-14 h-14 mx-auto mb-4 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary transition-colors">
                        <Icon className="h-7 w-7 text-primary group-hover:text-primary-foreground transition-colors" />
                      </div>
                      <h3 className="font-semibold text-lg mb-2">
                        {tServices(`${key}.title`)}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {tServices(`${key}.shortDescription`)}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-10"
        >
          <Button asChild variant="outline" size="lg">
            <Link href={`/${locale}/services`} className="gap-2">
              {t("viewAll")}
              <Arrow className="h-4 w-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
