import { z } from "zod";

export const knowledgeDocumentCategorySchema = z.enum([
  "design-principles",
  "components",
  "patterns",
  "accessibility",
  "content",
  "engineering",
  "examples",
]);

export const knowledgeDocumentSchema = z.object({
  id: z.string(),
  title: z.string(),
  category: knowledgeDocumentCategorySchema,
  tags: z.array(z.string()).default([]),
  sourceType: z.enum(["markdown"]).default("markdown"),
  rawContent: z.string(),
  status: z.enum(["ready", "needs-review"]).default("ready"),
  createdAt: z.string(),
});

export const documentChunkSchema = z.object({
  id: z.string(),
  knowledgeDocumentId: z.string(),
  chunkIndex: z.number().int().nonnegative(),
  content: z.string(),
  tokenCount: z.number().int().nonnegative(),
});

export const retrievalResultSchema = z.object({
  documentId: z.string(),
  chunkId: z.string(),
  title: z.string(),
  category: knowledgeDocumentCategorySchema,
  excerpt: z.string(),
  score: z.number(),
});

export type KnowledgeDocumentCategory = z.infer<
  typeof knowledgeDocumentCategorySchema
>;
export type KnowledgeDocument = z.infer<typeof knowledgeDocumentSchema>;
export type DocumentChunk = z.infer<typeof documentChunkSchema>;
export type RetrievalResult = z.infer<typeof retrievalResultSchema>;

export const CATEGORY_LABELS: Record<KnowledgeDocumentCategory, string> = {
  "design-principles": "Design principles",
  components: "Component usage",
  patterns: "Patterns",
  accessibility: "Accessibility",
  content: "Content & voice",
  engineering: "Engineering constraints",
  examples: "Example specs",
};
