import type { SessionInitRequest, SessionInitResponse } from "@/types/api";
import type { ChatRequest, ChatResponse } from "@/types/chat";

export async function sessionInit(userId: number = 1): Promise<SessionInitResponse> {
  const body: SessionInitRequest = {
    event_id: `event_${crypto.randomUUID().slice(0, 8)}`,
    source: "system",
    name: "session-init",
    payload: {
      user: { id: userId },
    },
  };

  const res = await fetch("/api/session-init", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    throw new Error(`session-init failed: ${res.status} ${res.statusText}`);
  }

  return res.json();
}

export async function sendChatMessage(
  userId: number,
  sessionId: string,
  message: string,
): Promise<ChatResponse> {
  const body: ChatRequest = {
    event_id: `event_${crypto.randomUUID().slice(0, 8)}`,
    source: "user",
    name: "chat",
    payload: {
      user: { id: userId },
      session: {
        id: sessionId,
        message,
      },
    },
  };

  const res = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    throw new Error(`chat failed: ${res.status} ${res.statusText}`);
  }

  return res.json();
}
