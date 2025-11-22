import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { ServiceDetailView } from "@/components/services/ServiceDetailView";

const serviceKeys: Record<string, string> = {
  "logo-design": "logoDesign",
  "web-design": "webDesign",
  "web-development": "webDevelopment",
  ecommerce: "ecommerce",
  "mobile-app": "mobileApp",
  "digital-marketing": "digitalMarketing",
  seo: "seo",
  animation: "animation",
};

const validSlugs = Object.keys(serviceKeys);

export function generateStaticParams() {
  return validSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const serviceKey = serviceKeys[slug];

  if (!serviceKey) {
    return { title: "Service Not Found" };
  }

  const t = await getTranslations("services.services");
  return {
    title: t(`${serviceKey}.title`),
    description: t(`${serviceKey}.description`),
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>;
}) {
  const { slug } = await params;
  const serviceKey = serviceKeys[slug];

  if (!serviceKey) {
    notFound();
  }

  return <ServiceDetailView serviceKey={serviceKey} slug={slug} />;
}
