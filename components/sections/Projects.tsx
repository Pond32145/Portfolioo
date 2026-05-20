"use client";

import { motion } from "framer-motion";
import { PROJECTS } from "@/lib/constants";
import { SectionHeader } from "../shared/SectionHeader";
import { SpotlightCard } from "../shared/BackgroundEffects";
import { GitBranch, ExternalLink, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

export const Projects = () => {
  return (
    <section id="projects" className="py-24 container mx-auto px-6">
      <SectionHeader
        title="Featured Projects"
        subtitle="A collection of enterprise-grade systems, dashboards, and SaaS platforms I've architected and developed."
      />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PROJECTS.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            <SpotlightCard className="flex flex-col h-full group/card transition-all duration-500 hover:-translate-y-2">
              {/* Project Image Placeholder */}
              <div className="relative h-48 bg-linear-to-br from-primary/20 via-accent/10 to-transparent overflow-hidden group/img">
                <div className="absolute inset-0 flex items-center justify-center text-white/40 font-bold text-xl uppercase tracking-widest group-hover/img:scale-110 transition-transform duration-500">
                  {project.title}
                </div>
                <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center">
                  <ExternalLink  className="w-8 h-8 text-white" />
                </div>
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-white group-hover/card:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex gap-2">
                    <Link href={project.github} className="p-2 rounded-full bg-white/5 hover:bg-primary/20 hover:text-primary transition-all">
                      <GitBranch className="w-4 h-4" />
                    </Link>
                    <Link href={project.demo} className="p-2 rounded-full bg-white/5 hover:bg-primary/20 hover:text-primary transition-all">
                      <ExternalLink target="_blank" className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                <p className="text-muted-foreground text-sm mb-6 flex-grow leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((t) => (
                    <Badge key={t} variant="outline" className="text-[10px] font-medium border-primary/20 bg-primary/5 text-primary">
                      {t}
                    </Badge>
                  ))}
                </div>

                <Link 
                  href={project.demo} 
                  className="inline-flex items-center text-sm font-bold text-primary hover:text-accent transition-colors mt-auto group/link"
                >
                  View Case Study <ArrowUpRight className="ml-1 w-4 h-4 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                </Link>
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
