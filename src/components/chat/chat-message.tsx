"use client";

import { cn } from "@/lib/utils";
import { User, Bot, Loader2 } from "lucide-react";
import type { ChatMessage as ChatMessageType } from "@/types/chat";
import { ChatElementMessage } from "./chat-element-message";

interface ChatMessageProps {
  message: ChatMessageType;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === "user";

  if (message.isLoading) {
    return (
      <div className="flex items-start gap-2">
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-muted">
          <Bot className="h-4 w-4 text-muted-foreground" />
        </div>
        <div className="glass-card rounded-lg px-3 py-2">
          <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
        </div>
      </div>
    );
  }

  if (isUser) {
    return (
      <div className="flex items-start justify-end gap-2">
        <div
          className={cn(
            "max-w-[85%] rounded-lg px-3 py-2 text-sm",
            "bg-ix-blue/20 text-foreground",
          )}
        >
          <p className="whitespace-pre-wrap">{message.text}</p>
        </div>
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ix-blue/30">
          <User className="h-4 w-4 text-ix-blue" />
        </div>
      </div>
    );
  }

  // Assistant message
  return (
    <div className="flex items-start gap-2">
      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-muted">
        <Bot className="h-4 w-4 text-muted-foreground" />
      </div>
      <div className="min-w-0 max-w-[90%]">
        {message.text && (
          <div className="glass-card rounded-lg px-3 py-2 text-sm">
            <p className="whitespace-pre-wrap text-foreground">{message.text}</p>
          </div>
        )}
        {message.elements && (
          <ChatElementMessage elements={message.elements} />
        )}
      </div>
    </div>
  );
}
