"use client";

import { useLocale } from "next-intl";
import Link from "next/link";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, ArrowRight, ArrowLeft } from "lucide-react";

const packages = [
  {
    id: "starter",
    price: 999,
    isPopular: false,
    translations: {
      en: {
        name: "Starter",
        description: "Perfect for small businesses getting started",
        features: [
          "5-page responsive website",
          "Basic SEO setup",
          "Contact form",
          "Social media integration",
          "1 month support",
        ],
      },
      ar: {
        name: "الباقة الأساسية",
        description: "مثالية للشركات الصغيرة التي تبدأ",
        features: [
          "موقع متجاوب من 5 صفحات",
          "إعداد SEO أساسي",
          "نموذج اتصال",
          "تكامل وسائل التواصل الاجتماعي",
          "شهر واحد دعم",
        ],
      },
    },
  },
  {
    id: "professional",
    price: 2499,
    isPopular: true,
    translations: {
      en: {
        name: "Professional",
        description: "Ideal for growing businesses",
        features: [
          "10-page responsive website",
          "Advanced SEO optimization",
          "Blog setup",
          "E-commerce integration (up to 50 products)",
          "Analytics integration",
          "3 months support",
          "Social media setup",
        ],
      },
      ar: {
        name: "الباقة الاحترافية",
        description: "مثالية للشركات النامية",
        features: [
          "موقع متجاوب من 10 صفحات",
          "تحسين SEO متقدم",
          "إعداد المدونة",
          "تكامل التجارة الإلكترونية (حتى 50 منتج)",
          "تكامل التحليلات",
          "3 أشهر دعم",
          "إعداد وسائل التواصل الاجتماعي",
        ],
      },
    },
  },
  {
    id: "enterprise",
    price: 4999,
    isPopular: false,
    translations: {
      en: {
        name: "Enterprise",
        description: "Complete solution for large businesses",
        features: [
          "Unlimited pages",
          "Custom design & development",
          "Full e-commerce solution",
          "Advanced analytics & reporting",
          "Multi-language support",
          "Custom integrations",
          "12 months support",
          "Dedicated account manager",
          "Priority support",
        ],
      },
      ar: {
        name: "باقة الشركات",
        description: "حل كامل للشركات الكبيرة",
        features: [
          "صفحات غير محدودة",
          "تصميم وتطوير مخصص",
          "حل تجارة إلكترونية كامل",
          "تحليلات وتقارير متقدمة",
          "دعم متعدد اللغات",
          "تكاملات مخصصة",
          "12 شهر دعم",
          "مدير حساب مخصص",
          "دعم ذو أولوية",
        ],
      },
    },
  },
];

const additionalServices = [
  {
    translations: {
      en: { name: "Logo Design", price: "$299" },
      ar: { name: "تصميم الشعار", price: "$299" },
    },
  },
  {
    translations: {
      en: { name: "Brand Identity Package", price: "$799" },
      ar: { name: "باقة الهوية البصرية", price: "$799" },
    },
  },
  {
    translations: {
      en: { name: "SEO Monthly Package", price: "$499/mo" },
      ar: { name: "باقة SEO الشهرية", price: "$499/شهر" },
    },
  },
  {
    translations: {
      en: { name: "Social Media Management", price: "$399/mo" },
      ar: { name: "إدارة وسائل التواصل الاجتماعي", price: "$399/شهر" },
    },
  },
];

export function PackagesContent() {
  const locale = useLocale();
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;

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
              {locale === "en" ? "Packages & Pricing" : "الباقات والأسعار"}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {locale === "en"
                ? "Choose the perfect package for your business needs"
                : "اختر الباقة المثالية لاحتياجات عملك"}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Packages Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {packages.map((pkg, index) => {
              const translation = pkg.translations[locale as "en" | "ar"];
              return (
                <motion.div
                  key={pkg.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative"
                >
                  {pkg.isPopular && (
                    <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                      {locale === "en" ? "Most Popular" : "الأكثر طلباً"}
                    </Badge>
                  )}
                  <Card
                    className={`h-full flex flex-col ${
                      pkg.isPopular ? "border-primary shadow-lg scale-105" : ""
                    }`}
                  >
                    <CardHeader className="text-center pb-2">
                      <CardTitle className="text-xl">{translation?.name}</CardTitle>
                      <p className="text-sm text-muted-foreground">
                        {translation?.description}
                      </p>
                      <div className="pt-4">
                        <span className="text-4xl font-bold">${pkg.price}</span>
                        <span className="text-muted-foreground">
                          {locale === "en" ? " / project" : " / مشروع"}
                        </span>
                      </div>
                    </CardHeader>
                    <CardContent className="flex-grow">
                      <ul className="space-y-3">
                        {translation?.features.map((feature, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                            <span className="text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                    <CardFooter>
                      <Button
                        asChild
                        className="w-full gap-2"
                        variant={pkg.isPopular ? "default" : "outline"}
                      >
                        <Link href={`/${locale}/quote`}>
                          {locale === "en" ? "Get Started" : "ابدأ الآن"}
                          <Arrow className="h-4 w-4" />
                        </Link>
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">
              {locale === "en" ? "Additional Services" : "خدمات إضافية"}
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {locale === "en"
                ? "Enhance your package with these add-on services"
                : "عزز باقتك بهذه الخدمات الإضافية"}
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {additionalServices.map((service, index) => {
              const translation = service.translations[locale as "en" | "ar"];
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="text-center">
                    <CardContent className="p-6">
                      <h3 className="font-semibold mb-2">{translation?.name}</h3>
                      <p className="text-2xl font-bold text-primary">
                        {translation?.price}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Custom Quote CTA */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-2xl mx-auto"
          >
            <h2 className="text-3xl font-bold mb-4">
              {locale === "en" ? "Need a Custom Solution?" : "تحتاج حلاً مخصصاً؟"}
            </h2>
            <p className="text-muted-foreground mb-8">
              {locale === "en"
                ? "Contact us for a custom quote tailored to your specific requirements"
                : "تواصل معنا للحصول على عرض سعر مخصص يناسب متطلباتك الخاصة"}
            </p>
            <Button asChild size="lg" className="gap-2">
              <Link href={`/${locale}/quote`}>
                {locale === "en" ? "Request Custom Quote" : "اطلب عرض سعر مخصص"}
                <Arrow className="h-4 w-4" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
