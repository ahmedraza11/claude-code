import { Metadata } from "next";
import { PortfolioContent } from "@/components/portfolio/PortfolioContent";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: locale === "en" ? "Portfolio" : "أعمالنا",
    description:
      locale === "en"
        ? "Explore our portfolio of successful projects"
        : "استكشف مجموعة أعمالنا الناجحة",
  };
}

export default function PortfolioPage() {
  return <PortfolioContent />;
}
