"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import {
  Search,
  FileText,
  Palette,
  Code,
  CheckCircle,
  Rocket,
} from "lucide-react";

const processIcons = {
  discovery: Search,
  planning: FileText,
  design: Palette,
  development: Code,
  testing: CheckCircle,
  launch: Rocket,
};

const processKeys = [
  "discovery",
  "planning",
  "design",
  "development",
  "testing",
  "launch",
] as const;

export function ProcessSection() {
  const t = useTranslations("services.process");

  return (
    <section className="py-16 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{t("title")}</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t("subtitle")}
          </p>
        </motion.div>

        {/* Process Steps */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {processKeys.map((key, index) => {
            const Icon = processIcons[key];
            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative"
              >
                <div className="bg-background rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-primary text-primary-foreground rounded-xl flex items-center justify-center font-bold text-lg">
                      {index + 1}
                    </div>
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">
                    {t(`steps.${key}.title`)}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {t(`steps.${key}.description`)}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
