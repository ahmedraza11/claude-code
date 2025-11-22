import { getRequestConfig } from "next-intl/server";
import { notFound } from "next/navigation";

export const locales = ["en", "ar"] as const;
export const defaultLocale = "en" as const;

export type Locale = (typeof locales)[number];

export default getRequestConfig(async ({ requestLocale }) => {
  const locale = await requestLocale;

  if (!locale || !locales.includes(locale as Locale)) {
    notFound();
  }

  return {
    locale,
    messages: {
      ...(await import(`@/locales/${locale}/common.json`)).default,
      ...(await import(`@/locales/${locale}/home.json`)).default,
      ...(await import(`@/locales/${locale}/services.json`)).default,
    },
    timeZone: "UTC",
    now: new Date(),
  };
});
