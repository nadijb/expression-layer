"use client";

import { useCallback, useContext } from "react";
import { IXStoreContext } from "@/components/providers/ix-store-provider";
import { sendChatMessage } from "@/lib/api";

export function useChat() {
  const store = useContext(IXStoreContext);

  const send = useCallback(
    async (message: string) => {
      if (!store) return;
      const state = store.getState();
      if (state.isSending) return;

      const userId = state.profile?.user_profile
        ? Number(state.profile.user_profile.user_id)
        : 1;

      // Add user message
      const userMsgId = `msg_${crypto.randomUUID().slice(0, 8)}`;
      store.getState().addMessage({
        id: userMsgId,
        role: "user",
        timestamp: Date.now(),
        text: message,
      });

      // Add placeholder assistant message (loading)
      const assistantMsgId = `msg_${crypto.randomUUID().slice(0, 8)}`;
      store.getState().addMessage({
        id: assistantMsgId,
        role: "assistant",
        timestamp: Date.now(),
        isLoading: true,
      });

      store.getState().setSending(true);

      try {
        const response = await sendChatMessage(
          userId,
          state.sessionId,
          message,
        );

        const { elements } = response.data;

        if (elements._meta.type === "text") {
          // Text response
          const textData = elements.sections["text-response"]?.data;
          store.getState().updateMessage(assistantMsgId, {
            text: typeof textData === "string" ? textData : JSON.stringify(textData),
            isLoading: false,
          });
        } else {
          // Element response
          store.getState().updateMessage(assistantMsgId, {
            elements,
            isLoading: false,
          });
        }

        // Update profile if it changed
        if (response.data.profile) {
          const currentState = store.getState();
          if (currentState.elements) {
            store.getState().setSession(response.data.profile, currentState.elements);
          }
        }
      } catch (err) {
        store.getState().updateMessage(assistantMsgId, {
          text: err instanceof Error ? err.message : "Something went wrong",
          isLoading: false,
        });
      } finally {
        store.getState().setSending(false);
      }
    },
    [store],
  );

  return { send };
}
