import { motion } from "framer-motion";
import { Sun, BookOpen, HeartHandshake, ShieldCheck, Sprout, Wind } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function SixPillars() {
  const { t } = useTranslation();
  const pillars = [
    {
      sanskrit: "Swastha",
      english: t("sharedUI.pillars.items.swastha.title"),
      description: t("sharedUI.pillars.items.swastha.description"),
      icon: Sun
    },
    {
      sanskrit: "Sikshya",
      english: t("sharedUI.pillars.items.sikshya.title"),
      description: t("sharedUI.pillars.items.sikshya.description"),
      icon: BookOpen
    },
    {
      sanskrit: "Sanskar",
      english: t("sharedUI.pillars.items.sanskar.title"),
      description: t("sharedUI.pillars.items.sanskar.description"),
      icon: HeartHandshake
    },
    {
      sanskrit: "Sadvritta",
      english: t("sharedUI.pillars.items.sadvritta.title"),
      description: t("sharedUI.pillars.items.sadvritta.description"),
      icon: ShieldCheck
    },
    {
      sanskrit: "Samriddhi",
      english: t("sharedUI.pillars.items.samriddhi.title"),
      description: t("sharedUI.pillars.items.samriddhi.description"),
      icon: Sprout
    },
    {
      sanskrit: "Shanti",
      english: t("sharedUI.pillars.items.shanti.title"),
      description: t("sharedUI.pillars.items.shanti.description"),
      icon: Wind
    }
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
  };

  return (
    <section className="w-full py-24 md:py-32 bg-background relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 md:mb-24 max-w-3xl mx-auto"
        >
          <h2 className="font-serif text-3xl md:text-5xl font-medium text-foreground mb-6" data-testid="section-heading-pillars">
            {t("sharedUI.pillars.heading")}
          </h2>
          <p className="text-lg text-muted-foreground" data-testid="text-pillars-intro">
            {t("sharedUI.pillars.intro")}
          </p>
        </motion.div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {pillars.map((pillar, index) => (
            <motion.div 
              key={pillar.sanskrit} 
              variants={item}
              className="bg-card border border-border/50 p-8 rounded-3xl shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300 group"
              data-testid={`card-pillar-${pillar.sanskrit.toLowerCase()}`}
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/5 flex items-center justify-center mb-6 group-hover:bg-primary/10 transition-colors duration-300">
                <pillar.icon strokeWidth={1.5} className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-serif text-3xl font-medium text-foreground mb-2" data-testid={`text-pillar-name-${index}`}>
                {pillar.sanskrit}
              </h3>
              <h4 className="font-sans text-sm uppercase tracking-wider text-primary mb-4 font-medium" data-testid={`text-pillar-english-${index}`}>
                {pillar.english}
              </h4>
              <p className="text-base leading-relaxed" style={{ color: "#5a5248" }} data-testid={`text-pillar-desc-${index}`}>
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
