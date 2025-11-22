"use client";

import { useLocale } from "next-intl";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ContactForm } from "@/components/forms/ContactForm";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    titleEn: "Address",
    titleAr: "العنوان",
    valueEn: "123 Business Avenue, Tech City, TC 12345",
    valueAr: "123 شارع الأعمال، مدينة التقنية",
  },
  {
    icon: Phone,
    titleEn: "Phone",
    titleAr: "الهاتف",
    valueEn: "+1 234 567 8900",
    valueAr: "+966 12 345 6789",
  },
  {
    icon: Mail,
    titleEn: "Email",
    titleAr: "البريد الإلكتروني",
    valueEn: "info@digitalservices.com",
    valueAr: "info@digitalservices.com",
  },
  {
    icon: Clock,
    titleEn: "Working Hours",
    titleAr: "ساعات العمل",
    valueEn: "Mon - Fri: 9:00 AM - 6:00 PM",
    valueAr: "الإثنين - الجمعة: 9:00 ص - 6:00 م",
  },
];

export function ContactContent() {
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
              {locale === "en" ? "Contact Us" : "اتصل بنا"}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {locale === "en"
                ? "Have a question or want to work with us? We'd love to hear from you!"
                : "لديك سؤال أو تريد العمل معنا؟ نود أن نسمع منك!"}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              <h2 className="text-2xl font-bold mb-6">
                {locale === "en" ? "Get in Touch" : "تواصل معنا"}
              </h2>

              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <info.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">
                      {locale === "en" ? info.titleEn : info.titleAr}
                    </h3>
                    <p className="text-muted-foreground">
                      {locale === "en" ? info.valueEn : info.valueAr}
                    </p>
                  </div>
                </div>
              ))}

              {/* Social / WhatsApp CTA */}
              <Card className="bg-primary text-primary-foreground mt-8">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <MessageCircle className="h-8 w-8" />
                    <div>
                      <h3 className="font-semibold">
                        {locale === "en" ? "Chat with us" : "تحدث معنا"}
                      </h3>
                      <p className="text-sm opacity-90">
                        {locale === "en"
                          ? "Quick response via WhatsApp"
                          : "رد سريع عبر واتساب"}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-2"
            >
              <Card>
                <CardHeader>
                  <CardTitle>
                    {locale === "en" ? "Send us a Message" : "أرسل لنا رسالة"}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ContactForm />
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section (Placeholder) */}
      <section className="h-96 bg-muted">
        <div className="h-full flex items-center justify-center text-muted-foreground">
          <MapPin className="h-12 w-12 mr-4" />
          <span className="text-lg">
            {locale === "en" ? "Map will be displayed here" : "سيتم عرض الخريطة هنا"}
          </span>
        </div>
      </section>
    </div>
  );
}
