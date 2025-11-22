"use client";

import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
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
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const serviceIcons: Record<string, typeof Palette> = {
  logoDesign: Palette,
  webDesign: Layout,
  webDevelopment: Code,
  ecommerce: ShoppingCart,
  mobileApp: Smartphone,
  digitalMarketing: TrendingUp,
  seo: Search,
  animation: Film,
};

interface ServiceDetailViewProps {
  serviceKey: string;
  slug: string;
}

export function ServiceDetailView({ serviceKey, slug }: ServiceDetailViewProps) {
  const t = useTranslations("services.services");
  const tProcess = useTranslations("services.process");
  const locale = useLocale();
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;
  const BackArrow = locale === "ar" ? ChevronRight : ChevronLeft;
  const Icon = serviceIcons[serviceKey];

  const features = t.raw(`${serviceKey}.features`) as string[];

  return (
    <div className="pt-20">
      {/* Back Button */}
      <div className="container mx-auto px-4 py-4">
        <Button asChild variant="ghost" className="gap-2">
          <Link href={`/${locale}/services`}>
            <BackArrow className="h-4 w-4" />
            {locale === "en" ? "Back to Services" : "العودة للخدمات"}
          </Link>
        </Button>
      </div>

      {/* Hero Section */}
      <section className="py-12 bg-gradient-to-br from-primary/5 to-secondary/10">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center">
                  <Icon className="h-8 w-8 text-primary" />
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                {t(`${serviceKey}.title`)}
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                {t(`${serviceKey}.description`)}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="gap-2">
                  <Link href={`/${locale}/quote`}>
                    {locale === "en" ? "Get a Quote" : "احصل على عرض سعر"}
                    <Arrow className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href={`/${locale}/contact`}>
                    {locale === "en" ? "Contact Us" : "اتصل بنا"}
                  </Link>
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="hidden lg:block"
            >
              <div className="aspect-square max-w-md mx-auto bg-gradient-to-br from-primary/20 to-secondary-orange/20 rounded-3xl flex items-center justify-center">
                <Icon className="h-32 w-32 text-primary/50" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">
              {locale === "en" ? "What's Included" : "ما يشمله"}
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {locale === "en"
                ? "Everything you need to get started"
                : "كل ما تحتاجه للبدء"}
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full">
                  <CardContent className="p-6 flex items-start gap-4">
                    <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Check className="h-4 w-4 text-primary" />
                    </div>
                    <span className="font-medium">{feature}</span>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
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
              {locale === "en"
                ? "Ready to Get Started?"
                : "هل أنت مستعد للبدء؟"}
            </h2>
            <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
              {locale === "en"
                ? "Let's discuss your project and find the best solution for your needs."
                : "لنناقش مشروعك ونجد أفضل حل لاحتياجاتك."}
            </p>
            <Button
              asChild
              size="xl"
              variant="secondary"
              className="bg-white text-primary hover:bg-white/90 gap-2"
            >
              <Link href={`/${locale}/quote`}>
                {locale === "en" ? "Request a Quote" : "اطلب عرض سعر"}
                <Arrow className="h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
