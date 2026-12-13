import { TRANSLATION_KEYS, type TranslationKey } from "@/shared/i18n";
import {
  BookOpen,
  Clock,
  GraduationCap,
  Store,
  UserSearch,
  Users,
} from "lucide-react";
import type { ComponentType } from "react";

export type ProjectTab = "personal" | "enterprise";

export type Project = {
  id: string;
  icon: ComponentType<{ className?: string }>;
  /** Đường dẫn logo tùy chọn (hiển thị nhỏ cạnh tiêu đề khi có). */
  logo?: string;
  iconLabelKey: TranslationKey;
  categoryLabelKey: TranslationKey;
  titleKey: TranslationKey;
  summaryKey: TranslationKey;
  descriptionKey: TranslationKey;
  roleKey: TranslationKey;
  impactKey: TranslationKey;
  metaKey?: TranslationKey;
  imageAltKey: TranslationKey;
  /** Đường dẫn ảnh đại diện card trong `public/images/projects/...`. Để rỗng để hiện khung placeholder. */
  image?: string;
  /** Danh sách ảnh chi tiết trong modal (tùy chọn, mặc định dùng `image`). */
  detailImages?: readonly string[];
  imageRatio: number;
  mockupUrl: string;
  stack: readonly string[];
  fullStack: readonly string[];
  githubUrl?: string;
  demoUrl?: string;
  /** Tài khoản demo tùy chọn (hiển thị kín đáo dạng thu gọn trong modal chi tiết). */
  demoCredentials?: {
    username: string;
    password: string;
  };
};

export const PERSONAL_PROJECTS: readonly Project[] = [
  {
    id: "legentail",
    icon: Store,
    iconLabelKey: TRANSLATION_KEYS.projects.items.legentail.iconLabel,
    categoryLabelKey: TRANSLATION_KEYS.projects.items.legentail.categoryLabel,
    titleKey: TRANSLATION_KEYS.projects.items.legentail.title,
    summaryKey: TRANSLATION_KEYS.projects.items.legentail.summary,
    descriptionKey: TRANSLATION_KEYS.projects.items.legentail.description,
    roleKey: TRANSLATION_KEYS.projects.items.legentail.role,
    impactKey: TRANSLATION_KEYS.projects.items.legentail.impact,
    metaKey: TRANSLATION_KEYS.projects.items.legentail.meta,
    imageRatio: 16 / 10,
    image: "/images/projects/legentail_dashboard.png",
    detailImages: [
      "/images/projects/legentail_dashboard.png",
      "/images/projects/legentail_pos.png",
    ],
    imageAltKey: TRANSLATION_KEYS.projects.items.legentail.imageAlt,
    mockupUrl: "legentail.vercel.app",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    fullStack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "POS Checkout",
      "Inventory Management",
      "Sales Analytics",
    ],
    githubUrl: "",
    demoUrl: "https://legentail.vercel.app/",
    demoCredentials: {
      username: "test",
      password: "123!@#",
    },
  },
  {
    id: "llstudio",
    icon: BookOpen,
    logo: "/images/projects/llstudio-symbol-app-icon.png",
    iconLabelKey: TRANSLATION_KEYS.projects.items.llstudio.iconLabel,
    categoryLabelKey: TRANSLATION_KEYS.projects.items.llstudio.categoryLabel,
    titleKey: TRANSLATION_KEYS.projects.items.llstudio.title,
    summaryKey: TRANSLATION_KEYS.projects.items.llstudio.summary,
    descriptionKey: TRANSLATION_KEYS.projects.items.llstudio.description,
    roleKey: TRANSLATION_KEYS.projects.items.llstudio.role,
    impactKey: TRANSLATION_KEYS.projects.items.llstudio.impact,
    metaKey: TRANSLATION_KEYS.projects.items.llstudio.meta,
    imageRatio: 16 / 10,
    image: "/images/projects/theme_sea.png",
    detailImages: [
      "/images/projects/theme_sea.png",
      "/images/projects/theme_playroom.png",
      "/images/projects/theme_love.png",
      "/images/projects/theme_wedding.png",
      "/images/projects/theme_nature.png",
    ],
    imageAltKey: TRANSLATION_KEYS.projects.items.llstudio.imageAlt,
    mockupUrl: "llstudio.cv",
    stack: ["React", "TypeScript", "Three.js", "Canvas", "PostgreSQL"],
    fullStack: [
      "React",
      "Vite",
      "TypeScript",
      "Three.js",
      "HTML5 Canvas",
      "Web Audio API",
      "IndexedDB",
      "PostgreSQL",
    ],
    githubUrl: "https://github.com/legend-nguyen/llstudio",
    demoUrl: "https://www.llstudio.cv",
  },
];

export const ENTERPRISE_PROJECTS: readonly Project[] = [
  {
    id: "hr",
    icon: Users,
    iconLabelKey: TRANSLATION_KEYS.projects.items.hr.iconLabel,
    categoryLabelKey: TRANSLATION_KEYS.projects.items.hr.categoryLabel,
    titleKey: TRANSLATION_KEYS.projects.items.hr.title,
    summaryKey: TRANSLATION_KEYS.projects.items.hr.summary,
    descriptionKey: TRANSLATION_KEYS.projects.items.hr.description,
    roleKey: TRANSLATION_KEYS.projects.items.hr.role,
    impactKey: TRANSLATION_KEYS.projects.items.hr.impact,
    imageRatio: 16 / 10,
    image: "/images/projects/hr.png",
    imageAltKey: TRANSLATION_KEYS.projects.items.hr.imageAlt,
    mockupUrl: "emsc.hris/core-hr",
    stack: [".NET Core", "SQL Server", "Org Hierarchy", "RBAC"],
    fullStack: [
      "C#",
      "ASP.NET Core",
      "SQL Server",
      "Entity Framework",
      "Hierarchical CTEs",
      "Multi-Tenant RBAC",
      "TypeScript",
    ],
  },
  {
    id: "recruitment",
    icon: UserSearch,
    iconLabelKey: TRANSLATION_KEYS.projects.items.recruitment.iconLabel,
    categoryLabelKey: TRANSLATION_KEYS.projects.items.recruitment.categoryLabel,
    titleKey: TRANSLATION_KEYS.projects.items.recruitment.title,
    summaryKey: TRANSLATION_KEYS.projects.items.recruitment.summary,
    descriptionKey: TRANSLATION_KEYS.projects.items.recruitment.description,
    roleKey: TRANSLATION_KEYS.projects.items.recruitment.role,
    impactKey: TRANSLATION_KEYS.projects.items.recruitment.impact,
    imageRatio: 16 / 10,
    image: "/images/projects/recruitment.png",
    imageAltKey: TRANSLATION_KEYS.projects.items.recruitment.imageAlt,
    mockupUrl: "emsc.hris/recruitment",
    stack: ["ASP.NET", "Workflow Engine", "Email Automation"],
    fullStack: [
      "ASP.NET Core",
      "Background Workers",
      "Job Portal Webhooks",
      "Dynamic Email Templates",
      "SQL Server",
      "REST APIs",
    ],
  },
  {
    id: "timekeeping",
    icon: Clock,
    iconLabelKey: TRANSLATION_KEYS.projects.items.timekeeping.iconLabel,
    categoryLabelKey: TRANSLATION_KEYS.projects.items.timekeeping.categoryLabel,
    titleKey: TRANSLATION_KEYS.projects.items.timekeeping.title,
    summaryKey: TRANSLATION_KEYS.projects.items.timekeeping.summary,
    descriptionKey: TRANSLATION_KEYS.projects.items.timekeeping.description,
    roleKey: TRANSLATION_KEYS.projects.items.timekeeping.role,
    impactKey: TRANSLATION_KEYS.projects.items.timekeeping.impact,
    imageRatio: 16 / 10,
    image: "/images/projects/timekeeping.png",
    imageAltKey: TRANSLATION_KEYS.projects.items.timekeeping.imageAlt,
    mockupUrl: "emsc.hris/timekeeping",
    stack: ["REST APIs", "Payroll Sync", "BI Dashboard"],
    fullStack: [
      ".NET Core",
      "High-Throughput Sync APIs",
      "SQL Server Indexing",
      "Payroll Engine",
      "KPI Aggregation",
      "BI Dashboards",
    ],
  },
  {
    id: "elearning",
    icon: GraduationCap,
    iconLabelKey: TRANSLATION_KEYS.projects.items.elearning.iconLabel,
    categoryLabelKey: TRANSLATION_KEYS.projects.items.elearning.categoryLabel,
    titleKey: TRANSLATION_KEYS.projects.items.elearning.title,
    summaryKey: TRANSLATION_KEYS.projects.items.elearning.summary,
    descriptionKey: TRANSLATION_KEYS.projects.items.elearning.description,
    roleKey: TRANSLATION_KEYS.projects.items.elearning.role,
    impactKey: TRANSLATION_KEYS.projects.items.elearning.impact,
    imageRatio: 16 / 10,
    image: "/images/projects/elearning.JPG",
    imageAltKey: TRANSLATION_KEYS.projects.items.elearning.imageAlt,
    mockupUrl: "emsc.hris/training-lms",
    stack: [".NET", "LMS Workflows", "Skill Matrix"],
    fullStack: [
      "ASP.NET",
      "Course Catalog Engine",
      "Automated Quiz Scoring",
      "Skill Pathway Tracking",
      "SQL Server",
      "Reporting",
    ],
  },
];

export const ALL_PROJECTS: readonly Project[] = [
  ...PERSONAL_PROJECTS,
  ...ENTERPRISE_PROJECTS,
];
