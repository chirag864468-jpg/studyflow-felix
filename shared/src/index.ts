import { z } from "zod";

export const HealthResponseSchema = z.object({
  status: z.literal("ok"),
  service: z.string(),
  timestamp: z.string()
});

export const ChatMessageSchema = z.object({
  id: z.string().uuid(),
  role: z.enum(["user", "assistant", "system"]),
  content: z.string().min(1).max(20_000),
  createdAt: z.string()
});

export type HealthResponse = z.infer<typeof HealthResponseSchema>;
export type ChatMessage = z.infer<typeof ChatMessageSchema>;

export const FELIX_APP_NAME = "FELIX";
export const FELIX_API_VERSION = "v1";
