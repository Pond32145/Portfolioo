"use client";

import { motion } from "framer-motion";
import { EXPERIENCE } from "@/lib/constants";
import { SectionHeader } from "../shared/SectionHeader";
import { Briefcase } from "lucide-react";

export const Experience = () => {
  return (
    <section id="experience" className="py-24 container mx-auto px-6">
      <SectionHeader
        title="Professional Journey"
        subtitle="A timeline of my professional growth, technical contributions, and leadership roles in the industry."
      />

      {/* <div className="relative border-l border-white/10 ml-4 md:ml-0">
        {EXPERIENCE.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={`relative mb-12 md:w-1/2 ${
              index % 2 === 0
                ? "md:pr-12 md:text-right md:ml-0"
                : "md:pl-12 md:ml-[50%]"
            }`}
          >
            <div
              className={`absolute top-0 w-8 h-8 rounded-full bg-background border-2 border-primary 
  flex items-center justify-center z-10 shadow-[0_0_15px_var(--color-primary)]/40
  left-0 -translate-x-1/2
  md:left-auto
  ${
    index % 2 === 0
      ? "md:right-0 md:translate-x-1/2"
      : "md:left-0 md:-translate-x-1/2"
  }`}
            >
              <Briefcase className="w-4 h-4 text-primary" />
            </div>

            <div className="glass-card p-6 rounded-2xl hover:border-primary/50 hover:shadow-[0_0_30px_var(--color-primary)]/10 transition-all duration-500 group">
              <span className="text-primary font-bold text-sm mb-2 block uppercase tracking-widest">
                {item.period}
              </span>
              <h3 className="text-xl font-bold text-white mb-1 group-hover:text-primary transition-colors">
                {item.role}
              </h3>
              <h4 className="text-accent font-medium mb-4">{item.company}</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div> */}

      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-4 md:left-1/2 top-0 h-full w-px bg-white/10 md:-translate-x-1/2" />

        {EXPERIENCE.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={`relative mb-12 md:w-1/2 ${
              index % 2 === 0
                ? "md:pr-12 md:text-right"
                : "md:pl-12 md:ml-[50%]"
            }`}
          >
            {/* Timeline Icon */}
                <div
                  className={`absolute top-0 w-8 h-8 rounded-full bg-background border-2 border-primary
                  flex items-center justify-center z-10
                  shadow-[0_0_15px_var(--color-primary)]/40
                  left-4 -translate-x-1/2
                  ${
                    index % 2 === 0
                      ? "md:left-[100%]"
                      : "md:left-[0%]"
                  }`}
                >
  
              <Briefcase className="w-4 h-4 text-primary" />
            </div>

            <div className="glass-card p-6 rounded-2xl hover:border-primary/50 hover:shadow-[0_0_30px_var(--color-primary)]/10 transition-all duration-500 group">
              <span className="text-primary font-bold text-sm mb-2 block uppercase tracking-widest">
                {item.period}
              </span>

              <h3 className="text-xl font-bold text-white mb-1 group-hover:text-primary transition-colors">
                {item.role}
              </h3>

              <h4 className="text-accent font-medium mb-4">{item.company}</h4>

              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
