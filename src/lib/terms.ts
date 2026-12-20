import type { Localized } from "@/types/content";
import terms from "../../content/profile/terms.json";

/** Tags, domínios e categorias são chaves em português; aqui ganham rótulo em inglês. */
export const term = (value: string): Localized => {
  const en = (terms as Record<string, string>)[value];
  return en ? { pt: value, en } : value;
};
