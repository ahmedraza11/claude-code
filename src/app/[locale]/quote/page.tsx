import { Metadata } from "next";
import { QuoteContent } from "@/components/quote/QuoteContent";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: locale === "en" ? "Request a Quote" : "اطلب عرض سعر",
    description:
      locale === "en"
        ? "Get a custom quote for your project"
        : "احصل على عرض سعر مخصص لمشروعك",
  };
}

export default function QuotePage() {
  return <QuoteContent />;
}
