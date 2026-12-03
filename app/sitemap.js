import { siteUrl } from "@/lib/contatti";

const pagine = [
  { path: "", priority: 1 },
  { path: "/tmt-academy", priority: 0.8 },
  { path: "/settori", priority: 0.9 },
  { path: "/docenti", priority: 0.7 },
  { path: "/formazione", priority: 0.8 },
  { path: "/contatti", priority: 0.8 },
  { path: "/privacy", priority: 0.2 },
  { path: "/cookie", priority: 0.2 },
];

export default function sitemap() {
  return pagine.map((p) => ({
    url: `${siteUrl}${p.path}`,
    changeFrequency: "monthly",
    priority: p.priority,
  }));
}
