"use client";

import { useState } from "react";
import { useLocale } from "next-intl";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Send, Loader2, Check } from "lucide-react";
import { cn } from "@/lib/utils";

const services = [
  { id: "logo-design", labelEn: "Logo Design & Branding", labelAr: "تصميم الشعار والهوية" },
  { id: "web-design", labelEn: "Web Design", labelAr: "تصميم المواقع" },
  { id: "web-development", labelEn: "Web Development", labelAr: "تطوير المواقع" },
  { id: "ecommerce", labelEn: "E-Commerce", labelAr: "التجارة الإلكترونية" },
  { id: "mobile-app", labelEn: "Mobile App", labelAr: "تطبيقات الموبايل" },
  { id: "digital-marketing", labelEn: "Digital Marketing", labelAr: "التسويق الرقمي" },
  { id: "seo", labelEn: "SEO", labelAr: "تحسين محركات البحث" },
  { id: "animation", labelEn: "Animation & Video", labelAr: "الرسوم المتحركة والفيديو" },
];

const budgetRanges = [
  { id: "1000-5000", labelEn: "$1,000 - $5,000", labelAr: "$1,000 - $5,000" },
  { id: "5000-10000", labelEn: "$5,000 - $10,000", labelAr: "$5,000 - $10,000" },
  { id: "10000-25000", labelEn: "$10,000 - $25,000", labelAr: "$10,000 - $25,000" },
  { id: "25000+", labelEn: "$25,000+", labelAr: "+$25,000" },
];

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(5, "Please enter a valid phone number"),
  company: z.string().optional(),
  services: z.array(z.string()).min(1, "Please select at least one service"),
  budgetRange: z.string().min(1, "Please select a budget range"),
  timeline: z.string().optional(),
  message: z.string().min(20, "Please provide more details about your project"),
});

type FormData = z.infer<typeof formSchema>;

export function QuoteForm() {
  const locale = useLocale();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      services: [],
    },
  });

  const selectedServices = watch("services") || [];
  const selectedBudget = watch("budgetRange");

  const toggleService = (serviceId: string) => {
    const current = selectedServices;
    const updated = current.includes(serviceId)
      ? current.filter((id) => id !== serviceId)
      : [...current, serviceId];
    setValue("services", updated, { shouldValidate: true });
  };

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      console.log("Quote request submitted:", data);
      setSubmitSuccess(true);
      reset();
      setTimeout(() => setSubmitSuccess(false), 5000);
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const labels = {
    en: {
      personalInfo: "Personal Information",
      name: "Full Name",
      email: "Email Address",
      phone: "Phone Number",
      company: "Company Name (Optional)",
      selectServices: "Select Services",
      budgetRange: "Budget Range",
      timeline: "Timeline / Deadline (Optional)",
      projectDetails: "Project Details",
      message: "Tell us about your project",
      submit: "Submit Quote Request",
      success: "Quote request submitted successfully! We'll contact you within 24 hours.",
    },
    ar: {
      personalInfo: "المعلومات الشخصية",
      name: "الاسم الكامل",
      email: "البريد الإلكتروني",
      phone: "رقم الهاتف",
      company: "اسم الشركة (اختياري)",
      selectServices: "اختر الخدمات",
      budgetRange: "نطاق الميزانية",
      timeline: "الجدول الزمني / الموعد النهائي (اختياري)",
      projectDetails: "تفاصيل المشروع",
      message: "أخبرنا عن مشروعك",
      submit: "إرسال طلب العرض",
      success: "تم إرسال طلب العرض بنجاح! سنتواصل معك خلال 24 ساعة.",
    },
  };

  const t = labels[locale as "en" | "ar"];

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      {/* Personal Information */}
      <div>
        <h3 className="font-semibold text-lg mb-4">{t.personalInfo}</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">{t.name} *</label>
            <Input
              {...register("name")}
              placeholder={t.name}
              className={errors.name ? "border-destructive" : ""}
            />
            {errors.name && (
              <p className="text-sm text-destructive">{errors.name.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">{t.email} *</label>
            <Input
              {...register("email")}
              type="email"
              placeholder={t.email}
              className={errors.email ? "border-destructive" : ""}
            />
            {errors.email && (
              <p className="text-sm text-destructive">{errors.email.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">{t.phone} *</label>
            <Input
              {...register("phone")}
              placeholder={t.phone}
              className={errors.phone ? "border-destructive" : ""}
            />
            {errors.phone && (
              <p className="text-sm text-destructive">{errors.phone.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">{t.company}</label>
            <Input {...register("company")} placeholder={t.company} />
          </div>
        </div>
      </div>

      {/* Services Selection */}
      <div>
        <h3 className="font-semibold text-lg mb-4">{t.selectServices} *</h3>
        <div className="grid sm:grid-cols-2 gap-3">
          {services.map((service) => (
            <Card
              key={service.id}
              className={cn(
                "cursor-pointer transition-all",
                selectedServices.includes(service.id)
                  ? "border-primary bg-primary/5"
                  : "hover:border-primary/50"
              )}
              onClick={() => toggleService(service.id)}
            >
              <CardContent className="p-4 flex items-center gap-3">
                <div
                  className={cn(
                    "w-5 h-5 rounded border-2 flex items-center justify-center",
                    selectedServices.includes(service.id)
                      ? "bg-primary border-primary"
                      : "border-muted-foreground"
                  )}
                >
                  {selectedServices.includes(service.id) && (
                    <Check className="h-3 w-3 text-primary-foreground" />
                  )}
                </div>
                <span>{locale === "en" ? service.labelEn : service.labelAr}</span>
              </CardContent>
            </Card>
          ))}
        </div>
        {errors.services && (
          <p className="text-sm text-destructive mt-2">{errors.services.message}</p>
        )}
      </div>

      {/* Budget Range */}
      <div>
        <h3 className="font-semibold text-lg mb-4">{t.budgetRange} *</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {budgetRanges.map((range) => (
            <Card
              key={range.id}
              className={cn(
                "cursor-pointer transition-all",
                selectedBudget === range.id
                  ? "border-primary bg-primary/5"
                  : "hover:border-primary/50"
              )}
              onClick={() => setValue("budgetRange", range.id, { shouldValidate: true })}
            >
              <CardContent className="p-4 text-center">
                <span className="font-medium">
                  {locale === "en" ? range.labelEn : range.labelAr}
                </span>
              </CardContent>
            </Card>
          ))}
        </div>
        {errors.budgetRange && (
          <p className="text-sm text-destructive mt-2">{errors.budgetRange.message}</p>
        )}
      </div>

      {/* Timeline */}
      <div className="space-y-2">
        <label className="text-sm font-medium">{t.timeline}</label>
        <Input {...register("timeline")} placeholder={t.timeline} />
      </div>

      {/* Project Details */}
      <div className="space-y-2">
        <label className="text-sm font-medium">{t.projectDetails} *</label>
        <Textarea
          {...register("message")}
          placeholder={t.message}
          rows={6}
          className={errors.message ? "border-destructive" : ""}
        />
        {errors.message && (
          <p className="text-sm text-destructive">{errors.message.message}</p>
        )}
      </div>

      {submitSuccess && (
        <div className="p-4 bg-green-50 text-green-700 rounded-lg">
          {t.success}
        </div>
      )}

      <Button type="submit" size="lg" disabled={isSubmitting} className="w-full gap-2">
        {isSubmitting ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Send className="h-4 w-4" />
        )}
        {t.submit}
      </Button>
    </form>
  );
}
