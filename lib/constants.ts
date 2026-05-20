import { 
  Server, 
  Layout, 
  Cpu, 
  Terminal
} from "lucide-react";

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Tech Stack", href: "#tech" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const TECH_STACK = [
  {
    category: "Frontend",
    icon: Layout,
    skills: ["Next.js", "React", "TypeScript", "Angular", "Tailwind CSS", "Framer Motion"],
  },
  {
    category: "Backend",
    icon: Server,
    skills: ["C#", ".NET", "NestJS", "Node.js", "PostgreSQL", "Prisma"],
  },
  {
    category: "System & DevOps",
    icon: Cpu,
    skills: ["Docker", "SaaS Architecture", "System Design", "ERP Systems", "CI/CD"],
  },
  {
    category: "Tools",
    icon: Terminal,
    skills: ["Git", "Postman", "Linux", "VS Code", "Vercel"],
  },
];

export const PROJECTS = [
  {
    title: "Soratutor",
    description: "แพลตฟอร์มติวออนไลน์และระบบจัดการคอร์สเรียน พัฒนาระบบ Fullstack สำหรับจัดการบทเรียน วิดีโอ แบบฝึกหัด ระบบผู้ใช้งาน และ dashboard สำหรับผู้สอน/นักเรียน เน้น UX ที่ใช้งานง่ายและรองรับการขยายระบบในอนาคต",
    image: "/images/projects/erp-dashboard.jpg",
    tech: ["Next.js", "NodeJS", "PostgreSQL", "Tailwind", "React", "Prisma", "TypeScript"],
    github: "#",
    demo: "https://soratutor.cloud/",
    featured: true,
  },
  {
    title: "ระบบสถานที่ท่องเที่ยวรถไฟ ธนบุรี - น้ำตก",
    description: "Web Application สำหรับแนะนำสถานที่ท่องเที่ยวตามเส้นทางรถไฟสายธนบุรี–น้ำตก มีระบบแสดงข้อมูลสถานที่ จุดเช็คอิน ร้านอาหาร แผนที่ และข้อมูลการเดินทาง เพื่อช่วยวางแผนทริปและส่งเสริมการท่องเที่ยวท้องถิ่น",
    image: "/images/projects/pet-saas.jpg",
    tech: ["Next.js", "NodeJS", "Prisma", "PostgreSQL"],
    github: "#",
    demo: "#",
    featured: true,
  },
  {
    title: "ระบบเรียกรถกอล์ฟ",
    description: "ระบบเรียกรถกอล์ฟภายในองค์กร/พื้นที่ขนาดใหญ่ ผู้ใช้สามารถเรียกรถ ติดตามสถานะ และดูตำแหน่งรถแบบเรียลไทม์ พร้อมระบบจัดคิวและจัดการการให้บริการสำหรับผู้ดูแลระบบ ลดเวลารอและเพิ่มประสิทธิภาพการเดินทางภายในพื้นที่",
    image: "/images/projects/time-track.jpg",
    tech: ["Next.js", "Tailwind", "TypeScript", "PostgreSQL", "Prisma"],
    github: "#",
    demo: "https://clickserve.vercel.app/call-car/test/mainhall",
    featured: true,
  },
  {
    title: "ระบบค้นหาและจองบริการ",
    description: "ระบบสำหรับค้นหาและจองบริการผ่านเว็บ รองรับการค้นหาตามประเภทบริการ วันที่ หรือผู้ให้บริการ พร้อมระบบจองคิว จัดการสถานะการจอง แจ้งเตือน และ dashboard สำหรับผู้ดูแลและผู้ให้บริการ ช่วยลดขั้นตอนการติดต่อและเพิ่มความสะดวกในการใช้งานของลูกค้า",
    image: "/images/projects/ai-workspace.jpg",
    tech: ["Next.js", "Tailwind", "TypeScript"],
    github: "#",
    demo: "https://booking-umber-mu.vercel.app/",
    featured: true,
  }
];

export const EXPERIENCE = [
  {
    company: "Soft Square Group",
    role: "Software Developer",
    period: "2025 - Present",
    description:"พัฒนาระบบ ERP และ Web Application ด้วย Angular, C#, Spring Boot และ PostgreSQL พร้อมดูแล deployment และ integration สำหรับระบบลูกค้า"
  },
  {
    company: "Soft Square Group",
    role: "Software Developer Trainee",
    period: "2024 - 2025",
    description:"พัฒนาระบบ ERP ด้วย Angular, C# และ PostgreSQL  และรายงานสำหรับระบบธุรกิจ",
  }
];

export const CONTACT_INFO = {
  email: "pond32145@gmail.com",
  github: "https://github.com/Pond32145",
  linkedin: "https://www.linkedin.com/in/naphat-lonu-3429b627a/",
};
