const API_BASE = import.meta.env.VITE_API_BASE_URL ?? "";

export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: string;
};

export async function getHealth() {
  const response = await fetch(`${API_BASE}/api/health`);
  if (!response.ok) throw new Error("Backend is unavailable");
  return response.json() as Promise<{ status: string; service: string; timestamp: string }>;
}

export async function getChatHistory() {
  const response = await fetch(`${API_BASE}/api/chat`);
  if (!response.ok) throw new Error("Could not load chat history");
  return response.json() as Promise<{ messages: ChatMessage[]; mode: "local" }>;
}

export async function sendChatMessage(message: string) {
  const response = await fetch(`${API_BASE}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message })
  });
  const result = await response.json() as { messages?: ChatMessage[]; error?: string };
  if (!response.ok || !result.messages) throw new Error(result.error ?? "Message could not be sent");
  return result.messages;
}

export async function clearChatHistory() {
  const response = await fetch(`${API_BASE}/api/chat`, { method: "DELETE" });
  if (!response.ok) throw new Error("Could not clear chat history");
}
