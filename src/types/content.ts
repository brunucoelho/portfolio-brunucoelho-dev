/* Schemas de todas as coleções de content/.
   Os tipos são inferidos daqui: um campo errado ou faltando quebra o build. */
import { z } from "zod";

/** Texto simples ou bilíngue. Aceita *destaque* e `código`. */
export const localized = z.union([z.string(), z.strictObject({ pt: z.string(), en: z.string() })]);

const draft = z.boolean().default(false);
const tags = z.array(z.string()).default([]);
/** Datas em YAML sem aspas viram Date; normaliza para "AAAA-MM-DD". */
const date = z.preprocess(
  (v) => (v instanceof Date ? v.toISOString().slice(0, 10) : v),
  z.string().regex(/^\d{4}(-\d{2}){0,2}$/, "use AAAA, AAAA-MM ou AAAA-MM-DD"),
);

export const profileSchema = z.strictObject({
  name: z.string(),
  siteUrl: z.url(),
  location: localized,
  headline: localized,
  subheadline: localized,
  roles: z.array(z.string()),
  seoTitle: z.string(),
  seoDescription: z.string(),
  photoAlt: z.string(),
  photoCaption: localized,
  availability: z.strictObject({ open: z.boolean(), label: localized, detail: localized }),
  current: localized,
  bio: z.array(localized),
  facts: z.array(z.strictObject({ label: localized, value: localized })),
  impact: z.array(z.strictObject({ value: z.string(), label: localized })),
  links: z.strictObject({
    email: z.email(),
    linkedin: z.url(),
    github: z.url(),
    instagram: z.url().optional(),
  }),
  cv: z.strictObject({ ready: z.boolean(), pt: z.string(), en: z.string() }),
});

export const skillDomainSchema = z.strictObject({
  domain: localized,
  description: localized,
  skills: z.array(
    z.strictObject({
      name: localized,
      /** Nomes usados em `stack`/`skills` de projetos e experiências. */
      match: tags,
      studying: z.boolean().default(false),
    }),
  ),
});

export const educationSchema = z.strictObject({
  title: localized,
  school: localized,
  status: localized,
  ongoing: z.boolean().default(false),
});

export const nowSchema = z.strictObject({
  updatedAt: date,
  items: z.array(z.strictObject({ kind: localized, title: localized, note: localized })),
});

export const faqSchema = z.array(z.strictObject({ q: localized, a: localized }));
export const methodSchema = z.array(z.strictObject({ title: localized, text: localized }));

export const experienceSchema = z.strictObject({
  role: localized,
  company: z.string(),
  period: localized,
  startDate: date,
  endDate: z.union([z.literal("Atual"), date]),
  location: z.string(),
  summary: localized,
  highlights: z.array(localized).min(1),
  skills: tags,
  draft,
});

export const certificationSchema = z.strictObject({
  title: z.string(),
  issuer: z.string(),
  date,
  credentialUrl: z.url().optional(),
  category: z.string(),
  featured: z.boolean().default(false),
  draft,
});

const visualSchema = z.discriminatedUnion("type", [
  z.strictObject({
    type: z.literal("dag"),
    nodes: z.array(z.string()),
    stats: z.array(z.strictObject({ value: z.string(), label: localized })),
  }),
  z.strictObject({
    type: z.literal("flow"),
    steps: z.array(z.strictObject({ key: z.string(), label: localized })),
  }),
  z.strictObject({
    type: z.literal("er"),
    nodes: z.array(localized),
    highlight: z.number().int(),
    foot: z.array(z.string()),
  }),
  z.strictObject({ type: z.literal("check"), title: z.string(), items: z.array(localized) }),
]);

export const projectSchema = z.strictObject({
  title: localized,
  slug: z.string(),
  summary: localized,
  /** Preencha quando souber; fica oculto se ausente. */
  period: z.string().optional(),
  role: localized.optional(),
  featured: z.boolean().default(false),
  order: z.number().default(99),
  stack: z.array(z.string()).min(1),
  domain: z.string(),
  repoName: z.string(),
  repoUrl: z.url().optional(),
  liveUrl: z.url().optional(),
  highlights: z.array(localized),
  visual: visualSchema,
  draft,
});

export const bragAxes = ["entregas", "eficiencia", "arquitetura", "conhecimento"] as const;

export const bragSchema = z.strictObject({
  period: localized,
  year: z.number().int(),
  quarter: z.number().int().min(1).max(4).optional(),
  focusArea: localized,
  /** Desempata períodos do mesmo ano (maior aparece antes). */
  order: z.number().default(0),
  entries: z.array(
    z.strictObject({ axis: z.enum(bragAxes), action: localized, result: localized }),
  ),
  draft,
});

export const playbookSchema = z.strictObject({
  title: localized,
  slug: z.string(),
  description: localized,
  category: z.string(),
  updatedAt: date,
  tags,
  draft,
});

export const createdSchema = z.strictObject({
  title: z.string(),
  type: z.enum(["artigo", "post", "talk", "video"]),
  date,
  platform: z.string(),
  url: z.url(),
  summary: z.string(),
  tags,
  draft,
});

export const readingSchema = z.strictObject({
  title: z.string(),
  author: z.string(),
  type: z.enum(["livro", "artigo"]),
  status: z.enum(["lendo", "concluido"]),
  date,
  url: z.url().optional(),
  takeaway: z.string(),
  tags,
  draft,
});

export type Localized = z.infer<typeof localized>;
export type Profile = z.infer<typeof profileSchema>;
export type SkillDomain = z.infer<typeof skillDomainSchema>;
export type Education = z.infer<typeof educationSchema>;
export type Now = z.infer<typeof nowSchema>;
export type Experience = z.infer<typeof experienceSchema>;
export type Certification = z.infer<typeof certificationSchema>;
export type ProjectVisualData = z.infer<typeof visualSchema>;
export type ProjectMeta = z.infer<typeof projectSchema>;
export type Project = ProjectMeta & { body: string; bodyEn?: string };
export type BragAxis = (typeof bragAxes)[number];
export type Brag = z.infer<typeof bragSchema> & { id: string };
export type Playbook = z.infer<typeof playbookSchema> & { body: string; bodyEn?: string; raw: string };
export type Created = z.infer<typeof createdSchema> & { id: string };
export type Reading = z.infer<typeof readingSchema> & { id: string };
