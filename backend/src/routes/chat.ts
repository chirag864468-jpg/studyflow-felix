import { Router } from "express";
import { randomUUID } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { z } from "zod";
import { createLocalReply } from "../services/localAssistant.js";

export const chatRouter = Router();
const dataDir = path.resolve(process.cwd(), "data");
const chatFile = path.join(dataDir, "chat-history.json");
const memoryFile = path.join(dataDir, "memory.json");
const MessageSchema = z.object({ id: z.string().uuid(), role: z.enum(["user", "assistant"]), content: z.string().min(1).max(4000), createdAt: z.string() });
const SendSchema = z.object({ message: z.string().trim().min(1).max(4000) });

type Message = z.infer<typeof MessageSchema>;
async function readJson<T>(file: string, fallback: T): Promise<T> {
  try { return JSON.parse(await readFile(file, "utf8")) as T; }
  catch (error) { if ((error as NodeJS.ErrnoException).code === "ENOENT") return fallback; throw error; }
}
async function writeJson(file: string, value: unknown) {
  await mkdir(dataDir, { recursive: true });
  await writeFile(file, JSON.stringify(value, null, 2), "utf8");
}
async function getMessages(): Promise<Message[]> { return readJson<Message[]>(chatFile, []); }
async function getMemory(): Promise<string[]> { return readJson<string[]>(memoryFile, []); }

chatRouter.get("/", async (_req, res, next) => {
  try { res.json({ messages: await getMessages(), mode: "local" }); }
  catch (error) { next(error); }
});

chatRouter.post("/", async (req, res, next) => {
  try {
    const parsed = SendSchema.safeParse(req.body);
    if (!parsed.success) { res.status(400).json({ error: "Message must contain 1–4000 characters." }); return; }
    const content = parsed.data.message;
    const messages = await getMessages();
    const now = new Date().toISOString();
    const userMessage: Message = { id: randomUUID(), role: "user", content, createdAt: now };
    let memory = await getMemory();
    let reply: string;

    if (content.toLowerCase().startsWith("/remember ")) {
      const note = content.slice(10).trim();
      if (!note) reply = "Note khaali hai. Is format mein likho: /remember [note]";
      else if (memory.some((item) => item.toLowerCase() === note.toLowerCase())) reply = "Ye note pehle se saved hai.";
      else { memory = [...memory, note].slice(-100); await writeJson(memoryFile, memory); reply = "Theek hai — note is device ke local storage folder mein save kar diya."; }
    } else if (content.toLowerCase() === "/clear-memory") {
      memory = []; await writeJson(memoryFile, memory); reply = "Saved notes clear kar diye.";
    } else {
      reply = createLocalReply(content, memory);
    }

    const assistantMessage: Message = { id: randomUUID(), role: "assistant", content: reply, createdAt: new Date().toISOString() };
    const updated = [...messages, userMessage, assistantMessage].slice(-300);
    await writeJson(chatFile, updated);
    res.json({ messages: [userMessage, assistantMessage], mode: "local" });
  } catch (error) { next(error); }
});

chatRouter.delete("/", async (_req, res, next) => {
  try { await writeJson(chatFile, []); res.json({ status: "cleared" }); }
  catch (error) { next(error); }
});
