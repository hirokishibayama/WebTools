import type { ToolCategory, ToolDefinition } from "@/tools/types";
import { textCounterConfig } from "@/tools/text-counter/config";
import { zenkakuHankakuConfig } from "@/tools/zenkaku-hankaku/config";
import { hebonRomajiConfig } from "@/tools/hebon-romaji/config";
import { pdfCompressConfig } from "@/tools/pdf-compress/config";
import { imageCompressConfig } from "@/tools/image-compress/config";
import { aiProofreadConfig } from "@/tools/ai-proofread/config";
import { warekiSeirekiConfig } from "@/tools/wareki-seireki/config";
import { nissuKeisanConfig } from "@/tools/nissu-keisan/config";
import { shohizeiKeisanConfig } from "@/tools/shohizei-keisan/config";
import { jikyuKansanConfig } from "@/tools/jikyu-kansan/config";
import { nenreiKeisanConfig } from "@/tools/nenrei-keisan/config";
import { gensenChoshuConfig } from "@/tools/gensen-choshu/config";
import { tsuboHeibeiConfig } from "@/tools/tsubo-heibei/config";
import { inchCmConfig } from "@/tools/inch-cm/config";
import { waribikiKeisanConfig } from "@/tools/waribiki-keisan/config";
import { kaigyoSakujoConfig } from "@/tools/kaigyo-sakujo/config";

/**
 * Central tool registry.
 * To add a tool: create src/tools/<slug>/{config,component}.ts(x) and append one entry here.
 * No new App Router pages are required.
 */
export const tools: ToolDefinition[] = [
  {
    ...textCounterConfig,
    loadComponent: () => import("@/tools/text-counter/component"),
  },
  {
    ...zenkakuHankakuConfig,
    loadComponent: () => import("@/tools/zenkaku-hankaku/component"),
  },
  {
    ...hebonRomajiConfig,
    loadComponent: () => import("@/tools/hebon-romaji/component"),
  },
  {
    ...pdfCompressConfig,
    loadComponent: () => import("@/tools/pdf-compress/component"),
  },
  {
    ...imageCompressConfig,
    loadComponent: () => import("@/tools/image-compress/component"),
  },
  {
    ...aiProofreadConfig,
    loadComponent: () => import("@/tools/ai-proofread/component"),
  },
  {
    ...warekiSeirekiConfig,
    loadComponent: () => import("@/tools/wareki-seireki/component"),
  },
  {
    ...nissuKeisanConfig,
    loadComponent: () => import("@/tools/nissu-keisan/component"),
  },
  {
    ...shohizeiKeisanConfig,
    loadComponent: () => import("@/tools/shohizei-keisan/component"),
  },
  {
    ...jikyuKansanConfig,
    loadComponent: () => import("@/tools/jikyu-kansan/component"),
  },
  {
    ...nenreiKeisanConfig,
    loadComponent: () => import("@/tools/nenrei-keisan/component"),
  },
  {
    ...gensenChoshuConfig,
    loadComponent: () => import("@/tools/gensen-choshu/component"),
  },
  {
    ...tsuboHeibeiConfig,
    loadComponent: () => import("@/tools/tsubo-heibei/component"),
  },
  {
    ...inchCmConfig,
    loadComponent: () => import("@/tools/inch-cm/component"),
  },
  {
    ...waribikiKeisanConfig,
    loadComponent: () => import("@/tools/waribiki-keisan/component"),
  },
  {
    ...kaigyoSakujoConfig,
    loadComponent: () => import("@/tools/kaigyo-sakujo/component"),
  },
];

const bySlug = new Map(tools.map((tool) => [tool.slug, tool]));

export function getAllTools(includeDraft = false): ToolDefinition[] {
  return tools.filter((t) => includeDraft || t.status === "published");
}

export function getToolBySlug(slug: string): ToolDefinition | undefined {
  const tool = bySlug.get(slug);
  if (!tool || tool.status !== "published") return undefined;
  return tool;
}

export function getPopularTools(limit = 6): ToolDefinition[] {
  return getAllTools()
    .filter((t) => t.isPopular)
    .slice(0, limit);
}

export function getNewTools(limit = 6): ToolDefinition[] {
  return getAllTools()
    .filter((t) => t.isNew)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, limit);
}

export function getToolsByCategory(category: ToolCategory): ToolDefinition[] {
  return getAllTools().filter((t) => t.category === category);
}

export function getCategories(): ToolCategory[] {
  return [...new Set(getAllTools().map((t) => t.category))];
}

export function getRelatedTools(slug: string, limit = 3): ToolDefinition[] {
  const tool = bySlug.get(slug);
  if (!tool) return [];
  return tool.relatedSlugs
    .map((s) => getToolBySlug(s))
    .filter((t): t is ToolDefinition => Boolean(t))
    .slice(0, limit);
}

export function getAllSlugs(): string[] {
  return getAllTools().map((t) => t.slug);
}
