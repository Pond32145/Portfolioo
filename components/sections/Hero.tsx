"use client";

import { motion } from "framer-motion";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Code2, Database, Server, Zap, LucideIcon } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto"
        >
          <motion.div variants={itemVariants} className="inline-block mb-6">
            <Badge variant="secondary" className="px-3 py-1 text-sm bg-white/5 border-white/10 text-white flex items-center gap-2">
              <Zap className="w-3 h-3 text-yellow-400" />
              Available for new projects
            </Badge>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tight"
          >
            Crafting Digital <br />
            <span className="text-gradient drop-shadow-[0_0_30px_var(--color-primary)]/30">Architectures.</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            สวัสดีครับ! ผม <span className="text-white font-semibold underline decoration-primary/30 underline-offset-4">ณภัทร (ปอนด์)</span> ครับ <br className="hidden md:block" />
            Fullstack Developer ผู้หลงใหลในการสร้างสรรค์ Web Applications, Dashboards, และ SaaS.
            <span className="block mt-2 text-sm md:text-base italic opacity-80">
              Focusing on simplicity, performance, and long-term scalability.
            </span>
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href="#projects" 
              className={cn(buttonVariants({ size: "lg" }), "rounded-full px-8 h-12 bg-primary text-primary-foreground hover:scale-105 transition-transform shadow-[0_0_20px_var(--color-primary)]/20")}
            >
              View Projects <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
            <Link 
              href="#contact" 
              className={cn(buttonVariants({ variant: "outline", size: "lg" }), "rounded-full px-8 h-12 border-white/10 hover:bg-white/5 hover:border-primary/50 transition-all")}
            >
              Contact Me
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Tech Badges */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <FloatingIcon icon={Code2} color="text-primary" glow="shadow-primary/20" top="20%" left="15%" delay={0} />
        <FloatingIcon icon={Database} color="text-accent" glow="shadow-accent/20" top="60%" left="10%" delay={1} />
        <FloatingIcon icon={Server} color="text-blue-400" glow="shadow-blue-400/20" top="30%" right="15%" delay={0.5} />
        <FloatingIcon icon={Zap} color="text-yellow-400" glow="shadow-yellow-400/20" bottom="20%" right="10%" delay={1.5} />
      </div>
    </section>
  );
};

const FloatingIcon = ({ 
  icon: Icon, 
  color, 
  glow,
  top, 
  left, 
  right, 
  bottom, 
  delay 
}: { 
  icon: LucideIcon; 
  color: string; 
  glow: string;
  top?: string; 
  left?: string; 
  right?: string; 
  bottom?: string; 
  delay: number; 
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ 
        opacity: [0.3, 0.6, 0.3], 
        scale: 1,
        y: [0, -30, 0],
        rotate: [0, 10, 0]
      }}
      transition={{ 
        duration: 5, 
        repeat: Infinity, 
        delay,
        ease: "easeInOut"
      }}
      className={`absolute ${color} p-4 glass-card rounded-2xl shadow-xl ${glow}`}
      style={{ top, left, right, bottom }}
    >
      <Icon className="w-6 h-6" />
    </motion.div>
  );
};
