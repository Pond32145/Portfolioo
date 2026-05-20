"use client";

import Link from "next/link";

export const Footer = () => {
  return (
    <footer className="py-12 border-t border-white/10 mt-24">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <Link href="/" className="text-xl font-bold tracking-tighter">
              NAPHAT<span className="text-primary">.</span>
            </Link>
            <p className="text-sm text-muted-foreground mt-2 max-w-xs">
              มุ่งมั่นพัฒนาระบบ Enterprise และ Scalable Architecture เพื่ออนาคต
            </p>
          </div>

          <div className="flex gap-8 text-sm font-medium text-muted-foreground">
            <Link href="#about" className="hover:text-white transition-colors">About</Link>
            <Link href="#projects" className="hover:text-white transition-colors">Projects</Link>
            <Link href="#contact" className="hover:text-white transition-colors">Contact</Link>
            <Link href="https://github.com/Pond32145" className="hover:text-white transition-colors">GitHub</Link>
          </div>

          <div className="text-sm text-muted-foreground" suppressHydrationWarning>
            &copy; {new Date().getFullYear()} Naphat. Built with Next.js & Tailwind 4.
          </div>
        </div>
      </div>
    </footer>
  );
};
