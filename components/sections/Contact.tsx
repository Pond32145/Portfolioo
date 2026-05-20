"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "../shared/SectionHeader";
import { SpotlightCard } from "../shared/BackgroundEffects";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CONTACT_INFO } from "@/lib/constants";
import {
  GitBranch,
  Link as LinkIcon,
  Mail,
  Send,
  LucideIcon,
} from "lucide-react";
import Link from "next/link";

export const Contact = () => {
  return (
    <section id="contact" className="py-24 container mx-auto px-6">
      <SectionHeader
        title="Get In Touch"
        subtitle="มีโปรเจกต์ที่น่าสนใจ หรืออยากพูดคุยแลกเปลี่ยนเรื่องเทคนิค? สามารถติดต่อผมได้ทุกเมื่อครับ"
      />

      <div className="grid lg:grid-cols-2 gap-12">
        {/* <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <SpotlightCard className="p-8">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground ml-1">ชื่อ (Name)</label>
                  <Input placeholder="Your name" className="bg-white/5 border-white/10 rounded-xl h-12" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground ml-1">อีเมล (Email)</label>
                  <Input placeholder="your@email.com" type="email" className="bg-white/5 border-white/10 rounded-xl h-12" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground ml-1">ข้อความ (Message)</label>
                <Textarea 
                  placeholder="รายละเอียดโปรเจกต์ หรือข้อความที่ต้องการส่ง..." 
                  className="bg-white/5 border-white/10 rounded-xl min-h-[150px]" 
                />
              </div>
              <Button className="w-full h-12 rounded-xl bg-primary text-primary-foreground hover:scale-[1.02] transition-transform font-bold shadow-[0_0_20px_var(--color-primary)]/20">
                ส่งข้อความ (Send Message) <Send className="ml-2 w-4 h-4" />
              </Button>
            </form>
          </SpotlightCard>
        </motion.div> */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <SpotlightCard className="p-8">
            <form
              action="https://formspree.io/f/xykvkazq"
              method="POST"
              className="space-y-6"
            >
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground ml-1">
                    ชื่อ (Name)
                  </label>

                  <Input
                    name="name"
                    required
                    placeholder="Your name"
                    className="bg-white/5 border-white/10 rounded-xl h-12"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground ml-1">
                    อีเมล (Email)
                  </label>

                  <Input
                    name="email"
                    type="email"
                    required
                    placeholder="your@email.com"
                    className="bg-white/5 border-white/10 rounded-xl h-12"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground ml-1">
                  ข้อความ (Message)
                </label>

                <Textarea
                  name="message"
                  required
                  placeholder="รายละเอียดโปรเจกต์ หรือข้อความที่ต้องการส่ง..."
                  className="bg-white/5 border-white/10 rounded-xl min-h-[150px]"
                />
              </div>

              <Button
                type="submit"
                className="w-full h-12 rounded-xl bg-primary text-primary-foreground hover:scale-[1.02] transition-transform font-bold shadow-[0_0_20px_var(--color-primary)]/20"
              >
                ส่งข้อความ (Send Message)
                <Send className="ml-2 w-4 h-4" />
              </Button>
            </form>
          </SpotlightCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="flex flex-col justify-between"
        >
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-white">
              Contact Information
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              ผมพร้อมเปิดรับโอกาสใหม่ๆ การทำงานร่วมกัน
              หรือแม้แต่การพูดคุยเรื่องเทคนิคทั่วไป มาร่วมสร้างสรรค์สิ่งที่{" "}
              <span className="text-accent font-semibold italic">
                ยอดเยี่ยม
              </span>{" "}
              ไปด้วยกันครับ
            </p>

            <div className="space-y-4">
              <ContactLink
                icon={Mail}
                label="Email"
                value={CONTACT_INFO.email}
                href={`mailto:${CONTACT_INFO.email}`}
              />
              <ContactLink
                icon={GitBranch}
                label="GitHub"
                value="github.com/naphat"
                href={CONTACT_INFO.github}
              />
              <ContactLink
                icon={LinkIcon}
                label="LinkedIn"
                value="linkedin.com/in/naphat"
                href={CONTACT_INFO.linkedin}
              />
            </div>
          </div>

          <div className="mt-12 p-8 glass-card rounded-2xl border-primary/20 bg-linear-to-br from-primary/5 to-accent/5">
            <h4 className="font-bold text-white mb-2 underline decoration-primary decoration-2 underline-offset-4">
              Technical Consulting
            </h4>
            <p className="text-sm text-muted-foreground">
              Need architectural advice for your next SaaS? I provide
              specialized consulting for system design and backend scalability.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const ContactLink = ({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  href: string;
}) => (
  <Link
    href={href}
    className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-primary/50 transition-all group"
  >
    <div className="p-3 rounded-xl bg-white/5 text-primary group-hover:scale-110 transition-transform">
      <Icon className="w-5 h-5" />
    </div>
    <div>
      <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">
        {label}
      </p>
      <p className="text-white font-medium">{value}</p>
    </div>
  </Link>
);
