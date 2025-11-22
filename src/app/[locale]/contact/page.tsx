import { Metadata } from "next";
import { ContactContent } from "@/components/contact/ContactContent";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: locale === "en" ? "Contact Us" : "اتصل بنا",
    description:
      locale === "en"
        ? "Get in touch with us for your project inquiries"
        : "تواصل معنا لاستفساراتك حول المشاريع",
  };
}

export default function ContactPage() {
  return <ContactContent />;
}
