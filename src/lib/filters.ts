/* Utilitários puros de filtro (usados no servidor e no cliente). */

/** Acima desta quantidade, a listagem ganha filtros. */
export const FILTER_THRESHOLD = 5;

export const normalize = (value: string) =>
  value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim();

/** Valores únicos, do mais frequente para o menos frequente. */
export function facetValues(items: string[][]): string[] {
  const count = new Map<string, number>();
  items.flat().forEach((v) => count.set(v, (count.get(v) ?? 0) + 1));
  return [...count.keys()].sort((a, b) => count.get(b)! - count.get(a)! || a.localeCompare(b));
}

export const hasValue = (values: string[], wanted: string | null) =>
  wanted === null || values.some((v) => normalize(v) === normalize(wanted));

/** Um item "usa" a skill se algum nome da sua stack bate com os aliases dela. */
export const usesSkill = (stack: string[], match: string[]) =>
  match.some((m) => hasValue(stack, m));
