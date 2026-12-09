export type WorkDiscipline = "amv" | "gfx" | "dev";

export interface UnifiedWork {
  id: string;
  index: string;
  discipline: WorkDiscipline;
  disciplineLabel: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  gallery?: string[];
  tags: string[];
  year: string;
  // AMV specific
  videoUrl?: string;
  anime?: string;
  music?: string;
  software?: string;
  // GFX specific
  gfxCategory?: string;
  // Dev specific
  overview?: string;
  problem?: string;
  features?: string[];
  role?: string;
  contribution?: string;
  repoLink?: string;
  demoLink?: string;
  statusLabel?: string;
}

