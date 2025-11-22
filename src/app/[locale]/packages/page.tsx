import { Metadata } from "next";
import { PackagesContent } from "@/components/packages/PackagesContent";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: locale === "en" ? "Packages & Pricing" : "الباقات والأسعار",
    description:
      locale === "en"
        ? "Explore our service packages and pricing options"
        : "استكشف باقات خدماتنا وخيارات الأسعار",
  };
}

export default function PackagesPage() {
  return <PackagesContent />;
}
