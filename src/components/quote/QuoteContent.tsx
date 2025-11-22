"use client";

import { useLocale } from "next-intl";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { FileText, Clock, Shield } from "lucide-react";

const benefits = [
  {
    icon: FileText,
    titleEn: "Detailed Proposal",
    titleAr: "عرض مفصل",
    descEn: "Receive a comprehensive proposal tailored to your needs",
    descAr: "احصل على عرض شامل مصمم لاحتياجاتك",
  },
  {
    icon: Clock,
    titleEn: "Quick Response",
    titleAr: "رد سريع",
    descEn: "We'll get back to you within 24 hours",
    descAr: "سنرد عليك خلال 24 ساعة",
  },
  {
    icon: Shield,
    titleEn: "No Obligation",
    titleAr: "بدون التزام",
    descEn: "Free quote with no strings attached",
    descAr: "عرض مجاني بدون أي التزامات",
  },
];

export function QuoteContent() {
  const locale = useLocale();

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
              {locale === "en" ? "Request a Quote" : "اطلب عرض سعر"}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {locale === "en"
                ? "Tell us about your project and we'll provide you with a custom quote"
                : "أخبرنا عن مشروعك وسنقدم لك عرض سعر مخصص"}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-12 border-b">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-center gap-4"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <benefit.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">
                    {locale === "en" ? benefit.titleEn : benefit.titleAr}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {locale === "en" ? benefit.descEn : benefit.descAr}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Form Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">
                    {locale === "en" ? "Project Details" : "تفاصيل المشروع"}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <QuoteForm />
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
