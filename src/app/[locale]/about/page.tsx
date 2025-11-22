import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { AboutContent } from "@/components/about/AboutContent";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: locale === "en" ? "About Us" : "من نحن",
    description:
      locale === "en"
        ? "Learn about our company, mission, and team"
        : "تعرف على شركتنا ورسالتنا وفريقنا",
  };
}

export default function AboutPage() {
  return <AboutContent />;
}
