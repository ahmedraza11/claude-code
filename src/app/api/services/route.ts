import { NextResponse } from "next/server";

// Sample services data - in production, this would come from the database
const services = [
  {
    id: "1",
    slug: "logo-design",
    icon: "Palette",
    isFeatured: true,
    translations: {
      en: {
        title: "Logo Design & Branding",
        shortDescription: "Create a memorable brand identity",
        description: "Professional logo design and branding services",
      },
      ar: {
        title: "تصميم الشعارات والهوية",
        shortDescription: "اصنع هوية علامة تجارية مميزة",
        description: "خدمات تصميم شعار وهوية احترافية",
      },
    },
  },
  {
    id: "2",
    slug: "web-design",
    icon: "Layout",
    isFeatured: true,
    translations: {
      en: {
        title: "Web Design",
        shortDescription: "Beautiful, user-friendly website designs",
        description: "Modern and responsive web design services",
      },
      ar: {
        title: "تصميم المواقع",
        shortDescription: "تصاميم مواقع جميلة وسهلة الاستخدام",
        description: "خدمات تصميم مواقع حديثة ومتجاوبة",
      },
    },
  },
  {
    id: "3",
    slug: "web-development",
    icon: "Code",
    isFeatured: true,
    translations: {
      en: {
        title: "Web Development",
        shortDescription: "Robust and scalable web solutions",
        description: "Full-stack web development services",
      },
      ar: {
        title: "تطوير المواقع",
        shortDescription: "حلول ويب قوية وقابلة للتوسع",
        description: "خدمات تطوير ويب متكاملة",
      },
    },
  },
  {
    id: "4",
    slug: "ecommerce",
    icon: "ShoppingCart",
    isFeatured: true,
    translations: {
      en: {
        title: "E-Commerce Solutions",
        shortDescription: "Complete online store solutions",
        description: "Custom e-commerce development",
      },
      ar: {
        title: "حلول التجارة الإلكترونية",
        shortDescription: "حلول متجر إلكتروني متكاملة",
        description: "تطوير متاجر إلكترونية مخصصة",
      },
    },
  },
  {
    id: "5",
    slug: "mobile-app",
    icon: "Smartphone",
    isFeatured: true,
    translations: {
      en: {
        title: "Mobile App Development",
        shortDescription: "Native and cross-platform apps",
        description: "iOS and Android app development",
      },
      ar: {
        title: "تطوير تطبيقات الموبايل",
        shortDescription: "تطبيقات أصلية ومتعددة المنصات",
        description: "تطوير تطبيقات iOS و Android",
      },
    },
  },
  {
    id: "6",
    slug: "digital-marketing",
    icon: "TrendingUp",
    isFeatured: false,
    translations: {
      en: {
        title: "Digital Marketing",
        shortDescription: "Strategic marketing solutions",
        description: "Comprehensive digital marketing services",
      },
      ar: {
        title: "التسويق الرقمي",
        shortDescription: "حلول تسويقية استراتيجية",
        description: "خدمات تسويق رقمي شاملة",
      },
    },
  },
  {
    id: "7",
    slug: "seo",
    icon: "Search",
    isFeatured: false,
    translations: {
      en: {
        title: "SEO Services",
        shortDescription: "Improve your search rankings",
        description: "Search engine optimization services",
      },
      ar: {
        title: "خدمات تحسين محركات البحث",
        shortDescription: "حسّن ترتيبك في محركات البحث",
        description: "خدمات تحسين محركات البحث",
      },
    },
  },
  {
    id: "8",
    slug: "animation",
    icon: "Film",
    isFeatured: false,
    translations: {
      en: {
        title: "Animation & Video",
        shortDescription: "Engaging motion graphics",
        description: "Animation and video production services",
      },
      ar: {
        title: "الرسوم المتحركة والفيديو",
        shortDescription: "رسوم متحركة جذابة",
        description: "خدمات الرسوم المتحركة وإنتاج الفيديو",
      },
    },
  },
];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const locale = searchParams.get("locale") || "en";
  const featured = searchParams.get("featured");

  let filteredServices = services;

  if (featured === "true") {
    filteredServices = services.filter((s) => s.isFeatured);
  }

  // Format response with locale-specific translations
  const formattedServices = filteredServices.map((service) => ({
    id: service.id,
    slug: service.slug,
    icon: service.icon,
    isFeatured: service.isFeatured,
    ...service.translations[locale as "en" | "ar"],
  }));

  return NextResponse.json({
    success: true,
    data: formattedServices,
  });
}
