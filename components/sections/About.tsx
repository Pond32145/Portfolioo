"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "../shared/SectionHeader";
import { SpotlightCard } from "../shared/BackgroundEffects";
import { Rocket, Shield, Terminal, Users } from "lucide-react";

export const About = () => {
  const values = [
    {
      icon: Terminal,
      title: "Clean Architecture",
      description: "Writing maintainable, testable, and scalable code is my top priority.",
    },
    {
      icon: Rocket,
      title: "High Performance",
      description: "Optimizing for speed and efficiency across the entire stack.",
    },
    {
      icon: Shield,
      title: "Enterprise Grade",
      description: "Building robust systems that handle complex business logic securely.",
    },
    {
      icon: Users,
      title: "User Centric",
      description: "Designing intuitive interfaces that solve real user problems.",
    },
  ];

  return (
    <section id="about" className="py-24 container mx-auto px-6">
      <SectionHeader
        title="Engineering Mindset"
        subtitle="ผมเป็น Full-stack Engineer ที่หลงใหลในการสร้างระบบที่มีความซับซ้อน โดยให้ความสำคัญทั้งความสวยงามภายนอกและความแข็งแกร่งของสถาปัตยกรรมภายใน"
      />

      <div className="grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-6 text-muted-foreground text-lg leading-relaxed"
        >
          <p>
            จากประสบการณ์หลายปีในวงการพัฒนาซอฟต์แวร์ ผมได้เปลี่ยนจากการสร้างเว็บไซต์ทั่วไป มาสู่การออกแบบ <span className="text-white">Enterprise Solutions</span>, 
            ระบบ <span className="text-white">ERP</span>, และ <span className="text-white">Multi-tenant SaaS platforms</span> ที่รองรับผู้ใช้งานจำนวนมาก
          </p>
          <p>
            ความเชี่ยวชาญของผมเน้นหนักไปที่ <span className="text-white">.NET Ecosystem</span> และ modern 
            <span className="text-white"> JavaScript/TypeScript</span> frameworks. ผมเชื่อมั่นในเรื่องของ 
            Automation, CI/CD, และการออกแบบ Database Schema ที่ยอดเยี่ยม
          </p>
          <p>
            นอกเหนือจากการเขียนโค้ด ผมมักจะใช้เวลาศึกษา <span className="text-accent italic">Architectural Patterns</span> ใหม่ๆ หรือช่วยเหลืองาน Open-source 
            เพื่อเพิ่มประสิทธิภาพในการทำงานของ Developer ด้วยกัน
          </p>
        </motion.div>

        <div className="grid grid-cols-2 gap-4">
          {values.map((value, index) => (
            <SpotlightCard key={index} className="p-6">
              <value.icon className="w-8 h-8 text-primary mb-4" />
              <h3 className="font-bold text-white mb-2">{value.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {value.description}
              </p>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
};
