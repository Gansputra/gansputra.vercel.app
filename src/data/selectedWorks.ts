import { amvData } from "@/data/amvData";
import { gfxData } from "@/data/gfxData";
import { projectData } from "@/data/projectData";
import { getVideoThumbnail } from "@/lib/getVideoThumbnail";
import { UnifiedWork } from "@/types/work";

function formatYear(dateStr: string): string {
  if (!dateStr) return "Featured";
  const year = dateStr.slice(0, 4);
  return /^\d{4}$/.test(year) ? year : dateStr;
}

const amvWorks: UnifiedWork[] = amvData.map((amv) => ({
  id: `amv-${amv.id}`,
  index: "",
  discipline: "amv",
  disciplineLabel: "Motion / AMV",
  title: amv.title,
  subtitle: amv.anime,
  description: amv.description,
  image: getVideoThumbnail(amv.videoUrl),
  tags: [amv.software, amv.music, ...amv.tags.slice(0, 2)].filter(
    (t): t is string => Boolean(t)
  ),
  year: formatYear(amv.date),
  videoUrl: amv.videoUrl,
  anime: amv.anime,
  music: amv.music,
  software: amv.software,
}));

const gfxWorks: UnifiedWork[] = gfxData.map((gfx) => ({
  id: `gfx-${gfx.id}`,
  index: "",
  discipline: "gfx",
  disciplineLabel: "Visual Art / GFX",
  title: gfx.title,
  subtitle: `${gfx.category} Direction`,
  description: gfx.description,
  image: gfx.image,
  tags: [gfx.category, "Graphic Design", "Composition"],
  year: "2023—2025",
  gfxCategory: gfx.category,
}));

const devWorks: UnifiedWork[] = projectData.map((proj) => ({
  id: `dev-${proj.id}`,
  index: "",
  discipline: "dev",
  disciplineLabel: "Engineering / Web",
  title: proj.title,
  subtitle: "Web Application",
  description: proj.description,
  image: proj.previewImage,
  gallery: proj.gallery,
  tags: proj.stack,
  year: formatYear(proj.date),
  repoLink: proj.repoLink,
  demoLink: proj.demoLink,
}));

// Interleave disciplines into one cohesive editorial sequence
// so visitors naturally flow across Motion, Visual Art, and Engineering
const rawSequence: UnifiedWork[] = [
  amvWorks[0], // Reze & Denji AMV
  gfxWorks[3], // Gojo GFX
  devWorks[0], // Convertin
  amvWorks[2], // Gojo & Sukuna AMV
  gfxWorks[1], // McLaren GFX
  devWorks[1], // Instagram Downloader
  gfxWorks[0], // Won-Young GFX
  devWorks[2], // Tiktok Downloader
  amvWorks[1], // Eren AMV
  gfxWorks[4], // Sukuna GFX
  gfxWorks[2], // Endmin Female GFX
  gfxWorks[5], // Endmin Male GFX
].filter(Boolean);

export const selectedWorks: UnifiedWork[] = rawSequence.map((item, idx) => ({
  ...item,
  index: String(idx + 1).padStart(2, "0"),
}));
