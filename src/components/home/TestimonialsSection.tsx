"use client";

import { useState, useEffect } from "react";
import { useTranslations, useLocale } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";

// Sample testimonials data (would come from API in production)
const testimonials = [
  {
    id: "1",
    clientName: "Ahmed Hassan",
    clientPosition: "CEO",
    clientCompany: "Tech Solutions",
    rating: 5,
    translations: {
      en: {
        content:
          "Outstanding service! The team delivered a stunning website that exceeded our expectations. Highly recommend their services.",
      },
      ar: {
        content:
          "خدمة متميزة! قدم الفريق موقعاً رائعاً فاق توقعاتنا. أنصح بخدماتهم بشدة.",
      },
    },
  },
  {
    id: "2",
    clientName: "Sarah Johnson",
    clientPosition: "Marketing Director",
    clientCompany: "Global Brands",
    rating: 5,
    translations: {
      en: {
        content:
          "Professional, creative, and always on time. They transformed our digital presence completely. Excellent work!",
      },
      ar: {
        content:
          "محترفون ومبدعون ودائماً في الموعد. قاموا بتحويل تواجدنا الرقمي بالكامل. عمل ممتاز!",
      },
    },
  },
  {
    id: "3",
    clientName: "Mohammed Ali",
    clientPosition: "Founder",
    clientCompany: "StartUp Hub",
    rating: 5,
    translations: {
      en: {
        content:
          "The mobile app they developed has received amazing feedback from our users. Great attention to detail.",
      },
      ar: {
        content:
          "التطبيق الذي طوروه تلقى ردود فعل رائعة من مستخدمينا. اهتمام كبير بالتفاصيل.",
      },
    },
  },
  {
    id: "4",
    clientName: "Emily Chen",
    clientPosition: "E-commerce Manager",
    clientCompany: "Fashion Forward",
    rating: 5,
    translations: {
      en: {
        content:
          "Our online sales increased by 150% after the website redesign. Best investment we've made for our business.",
      },
      ar: {
        content:
          "زادت مبيعاتنا عبر الإنترنت بنسبة 150% بعد إعادة تصميم الموقع. أفضل استثمار قمنا به لأعمالنا.",
      },
    },
  },
];

export function TestimonialsSection() {
  const t = useTranslations("home.testimonials");
  const locale = useLocale();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const goToPrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const goToNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section className="py-20">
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

        {/* Testimonials Carousel */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="border-0 shadow-lg bg-gradient-to-br from-background to-secondary/30">
                  <CardContent className="p-8 md:p-12">
                    <Quote className="h-12 w-12 text-primary/20 mb-6" />
                    <p className="text-lg md:text-xl leading-relaxed mb-8">
                      {
                        testimonials[activeIndex].translations[
                          locale as "en" | "ar"
                        ]?.content
                      }
                    </p>
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center">
                        <span className="text-xl font-bold text-primary">
                          {testimonials[activeIndex].clientName[0]}
                        </span>
                      </div>
                      <div>
                        <div className="font-semibold">
                          {testimonials[activeIndex].clientName}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {testimonials[activeIndex].clientPosition},{" "}
                          {testimonials[activeIndex].clientCompany}
                        </div>
                      </div>
                      <div className="flex gap-1 ms-auto">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`h-5 w-5 ${
                              i < testimonials[activeIndex].rating
                                ? "text-yellow-400 fill-yellow-400"
                                : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            <Button
              variant="outline"
              size="icon"
              className="absolute top-1/2 -translate-y-1/2 -left-4 md:-left-16 rounded-full shadow-lg"
              onClick={goToPrev}
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="absolute top-1/2 -translate-y-1/2 -right-4 md:-right-16 rounded-full shadow-lg"
              onClick={goToNext}
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === activeIndex ? "bg-primary" : "bg-muted"
                }`}
                onClick={() => setActiveIndex(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
