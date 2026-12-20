/* Leitura, validação e ordenação de content/. Roda apenas no build. */
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";
import * as s from "@/types/content";

const ROOT = path.join(process.cwd(), "content");

/** Rascunhos aparecem no `npm run dev`, nunca no build publicado. */
const SHOW_DRAFTS = process.env.NODE_ENV !== "production";

const visible = <T extends { draft: boolean }>(item: T) => SHOW_DRAFTS || !item.draft;

function validate<T extends z.ZodType>(schema: T, data: unknown, file: string): z.infer<T> {
  const parsed = schema.safeParse(data);
  if (!parsed.success) {
    throw new Error(`Conteúdo inválido em content/${file}\n${z.prettifyError(parsed.error)}`);
  }
  return parsed.data;
}

function json<T extends z.ZodType>(file: string, schema: T): z.infer<T> {
  return validate(schema, JSON.parse(fs.readFileSync(path.join(ROOT, file), "utf8")), file);
}

function list(dir: string, ext: RegExp): string[] {
  const full = path.join(ROOT, dir);
  if (!fs.existsSync(full)) return [];
  return fs.readdirSync(full).filter((f) => ext.test(f));
}

function markdown<T extends z.ZodType>(file: string, schema: T) {
  const raw = fs.readFileSync(path.join(ROOT, file), "utf8");
  const { data, content } = matter(raw);
  return { meta: validate(schema, data, file), body: content.trim(), raw };
}

export const getProfile = () => json("profile/profile.json", s.profileSchema);
export const getSkillDomains = () => json("profile/hard-skills.json", z.array(s.skillDomainSchema));
export const getEducation = () => json("profile/education.json", z.array(s.educationSchema));
export const getNow = () => json("profile/now.json", s.nowSchema);
export const getFaq = () => json("profile/faq.json", s.faqSchema);
export const getMethod = () => json("profile/method.json", s.methodSchema);

export function getExperiences(): s.Experience[] {
  return list("experience", /\.json$/)
    .map((f) => json(`experience/${f}`, s.experienceSchema))
    .filter(visible)
    .sort((a, b) => b.startDate.localeCompare(a.startDate));
}

export function getCertifications(): s.Certification[] {
  return list("certifications", /\.json$/)
    .map((f) => json(`certifications/${f}`, s.certificationSchema))
    .filter(visible)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getProjects(): s.Project[] {
  return list("projects", /(?<!\.en)\.mdx$/)
    .map((f) => {
      const { meta, body } = markdown(`projects/${f}`, s.projectSchema);
      const enPath = path.join(ROOT, "projects", f.replace(/\.mdx$/, ".en.mdx"));
      const bodyEn = fs.existsSync(enPath) ? matter(fs.readFileSync(enPath, "utf8")).content.trim() : undefined;
      return { ...meta, body, bodyEn };
    })
    .filter(visible)
    .sort((a, b) => a.order - b.order);
}

export function getBrag(): s.Brag[] {
  return list("brag", /\.mdx?$/)
    .map((f) => ({ ...markdown(`brag/${f}`, s.bragSchema).meta, id: f.replace(/\.mdx?$/, "") }))
    .filter(visible)
    .sort((a, b) => b.year - a.year || (b.quarter ?? 0) - (a.quarter ?? 0) || b.order - a.order);
}

export function getPlaybooks(): s.Playbook[] {
  return list("skills", /(?<!\.en)\.mdx?$/)
    .map((f) => {
      const { meta, body, raw } = markdown(`skills/${f}`, s.playbookSchema);
      // Corpo em inglês opcional: mesmo nome com .en
      const en = path.join(ROOT, "skills", f.replace(/\.(mdx?)$/, ".en.$1"));
      return { ...meta, body, raw, bodyEn: fs.existsSync(en) ? fs.readFileSync(en, "utf8").trim() : undefined };
    })
    .filter(visible)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export function getCreated(): s.Created[] {
  return list("content-created", /\.mdx?$/)
    .map((f) => ({ ...markdown(`content-created/${f}`, s.createdSchema).meta, id: f }))
    .filter(visible)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getReading(): s.Reading[] {
  return list("reading", /\.mdx?$/)
    .map((f) => ({ ...markdown(`reading/${f}`, s.readingSchema).meta, id: f }))
    .filter(visible)
    .sort((a, b) => b.date.localeCompare(a.date));
}
