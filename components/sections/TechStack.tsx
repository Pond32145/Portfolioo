"use client";

import { motion } from "framer-motion";
import { TECH_STACK } from "@/lib/constants";
import { SectionHeader } from "../shared/SectionHeader";
import { SpotlightCard } from "../shared/BackgroundEffects";

export const TechStack = () => {
  return (
    <section id="tech" className="py-24 container mx-auto px-6">
      <SectionHeader
        title="Technical Arsenal"
        subtitle="A curated selection of technologies I use to bring complex ideas to life, from pixel-perfect frontends to robust backend architectures."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {TECH_STACK.map((group, index) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            <SpotlightCard className="p-8 h-full">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 rounded-xl bg-white/5 text-primary">
                  <group.icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-white text-lg">{group.category}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 rounded-full text-xs bg-white/5 border border-white/10 text-muted-foreground hover:text-white hover:border-white/20 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
