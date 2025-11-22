"use client";

import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
  Check,
} from "lucide-react";

const serviceData = [
  { key: "logoDesign", icon: Palette, slug: "logo-design" },
  { key: "webDesign", icon: Layout, slug: "web-design" },
  { key: "webDevelopment", icon: Code, slug: "web-development" },
  { key: "ecommerce", icon: ShoppingCart, slug: "ecommerce" },
  { key: "mobileApp", icon: Smartphone, slug: "mobile-app" },
  { key: "digitalMarketing", icon: TrendingUp, slug: "digital-marketing" },
  { key: "seo", icon: Search, slug: "seo" },
  { key: "animation", icon: Film, slug: "animation" },
];

export function ServicesGrid() {
  const t = useTranslations("services.services");
  const locale = useLocale();
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8">
          {serviceData.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-xl transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Icon className="h-7 w-7 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-xl mb-2">
                          {t(`${service.key}.title`)}
                        </CardTitle>
                        <p className="text-muted-foreground">
                          {t(`${service.key}.description`)}
                        </p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 mb-6">
                      {(t.raw(`${service.key}.features`) as string[])
                        .slice(0, 4)
                        .map((feature: string, i: number) => (
                          <li key={i} className="flex items-center gap-2 text-sm">
                            <Check className="h-4 w-4 text-primary flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                    </ul>
                    <Button asChild variant="outline" className="w-full gap-2">
                      <Link href={`/${locale}/services/${service.slug}`}>
                        {locale === "en" ? "Learn More" : "اعرف المزيد"}
                        <Arrow className="h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
