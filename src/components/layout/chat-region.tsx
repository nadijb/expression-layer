"use client";

import { MessageSquare } from "lucide-react";
import { ChatMessageList } from "@/components/chat/chat-message-list";
import { ChatInput } from "@/components/chat/chat-input";
import { useChat } from "@/hooks/use-chat";

export function ChatRegion() {
  const { send } = useChat();

  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <MessageSquare className="h-4 w-4 text-muted-foreground" />
        <span className="text-sm font-medium text-foreground">Chat</span>
      </div>

      {/* Messages */}
      <ChatMessageList />

      {/* Input */}
      <ChatInput onSend={send} />
    </div>
  );
}
