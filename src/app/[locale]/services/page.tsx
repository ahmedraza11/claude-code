import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { ServicesGrid } from "@/components/services/ServicesGrid";
import { ProcessSection } from "@/components/services/ProcessSection";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("services");
  return {
    title: t("pageTitle"),
    description: t("pageSubtitle"),
  };
}

export default async function ServicesPage() {
  const t = await getTranslations("services");

  return (
    <div className="pt-20">
      {/* Page Header */}
      <section className="py-16 bg-gradient-to-br from-primary/5 to-secondary/10">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{t("pageTitle")}</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t("pageSubtitle")}
          </p>
        </div>
      </section>

      <ServicesGrid />
      <ProcessSection />
    </div>
  );
}
