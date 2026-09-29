import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

export default function AcademyDescription() {
  const { t } = useTranslation();
  return (
    <section id="foundation" className="w-full py-24 md:py-40 bg-background relative">
      <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-serif text-3xl md:text-4xl text-primary mb-12 italic" data-testid="section-heading-foundation">
            {t("sharedUI.foundation.heading")}
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-serif text-2xl md:text-3xl lg:text-4xl leading-relaxed md:leading-loose text-foreground"
          data-testid="text-academy-description"
        >
          {t("sharedUI.foundation.description")}
        </motion.p>
      </div>
    </section>
  );
}
