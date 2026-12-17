import { assets } from "@/lib/assets";

/** WebP sequence played by a canvas instead of the still image. */
export type FrameSequence = {
  /** Folder of frame_0001.webp files, for example `/frames`. */
  basePath: string;
  frameCount: number;
};

export type HeroFrame = {
  id: string;
  step: string;
  title: string;
  text: string;
  alt: string;
  src: string;
  sequence?: FrameSequence;
};

export const heroFrames: HeroFrame[] = [
  {
    id: "ops-audit",
    step: "01",
    title: "01 / Operations Audit",
    text: "We visit your office in Curaçao, map manual bottlenecks, and quantify exact hours saved before we write code.",
    alt: "Holographic operations map with connected workflow nodes and charts",
    src: assets.heroes.audit,
  },
  {
    id: "invoice-ocr",
    step: "02",
    title: "02 / Document Automation",
    text: "Supplier invoices, packing lists, and customs paperwork are extracted and structured automatically.",
    alt: "Paper documents transforming into structured digital records",
    src: assets.heroes.invoice,
  },
  {
    id: "ai-concierge",
    step: "03",
    title: "03 / 24/7 AI Concierge",
    text: "Multilingual WhatsApp and web booking assistants fluent in English, Dutch, Papiamentu, and Spanish.",
    alt: "Smartphone surrounded by chat, calendar, and language panels",
    src: assets.heroes.concierge,
  },
  {
    id: "custom-dashboard",
    step: "04",
    title: "04 / Custom Internal Tools",
    text: "Lightweight dashboards and portals built around your exact daily workflow.",
    alt: "Glass dashboard of operational charts and controls",
    src: assets.heroes.dashboard,
  },
  {
    id: "ai-security",
    step: "05",
    title: "05 / Zero-Leak AI Security",
    text: "Privacy-first architecture that redacts sensitive client records and protects company data.",
    alt: "Locked data vault inside a hexagonal shield",
    src: assets.heroes.security,
  },
  {
    id: "curacao-training",
    step: "06",
    title: "06 / On-Site AI Workshops",
    text: "Hands-on training for executives and teams right at your office.",
    alt: "Team workshop in a Curaçao office overlooking the sea",
    src: assets.heroes.training,
  },
];

export const heroSnapPoints = [0, 0.2, 0.4, 0.6, 0.8, 1] as const;
