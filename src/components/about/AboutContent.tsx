"use client";

import { useLocale } from "next-intl";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Target, Eye, Heart, Users, Award, Clock } from "lucide-react";

const stats = [
  { value: "500+", labelEn: "Happy Clients", labelAr: "عملاء سعداء" },
  { value: "1200+", labelEn: "Projects Completed", labelAr: "مشروع مكتمل" },
  { value: "10+", labelEn: "Years Experience", labelAr: "سنوات خبرة" },
  { value: "50+", labelEn: "Team Members", labelAr: "عضو في الفريق" },
];

const values = [
  {
    icon: Target,
    titleEn: "Mission",
    titleAr: "مهمتنا",
    descEn: "To empower businesses with innovative digital solutions that drive growth and success.",
    descAr: "تمكين الشركات بحلول رقمية مبتكرة تدفع النمو والنجاح.",
  },
  {
    icon: Eye,
    titleEn: "Vision",
    titleAr: "رؤيتنا",
    descEn: "To be the leading digital agency, transforming how businesses connect with their audiences.",
    descAr: "أن نكون الوكالة الرقمية الرائدة، نحول طريقة تواصل الشركات مع جمهورها.",
  },
  {
    icon: Heart,
    titleEn: "Values",
    titleAr: "قيمنا",
    descEn: "Innovation, integrity, excellence, and customer satisfaction guide everything we do.",
    descAr: "الابتكار والنزاهة والتميز ورضا العملاء يوجهون كل ما نقوم به.",
  },
];

const team = [
  { name: "Ahmed Hassan", role: "CEO & Founder", roleAr: "المدير التنفيذي والمؤسس" },
  { name: "Sarah Johnson", role: "Creative Director", roleAr: "المدير الإبداعي" },
  { name: "Mohammed Ali", role: "Lead Developer", roleAr: "كبير المطورين" },
  { name: "Emily Chen", role: "Marketing Manager", roleAr: "مدير التسويق" },
];

export function AboutContent() {
  const locale = useLocale();

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-primary/5 to-secondary/10">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              {locale === "en" ? "About Us" : "من نحن"}
            </h1>
            <p className="text-lg text-muted-foreground">
              {locale === "en"
                ? "We are a passionate team of designers, developers, and digital marketers dedicated to helping businesses succeed in the digital world."
                : "نحن فريق شغوف من المصممين والمطورين والمسوقين الرقميين ملتزمون بمساعدة الشركات على النجاح في العالم الرقمي."}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground">
                  {locale === "en" ? stat.labelEn : stat.labelAr}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full text-center">
                  <CardContent className="p-8">
                    <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                      <item.icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold mb-4">
                      {locale === "en" ? item.titleEn : item.titleAr}
                    </h3>
                    <p className="text-muted-foreground">
                      {locale === "en" ? item.descEn : item.descAr}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {locale === "en" ? "Meet Our Team" : "تعرف على فريقنا"}
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {locale === "en"
                ? "Our talented team of professionals is dedicated to delivering exceptional results"
                : "فريقنا الموهوب من المحترفين ملتزم بتقديم نتائج استثنائية"}
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="text-center">
                  <CardContent className="p-6">
                    <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl font-bold text-primary">
                        {member.name.split(" ").map((n) => n[0]).join("")}
                      </span>
                    </div>
                    <h3 className="font-semibold text-lg">{member.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {locale === "en" ? member.role : member.roleAr}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
