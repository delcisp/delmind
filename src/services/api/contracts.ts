import { z } from "zod";
import { ApiError } from "./client";
// Provisional DTOs for the independent API. Validate, never manufacture missing fields.
export const userSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.email(),
  workspace: z.string().optional(),
});
export const documentSchema = z.object({
  id: z.string(),
  name: z.string(),
  fileType: z.enum(["PDF", "DOCX", "TXT"]),
  size: z.string(),
  sizeBytes: z.number(),
  uploadedAt: z.string(),
  status: z.enum(["pending", "processing", "completed", "failed"]),
  collectionId: z.string(),
  collectionName: z.string(),
  pages: z.number(),
  summary: z.string(),
  author: z.string(),
  fileUrl: z.string().optional(),
});
export const collectionSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  documentCount: z.number(),
  color: z.enum(["violet", "blue", "green", "amber"]),
  updatedAt: z.string(),
});
const citationSchema = z.object({
  id: z.string(),
  documentId: z.string(),
  documentName: z.string(),
  page: z.number().int().positive(),
  excerpt: z.string(),
});
export const messageSchema = z.object({
  id: z.string(),
  role: z.enum(["user", "assistant"]),
  content: z.string(),
  createdAt: z.string(),
  citations: z.array(citationSchema).optional(),
});
export const conversationSchema = z.object({
  id: z.string(),
  title: z.string(),
  updatedAt: z.string(),
  documentIds: z.array(z.string()),
  messages: z.array(messageSchema),
});
export function parseContract<T>(schema: z.ZodType<T>, data: unknown): T {
  const result = schema.safeParse(data);
  if (!result.success)
    throw new ApiError(
      "A resposta da API não corresponde ao contrato esperado pelo DelMind. A integração precisa ser ajustada.",
      502,
    );
  return result.data;
}
